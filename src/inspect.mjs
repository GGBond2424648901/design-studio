// This function runs both in a same-origin window and through Playwright.
// Keep it self-contained. Return structural paths and measurements, never user copy.
export function inspectPage(win = window) {
  const doc = win.document,
    root = doc.documentElement,
    css = (e) => win.getComputedStyle(e);
  const width = root.clientWidth,
    height = win.innerHeight;
  const visible = (e) => {
    const r = e.getBoundingClientRect();
    return (
      r.width > 0 &&
      r.height > 0 &&
      css(e).visibility === "visible" &&
      (!e.checkVisibility ||
        e.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
    );
  };
  const all = [...doc.body.querySelectorAll("*")].filter(visible);
  const findings = [],
    counters = {},
    seen = new Set();
  function add(code, el, value = "") {
    let e = el,
      path = [];
    for (let i = 0; e && e !== doc.body && i < 4; i++, e = e.parentElement) {
      const index = e.parentElement
        ? [...e.parentElement.children].indexOf(e) + 1
        : 1;
      path.unshift(e.localName + ":nth-child(" + index + ")");
    }
    const at = path.join(">") || "body";
    if (seen.has(code + at)) return;
    seen.add(code + at);
    counters[code] = (counters[code] || 0) + 1;
    if (counters[code] <= 4) findings.push({ code, at, value: String(value) });
  }
  function rgb(color) {
    if (!/^rgba?\(/.test(color)) return null;
    const [r, g, b, a = 1] = color.match(/[\d.]+/g).map(Number);
    return [r, g, b, a];
  }
  const blend = (fg, bg) =>
    bg.slice(0, 3).map((v, i) => fg[i] * fg[3] + v * (1 - fg[3]));
  const luminance = (arr) =>
    arr.reduce(
      (s, c, i) =>
        s +
        [0.2126, 0.7152, 0.0722][i] *
          (c <= 10.31475 ? c / 3294.6 : ((c / 255 + 0.055) / 1.055) ** 2.4),
      0,
    );
  function contrast(e, s) {
    const fg = rgb(s.color),
      layers = [];
    if (!fg || !fg[3]) return null;
    let back;
    for (let p = e; p; p = p.parentElement) {
      const z = css(p);
      if (
        +z.opacity !== 1 ||
        z.mixBlendMode !== "normal" ||
        z.filter !== "none"
      )
        return null;
      if (back) continue;
      if (z.backgroundImage !== "none" || z.backdropFilter !== "none")
        return null;
      const bg = rgb(z.backgroundColor);
      if (!bg) return null;
      if (bg[3] === 1) back = bg.slice(0, 3);
      else if (bg[3]) layers.unshift(bg);
    }
    if (!back) return null;
    for (const layer of layers) back = blend(layer, back);
    const a = luminance(blend(fg, back)),
      b = luminance(back);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  const hasName = (e) =>
    e.getAttribute("aria-label")?.trim() ||
    e.title?.trim() ||
    e
      .getAttribute("aria-labelledby")
      ?.split(/\s+/)
      .some((id) => doc.getElementById(id)?.textContent.trim()) ||
    [...(e.labels || [])].some((l) => l.textContent.trim()) ||
    (!e.matches("input,textarea,select") &&
      (e.innerText?.trim() ||
        e
          .querySelector("img[alt]:not([alt='']),svg title")
          ?.textContent?.trim() ||
        e.querySelector("img")?.alt));
  let last = 0,
    headings = 0,
    checked = 0,
    skipped = 0,
    controls = 0,
    firstActions = [],
    fontSizes = new Set();
  if (root.scrollWidth > width + 1)
    add("overflow", doc.body, root.scrollWidth - width + "px");
  for (const e of all) {
    const s = css(e),
      r = e.getBoundingClientRect();
    if (e.closest("[aria-hidden=true], [inert]")) continue;
    if (e.matches("h1,h2,h3,h4,h5,h6")) {
      const level = +e.tagName[1];
      if (level === 1) headings++;
      if (last && level > last + 1)
        add("order", e, "h" + last + " → h" + level);
      last = level;
    }
    if (e.matches("img:not([alt]):not([role=presentation]):not([role=none])"))
      add("alt", e);
    if (
      e.matches(
        "button,a[href],input:not([type=hidden]),textarea,select,[role=button]",
      ) &&
      !e.matches(":disabled")
    ) {
      controls++;
      if (
        !hasName(e) &&
        !e.matches("input:is([type=submit],[type=reset],[type=button])[value]")
      )
        add("name", e);
      if (e.matches("[role=button]") && e.tabIndex < 0) add("focus", e);
      if (!e.matches("a") && (r.width < 23.99 || r.height < 23.99))
        add("target", e, Math.round(r.width) + "×" + Math.round(r.height));
      if (
        e.matches(".primary,.aPrimary,[data-primary]") &&
        r.top < height &&
        r.bottom > 0
      )
        firstActions.push(e);
    }
    if (
      e.matches("button,a,h1,h2,h3,label") &&
      e.clientWidth > 0 &&
      // Visually hidden headings still contribute to the document outline.
      !(e.matches("h1,h2,h3,label") && s.position === "absolute" && r.width <= 1 && r.height <= 1 && s.clipPath === "inset(50%)") &&
      e.scrollWidth > e.clientWidth + 2 &&
      ["hidden", "clip"].includes(s.overflowX) &&
      s.textOverflow !== "ellipsis"
    )
      add("clip", e, e.scrollWidth - e.clientWidth + "px");
    if (
      ![...e.childNodes].some(
        (n) => n.nodeType === 3 && n.textContent.trim(),
      ) ||
      e.closest(":disabled,svg,option")
    )
      continue;
    const size = parseFloat(s.fontSize);
    if (r.top < height && r.bottom > 0 && r.left < width && r.right > 0 && size)
      fontSizes.add(Math.round(size));
    const ratio = contrast(e, s);
    if (ratio == null) {
      skipped++;
      continue;
    }
    checked++;
    const minimum =
      size >= 24 || (size >= 18.66 && parseInt(s.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < minimum) add("contrast", e, ratio.toFixed(2) + " / " + minimum);
  }
  if (headings !== 1) add("title", doc.body, headings + " h1");
  if (firstActions.length > 2)
    add("actions", firstActions[0], firstActions.length);
  if (fontSizes.size > 8) add("type", doc.body, fontSizes.size);
  if (win.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const a of doc.getAnimations()) {
      const target = a.effect?.target;
      if (
        target &&
        visible(target) &&
        a.playState === "running" &&
        a.effect.getTiming().duration > 500 &&
        a.effect.getTiming().iterations === Infinity
      )
        add("motion", target);
    }
  }
  return {
    width,
    height,
    checked,
    skipped,
    controls,
    findings,
    counters,
    reduced: win.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
}
export const patterns = {
  overflow: [
    69,
    "横向溢出",
    "Page overflow",
    "检查固定宽度、长词和容器最小宽度。",
    "Check fixed widths, long words and grid minima.",
  ],
  name: [
    40,
    "控件名称待补",
    "Missing control name",
    "关联可见标签或为图标添加本地化名称。",
    "Associate a visible label or a localized accessible name.",
  ],
  alt: [
    38,
    "图片缺少 alt",
    "Missing alt",
    "描述信息图片，装饰图标为空描述。",
    "Describe meaningful images. Use empty alt for decoration.",
  ],
  focus: [
    41,
    "按钮不在键盘路径中",
    "Unreachable button",
    "优先使用原生按钮，验证 Tab、Enter 与空格。",
    "Prefer a native button. Verify Tab, Enter and Space.",
  ],
  contrast: [
    36,
    "文字对比度偏低",
    "Low text contrast",
    "调整前景或实色背景，复查明暗模式。",
    "Adjust foreground or solid background, then test both themes.",
  ],
  target: [
    104,
    "触控区域偏小",
    "Compact target",
    "复核间距和等效入口，扩大热区。",
    "Check spacing and alternatives. Enlarge the hit area.",
    true,
  ],
  clip: [
    113,
    "内容可能被裁切",
    "Possible clipping",
    "用长译文和放大文本检查标签。",
    "Test longer translations and text zoom.",
    true,
  ],
  order: [
    39,
    "标题可能跳级",
    "Heading level jump",
    "按内容层级安排标题，视觉字号单独设置。",
    "Use semantic headings and style their size separately.",
    true,
  ],
  title: [
    39,
    "页面主标题需复核",
    "Check the page title",
    "确认页面有清楚的主标题。",
    "Check that the page has a clear heading.",
    true,
  ],
  actions: [
    77,
    "多个主行动抢占首屏",
    "Competing primary actions",
    "确定第一步，降低次要操作的视觉权重。",
    "Prioritize one first step and soften secondary actions.",
    true,
  ],
  type: [
    74,
    "首屏字号过多",
    "Too many type sizes",
    "把相似层次归到同一文字样式。",
    "Consolidate similar text styles.",
    true,
  ],
  motion: [
    9,
    "低动态下仍循环播放",
    "Loop under reduced motion",
    "核实是否必需，提供静态状态或暂停入口。",
    "Confirm necessity and offer a still state or pause.",
    true,
  ],
};
export function validScan(x) {
  const integer = (n) => Number.isSafeInteger(n) && n >= 0 && n <= 1000000;
  return (
    x &&
    [x.width, x.height, x.checked, x.skipped, x.controls].every(integer) &&
    typeof x.reduced === "boolean" &&
    Array.isArray(x.findings) &&
    x.findings.length <= 50 &&
    x.counters &&
    Object.entries(x.counters).every(
      ([k, n]) => Object.hasOwn(patterns, k) && integer(n),
    ) &&
    x.findings.every(
      (f) =>
        f &&
        typeof f.code === "string" &&
        Object.hasOwn(patterns, f.code) &&
        typeof f.at === "string" &&
        f.at.length < 320 &&
        typeof f.value === "string" &&
        f.value.length < 100,
    )
  );
}
