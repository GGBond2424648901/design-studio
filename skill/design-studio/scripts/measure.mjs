// Browser-side measurements. Keep capture() and trackLayout() self-contained for Playwright.
export function capture(win = window) {
  const doc = win.document,
    width = win.innerWidth,
    height = win.innerHeight;
  const selector =
    "header,nav,main,section,article,h1,h2,h3,h4,h5,h6,[role=heading],p,button,[role=button],a[href],input:not([type=hidden]),select,textarea,[role=tab],.hero .genre,.featureTag,.runner,.pageTitle,.labTop10,.actions8,.row,[data-inspect]";
  const boxes = [],
    parents = new Map();
  for (const el of doc.querySelectorAll(selector)) {
    if (boxes.length >= 450) break;
    if (el.closest("[hidden],[aria-hidden=true], [inert]")) continue;
    const r = el.getBoundingClientRect(),
      css = win.getComputedStyle(el);
    if (
      r.width < 3 ||
      r.height < 3 ||
      r.right <= 0 ||
      r.bottom <= 0 ||
      r.top >= height ||
      r.left >= width ||
      css.visibility !== "visible" ||
      +css.opacity === 0
    )
      continue;
    const tag = el.localName,
      heading = el.matches("h1,h2,h3,h4,h5,h6,[role=heading]"),
      control = el.matches(
        "button,[role=button],a[href],input,select,textarea,[role=tab]",
      );
    if (!parents.has(el.parentElement))
      parents.set(el.parentElement, parents.size);
    const code = tag + (el.classList.length ? "." + el.classList[0] : "");
    const label =
      (
        el.getAttribute("aria-label") ||
        el.getAttribute("title") ||
        el.getAttribute("placeholder") ||
        ((control ||
          heading ||
          tag === "p" ||
          (!el.querySelector(selector) && tag === "div")) &&
          el.innerText) ||
        code
      )
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 56) || code;
    const inHeader = !!el.closest("header"),
      family = control
        ? el.matches("input,select,textarea")
          ? "field"
          : el.matches(".primary,.join8,.solid8,.aPrimary,.joinBtn")
            ? "primary"
            : el.matches(".icon,.save8,.pin9")
              ? "icon"
              : el.closest("nav,.rail10,.tabs8")
                ? "nav"
                : tag
        : tag === "article"
          ? "card"
          : "";
    const px = (x) => Math.round(x * 10) / 10;
    boxes.push({
      label,
      tag,
      scope: parents.get(el.parentElement),
      family,
      role: heading
        ? "heading"
        : control
          ? "control"
          : tag === "p"
            ? "text"
            : "group",
      level: heading
        ? Number(el.getAttribute("aria-level") || tag.slice(1)) || 1
        : 0,
      x: px(r.left),
      y: px(r.top),
      w: px(r.width),
      h: px(r.height),
      size: px(parseFloat(css.fontSize)),
      weight: parseInt(css.fontWeight) || 400,
      radius: css.borderTopLeftRadius,
      pad: css.paddingLeft,
      active: el.matches("[aria-current],[aria-pressed=true],.current,.active"),
      zone: inHeader ? "header" : el.closest(".hero") ? "hero" : "content",
    });
  }
  return {
    width,
    height,
    boxes,
    scroll: win.scrollY,
    maxScroll: Math.max(0, doc.documentElement.scrollHeight - height),
    overflow: Math.max(0, doc.documentElement.scrollWidth - width),
  };
}
export function compareBoxes(a, b) {
  const axis = (start, size) => {
    const x = a[start],
      y = b[start],
      p = a[size],
      q = b[size],
      end = x + p,
      last = y + q;
    const n = (v) => Math.round(v * 10) / 10;
    return {
      gap: n(Math.max(0, y - end, x - last)),
      overlap: n(Math.max(0, Math.min(end, last) - Math.max(x, y))),
      start: n(y - x),
      center: n(y + q / 2 - x - p / 2),
      end: n(last - end),
    };
  };
  return { x: axis("x", "w"), y: axis("y", "h") };
}
export function analyze({ boxes, overflow }) {
  const groups = new Map(),
    issues = [],
    type = [],
    headings = [];
  for (const [id, b] of boxes.entries()) {
    if (b.role === "heading") headings.push(id);
    if (b.role !== "group") type.push(id);
    if (!b.family) continue;
    const k = b.scope + "|" + b.family;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(id);
  }
  const rank = (idx) =>
    boxes[idx].size * (1 + (boxes[idx].weight - 400) / 1800);
  type.sort((a, b) => rank(b) - rank(a));
  const warnings = [];
  if (overflow > 1) warnings.push({ key: "overflow", value: overflow });
  const top = headings.filter((i) => boxes[i].level === 1);
  if (top.length !== 1) warnings.push({ key: "titles", value: top.length });
  headings.forEach((id, i) => {
    if (i && boxes[id].level > boxes[headings[i - 1]].level + 1)
      warnings.push({ key: "skip", id });
  });
  if (top.length === 1 && rank(type[0]) > rank(top[0]) * 1.1)
    warnings.push({ key: "louder", id: type[0] });
  for (const ids of groups.values()) {
    if (ids.length < 2) continue;
    if (boxes[ids[0]].family === "primary")
      warnings.push({ key: "actions", id: ids[0], value: ids.length });
    for (const field of ["h", "size", "weight", "radius", "pad"]) {
      if (field === "h" && boxes[ids[0]].family === "card") continue;
      const values = ids
        .filter((i) => !boxes[i].active || field !== "weight")
        .map((i) => boxes[i][field]);
      const freq = [...new Set(values)]
        .map((value) => ({
          value,
          count: values.filter((v) => v === value).length,
        }))
        .sort((a, b) => b.count - a.count);
      if (freq.length < 2) continue;
      const a = ids.find((i) => boxes[i][field] === freq[0].value);
      const b = ids.find(
        (i) =>
          boxes[i][field] !== freq[0].value &&
          (field === "h"
            ? Math.abs(boxes[i].h - freq[0].value) > 1
            : field !== "weight" || !boxes[i].active),
      );
      if (b != null)
        issues.push({
          a,
          b,
          field,
          from: boxes[a][field],
          to: boxes[b][field],
        });
    }
  }
  return {
    groups: [...groups.values()].filter((x) => x.length > 1),
    issues,
    type,
    warnings,
  };
}
// Compare the same anchors on every frame, including transitions caused by input.
// This is maximum drift in CSS pixels, not a Core Web Vitals CLS measurement.
export async function trackLayout(
  { scenario = "still", selector = "", wait = 600 } = {},
  win = window,
  signal,
) {
  const doc = win.document;
  const matches =
    scenario === "lab"
      ? ".labTop10 .rail10 a"
      : scenario === "hero"
        ? ".hero .runner button"
        : null;
  const actions = matches ? [...doc.querySelectorAll(matches)] : [];
  if (
    (scenario === "lab" && actions.length !== 4) ||
    (scenario === "hero" && actions.length < 2)
  )
    throw Error("Missing controls");
  const steps =
    scenario === "lab"
      ? [
          actions[1],
          actions[3],
          actions[2],
          actions[0],
          actions.find((x) => x.hasAttribute("aria-current")),
        ].filter((x, i, a) => x && x !== a[i - 1])
      : scenario === "hero"
        ? [actions[1], actions[0]]
        : [null];
  const query =
    selector ||
    "header,header nav,header nav a,header nav button,.labTop10,.rail10 a,.hero .runner";
  const nodes = [...doc.querySelectorAll(query)].slice(0, 48);
  if (!nodes.length) throw Error("No layout anchors");
  const rect = (n) => {
    const b = n.getBoundingClientRect();
    return [b.x, b.y, b.width, b.height];
  };
  const initial = nodes.map(rect),
    y = win.scrollY;
  const rows = [],
    start = win.performance.now();
  let frames = 0;
  for (const action of steps) {
    if (signal?.aborted) throw Error("Cancelled");
    const step = {
      label: (
        action?.textContent.trim() ||
        action?.getAttribute("aria-label") ||
        scenario
      ).slice(0, 52),
      peak: 0,
      anchor: "",
      dx: 0,
      dy: 0,
      dw: 0,
      dh: 0,
      scroll: 0,
      missing: 0,
      frames: 0,
    };
    const sample = () => {
      step.frames++;
      frames++;
      const current = [...doc.querySelectorAll(query)].slice(0, 48);
      step.missing = Math.max(
        step.missing,
        Math.abs(current.length - nodes.length),
      );
      for (const [i, el] of current.entries()) {
        if (!initial[i]) continue;
        const change = rect(el).map(
          (v, j) => Math.round((v - initial[i][j]) * 10) / 10,
        );
        const max = Math.max(...change.map(Math.abs));
        if (max > step.peak) {
          step.peak = max;
          step.anchor = (
            el.tagName.toLowerCase() +
            " " +
            (el.id || el.classList[0] || i)
          ).slice(0, 50);
          [step.dx, step.dy, step.dw, step.dh] = change;
        }
      }
      step.scroll = Math.max(step.scroll, Math.abs(win.scrollY - y));
    };
    if (action) action.click();
    const until = win.performance.now() + wait;
    sample();
    while (win.performance.now() < until) {
      if (signal?.aborted) throw Error("Cancelled");
      await new Promise((resolve) => {
        const id = win.setTimeout(resolve, 95);
        win.requestAnimationFrame(() => {
          win.clearTimeout(id);
          resolve();
        });
      });
      sample();
    }
    rows.push(step);
  }
  return {
    rows,
    frames,
    ms: Math.round(win.performance.now() - start),
    peak: Math.max(...rows.map((s) => Math.max(s.peak, s.scroll))),
    missing: rows.some((s) => s.missing > 0),
  };
}
export function validRun(data) {
  const range = (v, max = 20000) => Number.isFinite(v) && v >= 0 && v <= max;
  const text = (v, n) => typeof v === "string" && v.length <= n;
  return (
    data &&
    range(data.width, 4096) &&
    data.width >= 240 &&
    range(data.height, 4096) &&
    data.height >= 200 &&
    range(data.overflow, 100000) &&
    Array.isArray(data.boxes) &&
    (data.scroll === undefined || range(data.scroll, 1e7)) &&
    data.boxes.length > 0 &&
    data.boxes.length <= 450 &&
    data.boxes.every(
      (b) =>
        b &&
        text(b.label, 70) &&
        text(b.tag, 40) &&
        text(b.family, 24) &&
        text(b.role, 12) &&
        text(b.zone, 15) &&
        text(b.radius, 60) &&
        text(b.pad, 60) &&
        [b.w, b.h, b.size, b.weight, b.level, b.scope].every((x) =>
          range(x, 100000),
        ) &&
        [b.x, b.y].every(
          (x) => range(Math.abs(x), 100000) && typeof x === "number",
        ),
    ) &&
    /^data:image\/png;base64,[a-zA-Z0-9+/=]+$/.test(data.image || "") &&
    data.image.length < 12000000
  );
}
