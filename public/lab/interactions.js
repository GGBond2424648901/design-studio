/* Design Studio 10 · MIT. Preview and portable source render the same markup and controller. */
(() => {
  const $ = (s) => document.querySelector(s),
    mat = window.DSMaterial;
  const cases = {
    nav: [
      "导航滑块",
      "Navigation",
      "切换栏目，观察选中背景跟随文字宽度移动。",
      "Switch sections. The lens follows each label.",
      "rail",
    ],
    filter: [
      "作品筛选",
      "Gallery filters",
      "切换分类，观察选中项与结果同步变化。",
      "Filter the gallery and watch the lens follow.",
      "rail",
    ],
    shine: [
      "按钮流光",
      "Button sheen",
      "悬停或用 Tab 键聚焦，观察高光掠过按钮。",
      "Hover or focus the action to sweep the highlight.",
      "shine",
    ],
    save: [
      "收藏反馈",
      "Save feedback",
      "点击收藏，再次点击取消。",
      "Toggle the bookmark to try the spring.",
      "save",
    ],
    float: [
      "悬浮工具",
      "Floating tools",
      "悬停或聚焦工具，点击切换预览。",
      "Hover, focus or change the preview.",
      "float",
    ],
    search: [
      "搜索聚焦",
      "Search focus",
      "点击搜索框并输入作品名称，试试 Helix。",
      "Focus the field and type Helix.",
      "search",
    ],
    theme: [
      "日夜扩散",
      "Theme reveal",
      "在画面任意位置点击，观察圆形扩散的起点。",
      "Click anywhere on the scene to reveal the other theme.",
      "theme",
    ],
  };
  let en = false,
    key = "",
    values,
    disposed,
    timer;
  const t = (a, b) => (en ? b : a),
    keys = Object.keys(cases),
    host = $("#mount").attachShadow({ mode: "open" });
  const license =
    'MIT License\n\nCopyright (c) 2026 Design Studio\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.';
  let account=null;
  const storage = () => "ds.fx4." + key;
  window.studioDraft = () => ({key, values});
  function load(draft) {
    try {
      const x = draft !== undefined ? draft : account ? account.items.find(r=>r.kind==="fx" && r.payload.key===key)?.payload.values : JSON.parse(localStorage.getItem(storage()));
      if (
        !x ||
        typeof x.quiet !== "boolean" ||
        !params().every(
          ([k, a, b]) => Number.isInteger(x[k]) && x[k] >= a && x[k] <= b,
        )
      )
        return;
      return Object.fromEntries(
        [...params().map(([k]) => k), "quiet"].map((k) => [k, x[k]]),
      );
    } catch {}
  }
  const params = () => [
    [
      "time",
      100,
      950,
      key === "theme" ? 580 : 320,
      t("时长", "Duration"),
      "ms",
      10,
    ],
    ...(["save", "shine", "float", "search"].includes(key)
      ? [["rise", 0, 8, 3, t("位移", "Offset"), "px", 1]]
      : []),
    ...(key === "theme"
      ? [["light", 75, 100, 96, t("日间亮度", "Lightness"), "%", 1]]
      : [
          ["gloss", 0, 75, 23, t("边缘高光", "Highlight"), "%", 1],
          ["blur", 0, 24, 14, t("背景模糊", "Blur"), "px", 1],
        ]),
    ...(["nav", "filter", "search"].includes(key)
      ? [["lens", 5, 55, 17, t("强调色浓度", "Tint"), "%", 1]]
      : []),
  ];
  function defaults() {
    return {
      ...Object.fromEntries(params().map(([k, , , v]) => [k, v])),
      quiet: matchMedia("(prefers-reduced-motion:reduce)").matches,
    };
  }
  function notify(msg) {
    clearTimeout(timer);
    $("#toast").textContent = msg;
    timer = setTimeout(() => ($("#toast").textContent = ""), 2100);
  }
  const icon = (d) =>
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    d +
    '"/></svg>';
  function markup() {
    const type = cases[key][4],
      motion = ' data-ds="' + type + '"';
    const arrow = icon("M6 18 18 6M6 6h12v12");
    switch (key) {
      case "nav":
      case "filter": {
        const labels =
          key === "nav"
            ? en
              ? ["Discover", "Works", "Motion", "Studio"]
              : ["发现", "作品库", "动效实验室", "设计工坊"]
            : en
              ? ["All", "Web", "Product", "Motion"]
              : ["全部", "官网设计", "系统设计", "动态设计"];
        return (
          '<div class="bar"' +
          motion +
          ">" +
          labels
            .map(
              (s, i) =>
                '<button aria-pressed="' + (i === 0) + '">' + s + "</button>",
            )
            .join("") +
          "</div>" +
          (key === "filter" ? "<output>Forma.　Quantix　Helix</output>" : "")
        );
      }
      case "shine":
        return (
          "<button" +
          motion +
          ">" +
          t("沉浸体验", "Explore") +
          arrow +
          "</button>"
        );
      case "save":
        return (
          '<button aria-pressed="false" aria-label="' +
          t("收藏", "Save") +
          '"' +
          motion +
          ">" +
          icon("M6 3h12v18l-6-4-6 4z") +
          "</button>"
        );
      case "search":
        return (
          "<label" +
          motion +
          ">" +
          icon("M17 17l5 5M19 11a8 8 0 1 0-16 0 8 8 0 1 0 16 0") +
          '<input type="search" placeholder="' +
          t("搜索作品", "Search works") +
          '" aria-label="' +
          t("搜索作品", "Search works") +
          '"></label><output>Forma.　Quantix　Helix</output>'
        );
      case "theme":
        return (
          "<button" +
          motion +
          ' aria-pressed="false" aria-label="' +
          t("切换主题", "Switch theme") +
          '">◐</button>'
        );
      case "float":
        return (
          '<output>Helix Form</output><div class="tools"><button' +
          motion +
          ' aria-label="' +
          t("上一件", "Previous") +
          '">←</button><button' +
          motion +
          ' aria-label="' +
          t("下一件", "Next") +
          '">→</button></div>'
        );
    }
  }
  function controller(scene, kind, rail, circle) {
    const buttons = [...scene.querySelectorAll("button")],
      out = scene.querySelector("output"),
      names = ["Forma.", "Quantix", "Helix"];
    if (kind === "nav" || kind === "filter") {
      buttons.forEach(
        (b, i) =>
          (b.onclick = () => {
            for (const item of buttons)
              item.setAttribute("aria-pressed", String(item === b));
            if (out) out.textContent = i ? names[i - 1] : names.join("　");
          }),
      );
      return rail(scene.querySelector(".bar"));
    }
    if (kind === "search")
      scene.querySelector("input").oninput = (e) => {
        out.textContent =
          names
            .filter((s) =>
              s.toLowerCase().includes(e.target.value.trim().toLowerCase()),
            )
            .join("　") || "—";
      };
    if (kind === "save")
      buttons[0].onclick = (e) => {
        const b = e.currentTarget;
        b.setAttribute(
          "aria-pressed",
          String(b.getAttribute("aria-pressed") !== "true"),
        );
      };
    if (kind === "float") {
      let n = 2;
      buttons.forEach(
        (b, i) =>
          (b.onclick = () => {
            n = (n + (i ? 1 : 2)) % 3;
            out.textContent = names[n];
          }),
      );
    }
    if (kind === "theme") {
      let running;
      scene.onclick = (e) => {
        running?.();
        const b = scene.getBoundingClientRect(),
          { x, y, radius } = circle(e, b, b.width, b.height);
        const light = !scene.classList.contains("day");
        buttons[0].setAttribute("aria-pressed", String(light));
        const finish = () => scene.classList.toggle("day", light);
        if (
          scene.hasAttribute("data-quiet") ||
          matchMedia("(prefers-reduced-motion:reduce)").matches ||
          !scene.animate
        ) {
          finish();
          return;
        }
        const layer = document.createElement("div");
        layer.className = "layer" + (light ? " day" : "");
        scene.prepend(layer);
        const mask = (r) => "circle(" + r + "px at " + x + "px " + y + "px)";
        const animation = layer.animate(
          [{ clipPath: mask(0) }, { clipPath: mask(radius) }],
          {
            duration: parseFloat(
              getComputedStyle(scene).getPropertyValue("--duration"),
            ),
            easing: "cubic-bezier(.25,.7,.2,1)",
            fill: "both",
          },
        );
        running = () => {
          animation.onfinish = null;
          finish();
          layer.remove();
          running = null;
        };
        animation.onfinish = running;
      };
    }
  }
  const artCSS =
    '.scene,.layer{background:radial-gradient(ellipse at 74% 85%,#4c43b4,transparent 46%),radial-gradient(ellipse at 25% 8%,#a070d575,transparent 58%),linear-gradient(125deg,#111025,#282449 51%,#12101a);color:white}.scene{height:clamp(235px,37vh,570px);position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:20px;font:550 15px/1.5 system-ui,sans-serif}.scene:before{content:"";width:68%;height:80%;position:absolute;z-index:-1;transform:rotate(-34deg);border-radius:50%;border:2px solid #eedfff24;box-shadow:0 -18px 38px -11px #ffd6fe70,inset 0 12px 23px -15px #dddaffb0,inset 0 -34px 70px #b5b0ff28,0 30px 50px -24px #825bff66;pointer-events:none}.layer{position:absolute;inset:0;z-index:-1}.day{background:linear-gradient(130deg,#d6c9ff,hsl(232 65% var(--day)) 60%,#c6c4ff);color:#251e47}.tools,.bar,label,button{display:flex;align-items:center;justify-content:center;gap:8px}button,input{font:inherit;color:inherit;border:0;background:none;min-width:0}button{cursor:pointer;min-height:46px;min-width:46px;border-radius:44px}label,.bar,button[data-ds]{border-radius:60px;box-shadow:var(--ds-interior);backdrop-filter:blur(var(--ds-blur));background:#14142180;padding:6px}.bar{gap:0;max-width:96%;overflow-x:auto;justify-content:safe center}.bar button{font-size:clamp(12px,2vw,15px);padding:0 clamp(6px,1.7vw,20px);white-space:nowrap;min-height:36px;min-width:max-content}.bar button[aria-pressed=false]{color:#d2cbe4}button[data-ds=shine]{background:linear-gradient(110deg,#e6d8ffea,#bda0ffe8);color:#161124;padding:0 22px}label[data-ds=search]{padding:13px 18px;width:min(250px,70%);border:1px solid #fff3}input{outline:none}input::placeholder{color:#cbc7de}button[data-ds=theme]{color:white;font-size:24px;background:#17142bba}button[data-ds=float]{font-size:21px}button:focus-visible{outline:2px solid white;outline-offset:-2px}output{font-size:14px;letter-spacing:.02em}[data-quiet] *,[data-quiet] *::before{animation:none!important;transition:none!important;translate:none!important}@media(prefers-reduced-transparency:reduce){.scene [data-ds]:not([data-ds=shine]){backdrop-filter:none;background:#161327}}';
  function style() {
    const v = values;
    return (
      ".scene{--duration:" +
      v.time +
      "ms;--day:" +
      (v.light || 96) +
      "%}\n.scene [data-ds]{--ds-time:" +
      v.time +
      "ms;--ds-rise:" +
      (v.rise || 0) +
      "px;--ds-blur:" +
      (v.blur || 0) +
      "px;--ds-gloss:" +
      (v.gloss || 0) / 100 +
      ";--ds-lens:" +
      (v.lens || 17) +
      "%}"
    );
  }
  function source() {
    return (
      '<!doctype html>\n<html lang="' +
      (en ? "en" : "zh-CN") +
      '"><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>Design Studio · ' +
      key +
      "</title>\n<!-- https://ggbond2424648901.github.io/design-studio/#lab/interactions/" +
      key +
      " · MIT -->\n<style>\n" +
      style() +
      "\nbody{margin:0}\n" +
      mat.css +
      "\n" +
      artCSS.replaceAll("}", "}\n") +
      '</style>\n<div class="scene"' +
      (values.quiet ? " data-quiet" : "") +
      ">" +
      markup() +
      "</div>\n<script>\n" +
      mat.rail.toString() +
      "\n" +
      mat.circle.toString() +
      "\n" +
      controller.toString() +
      '\ncontroller(document.querySelector(".scene"),"' +
      key +
      '",rail,circle)\n</script>\n<!--\n' +
      license +
      "\n--></html>"
    );
  }
  function update() {
    host.querySelector("#tuning").textContent = style();
    host.querySelector(".scene").toggleAttribute("data-quiet", values.quiet);
    $("pre").textContent = source();
  }
  function preview() {
    disposed?.();
    host.innerHTML =
      "<style>" +
      mat.css +
      "\n" +
      artCSS +
      '</style><style id="tuning"></style><div class="scene">' +
      markup() +
      "</div>";
    update();
    disposed = controller(
      host.querySelector(".scene"),
      key,
      mat.rail,
      mat.circle,
    );
  }
  function tune() {
    $("#sliders").replaceChildren();
    for (const [k, min, max, , name, unit, step] of params()) {
      const row = document.createElement("div");
      row.innerHTML =
        '<label for="' +
        k +
        '">' +
        name +
        '<output></output></label><input type="range" id="' +
        k +
        '" min="' +
        min +
        '" max="' +
        max +
        '" step="' +
        step +
        '">';
      const input = row.querySelector("input"),
        value = row.querySelector("output");
      input.value = values[k];
      value.value = values[k] + unit;
      input.oninput = () => {
        values[k] = +input.value;
        value.value = input.value + unit;
        update();
      };
      $("#sliders").append(row);
    }
    $("#quiet").checked = values.quiet;
    $("#load").disabled = !load();
    preview();
  }
  function show(_, id, english) {
    if (!keys.includes(id)) id = "nav";
    if (key === id && en === english) return;
    en = english;
    document.documentElement.lang = en ? "en" : "zh-CN";
    if (key !== id) {
      key = id;
      const draft=window.takeStudioDraft?.();
      values = (draft?.key===key && draft.values && load(draft.values)) || defaults();
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) values.quiet=true;
    }
    $("#group").textContent = t("官网交互", "Site interactions");
    $("h1").textContent = cases[key][+en];
    $("#hint").textContent = cases[key][2 + Number(en)];
    $("#params").textContent = t("动效参数", "Parameters");
    $("#reset").textContent = t("重置", "Reset");
    $("#load").textContent = t("载入预设", "Load preset");
    $("#replay").textContent = "↻ " + t("重新体验", "Replay");
    $("#download").textContent = t("下载 HTML", "Download HTML");
    $("#save").textContent = t("保存预设", "Save preset");
    $(".copy").textContent = t("复制代码", "Copy code");
    $(".check span").textContent = t("减少动态效果", "Reduce motion");
    const menu = $("#menu"),
      focus = menu.contains(document.activeElement);
    menu.replaceChildren();
    keys.forEach((k, i) => {
      const b = document.createElement("button");
      b.dataset.id = k;
      b.innerHTML = "<small>0" + (i + 1) + "</small>" + cases[k][+en];
      if (k === key) b.setAttribute("aria-current", "page");
      b.onclick = () => {
        if (parent === window) location.hash = k;
        else {
          // Update controls before the parent processes the asynchronous route change.
          show(null,k,en);
          parent.postMessage(
            { type: "studio-mode", mode: "interactions/" + k },
            location.origin,
          );
        }
      };
      menu.append(b);
    });
    const active = menu.querySelector("[aria-current]");
    if (focus) active.focus({ preventScroll: true });
    if (menu.scrollWidth > menu.clientWidth)
      menu.scrollLeft =
        active.offsetLeft - menu.clientWidth / 2 + active.offsetWidth / 2;
    tune();
  }
  $("#quiet").onchange = (e) => {
    values.quiet = e.target.checked;
    preview();
  };
  $("#replay").onclick = preview;
  $("#reset").onclick = () => {
    values = defaults();
    tune();
  };
  window.connectPresets = (bridge, opening) => {
    account=bridge;
    if(opening?.kind==="fx" && opening.payload.key===key){
      values=load(opening.payload.values)||values;
      if(matchMedia("(prefers-reduced-motion:reduce)").matches)values.quiet=true;
      tune();
    }
    $("#load").disabled=!load();
  };
  $("#save").onclick = () => {
    if(account){
      const ok=account.add({kind:"fx",title:cases[key][+en],payload:window.studioDraft()});
      notify(ok?t("已保存，等待同步","Saved · sync queued"):t("保存失败，请检查本机存储","Unable to store preset"));
      return;
    }
    try {
      localStorage.setItem(storage(), JSON.stringify(values));
      $("#load").disabled = false;
      notify(t("预设已保存到此设备", "Preset saved on this device"));
    } catch {
      notify(t("无法保存到此设备", "Storage unavailable"));
    }
  };
  $("#load").onclick = () => {
    values = load() || values;
    tune();
  };
  async function allowed() {
    if (parent === window)
      return (
        location.protocol === "file:" ||
        document.documentElement.hasAttribute("data-open-demo")
      );
    return new Promise((resolve) => {
      const done = (e) => {
        if (
          e.source === parent &&
          e.origin === location.origin &&
          e.data?.type === "lab-access"
        ) {
          removeEventListener("message", done);
          resolve(e.data.ok);
        }
      };
      addEventListener("message", done);
      parent.postMessage({ type: "lab-auth" }, location.origin);
    });
  }
  $(".copy").onclick = async () => {
    const code = source();
    if (!(await allowed())) return;
    try {
      await navigator.clipboard.writeText(code);
      notify(t("已复制完整 HTML", "HTML copied"));
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      document.body.append(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      notify(
        ok
          ? t("已复制完整 HTML", "HTML copied")
          : t("请选中下方代码复制", "Select the code to copy"),
      );
    }
  };
  $("#download").onclick = async () => {
    const code = source(),
      name = key;
    if (!(await allowed())) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([code], { type: "text/html;charset=utf-8" }),
    );
    a.download = "design-studio-" + name + ".html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };
  window.showStudioMode = show;
  if (parent === window) {
    if (
      location.protocol !== "file:" &&
      !document.documentElement.hasAttribute("data-open-demo")
    ) {
      location.replace("../#lab/interactions/nav");
      return;
    }
    const open = () =>
      show(null, location.hash.slice(1), navigator.language.startsWith("en"));
    addEventListener("hashchange", open);
    open();
  }
})();
