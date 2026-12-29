import { recipe, brandNotes, notices12 } from "./brands.mjs";
import photos from "./photos13.json" with { type: "json" };
import { studios } from "./studios13.mjs";
export const isFlagship = (id) => Object.hasOwn(studios, id);
export const flagshipIds = Object.keys(studios);
function mount(root, site, config) {
  const { project: p, angle, meta, photos } = config;
  const esc = (x) =>
    String(x ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  const name = esc(p?.name || meta.name),
    title = (x) => (p?.name ? name : x),
    subtitle = (x) => esc(p?.brief || p?.direction || x),
    cta = (x) => esc(p?.cta || x);
  let s = {},
    page = "home",
    current,
    stack = [],
    ticket = 0,
    cleanup = null;
  const q = (sel) => root.querySelector(sel);
  const pic = (id, label = "", cls = "") =>
    `<img class="${cls}" src="${photos[id]}" alt="${esc(label)}" draggable="false">`;
  const b = (label, key, val = "", cls = "") =>
    `<button type="button" class="${cls}" data-act="${key}" data-val="${esc(val)}">${label}</button>`;
  const link = (label, to, cls = "") => b(label, "go", to, cls);
  const jump = (label, to, cls = "") => b(label, "jump", to, cls);
  const tabs = (values, selected, key) =>
    `<div class="switches">${values.map((v, i) => b(v, key, i, i === selected ? "chosen" : "")).join("")}</div>`;
  const fmt = (x) => Number(x).toLocaleString("en-US");
  const back = () => {
    const item = stack.pop();
    page = item?.page || "home";
    draw(item?.top || 0, true);
  };
  function go(to) {
    if (!to || to === "home") stack = [];
    else if (page !== to) stack.push({ page, top: scrollY });
    page = to || "home";
    draw(0, true);
  }
  function draw(top = scrollY, enter = false) {
    if (cleanup) cleanup();
    const prior = document.activeElement;
    const key = prior?.dataset?.act,
      v = prior?.dataset?.val;
    current = site({
      s,
      page,
      go,
      back,
      draw,
      q,
      b,
      link,
      jump,
      tabs,
      name,
      esc,
      pic,
      fmt,
      title,
      subtitle,
      cta,
      project: p,
    });
    if (!current.html) throw Error("Missing screen");
    const home = page === "home";
    root.dataset.page = page;
    root.innerHTML =
      (home
        ? ""
        : `<div class="breadcrumb">${b("← Back", "back")} ${link(name, "home", "home")}<small>${esc(page.replaceAll("-", " "))}</small></div>`) +
      current.html +
      `<footer><span>${name}　/　Design Studio · Interactive concept</span>${home ? b("Back to top ↑", "top") : link("Overview ↗", "home")}<small>Fictional content · Local simulation</small></footer>`;
    const observer = new IntersectionObserver(
      (list) =>
        list.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("in");
            observer.unobserve(x.target);
          }
        }),
      { rootMargin: "80px" },
    );
    root.querySelectorAll("section,article.reveal").forEach((x) => observer.observe(x));
    const remove = current.ready?.();
    cleanup = () => {
      observer.disconnect();
      if (typeof remove === "function") remove();
    };
    if (enter && navigator.userActivation?.isActive) root.focus({ preventScroll: true });
    else if (key && navigator.userActivation?.isActive)
      [...root.querySelectorAll("button[data-act]")]
        .find((el) => el.dataset.act === key && el.dataset.val === v)
        ?.focus({ preventScroll: true });
    scrollTo({ top, behavior: "instant" });
    if (enter && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      root.animate(
        [
          { opacity: 0.64, transform: "translateY(5px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: config.ms, easing: "ease-out" },
      );
  }
  function click(e) {
    const target = e.target.closest("button[data-act]");
    if (!target || target.disabled) return;
    const { act: k, val: v } = target.dataset;
    if (k === "go") return go(v);
    if (k === "back") return back();
    if (k === "top")
      return scrollTo({
        top: 0,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    if (k === "jump")
      return q("#" + v)?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    current.act?.(k, v, target);
  }
  root.addEventListener("click", click);
  function onKey(e) {
    if (e.key === "Escape" && page !== "home" && !e.defaultPrevented) {
      e.preventDefault();
      back();
    }
  }
  document.addEventListener("keydown", onKey);
  const onScroll = () => {
    if (ticket) return;
    ticket = requestAnimationFrame(() => {
      ticket = 0;
      root.style.setProperty("--scroll", Math.min(1, scrollY / Math.max(1, innerHeight)).toFixed(3));
      current?.scroll?.();
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  draw(0);
  if (angle === "scene") go(meta.scene);
  if (angle === "task") go(meta.task);
  return () => {
    cleanup?.();
    cancelAnimationFrame(ticket);
    root.removeEventListener("click", click);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("scroll", onScroll);
  };
}
const foundation = `
*{box-sizing:border-box}
:root{--paper:var(--color-paper);--ink:var(--color-ink);--soft:var(--color-paper-2);--muted:var(--color-muted);--accent:var(--color-accent);--on:var(--color-accent-ink);--line:color-mix(in srgb,var(--ink) 17%,var(--paper));--pad:clamp(16px,5vw,96px);--radius:var(--radius-card);--space:clamp(10px,calc(var(--study-gap)*1.5),32px);--time:var(--study-duration);--type:var(--font-display);--ease:cubic-bezier(.22,.7,.23,1);scrollbar-width:thin;scrollbar-color:var(--line) var(--paper);scroll-padding-top:70px}
body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.52 Arial,system-ui,sans-serif}
#experience{outline:0;overflow-wrap:anywhere;min-height:100vh;overflow:clip}
h1,h2,h3,p,figure,blockquote,pre{margin:0}
h1,h2,h3{font-family:var(--type);letter-spacing:var(--tracking-display);line-height:1.06;text-wrap:balance}
h1{font-weight:var(--display-weight);font-size:clamp(36px,6.3vw,115px)}
h2{font-size:clamp(28px,4vw,72px)}h3{font-size:clamp(18px,2vw,32px)}
small{font-size:12px}p{max-width:60ch;text-wrap:pretty}p+p{margin-top:1em}
img,svg{display:block;width:100%;object-fit:cover}
button,input,textarea,select{color:inherit;font:inherit;max-width:100%;min-width:0}
button{border:0;background:none;padding:8px 0;cursor:pointer;font-weight:550;font-size:14px;text-align:inherit;line-height:1.32;transition:opacity var(--time),transform var(--time) var(--ease),background var(--time)}
button:hover{opacity:.76}button:active{transform:scale(.98)}button:disabled{opacity:.38;cursor:default}
button img{transition:transform var(--time) var(--ease)}
button:hover img{transform:scale(1.035)}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
input,textarea,select{border:1px solid var(--line);background:var(--paper);color:var(--ink);border-radius:min(var(--radius),12px);padding:10px 12px}
textarea{resize:vertical}input[type=range],input[type=checkbox]{accent-color:var(--accent);padding:0}
a{color:inherit}hr{border:0;border-top:1px solid var(--line);margin:20px 0}
section,article,aside,main,div,nav,header,figure{min-width:0}
section{scroll-margin-top:14px}
@keyframes arrive{from{opacity:.25;transform:translateY(13px)}}
section.in,.reveal.in{animation:arrive var(--time) var(--ease) both}
.btn,.solid,.line{padding:12px 19px;border-radius:min(var(--study-radius),32px);text-align:center;display:inline-flex;align-items:center;justify-content:center;gap:10px}
.btn{background:var(--accent);color:var(--on)}.solid{background:var(--ink);color:var(--paper)}.line{border:1px solid var(--line)}
.row,.spread,.switches,.breadcrumb,footer{display:flex;gap:var(--space);flex-wrap:wrap;align-items:center}
.spread,footer{justify-content:space-between}
.stack{display:grid;gap:var(--space);align-content:start}
.mono{font:12px/1.6 ui-monospace,Consolas,monospace;letter-spacing:.02em}
.switches{gap:6px}.switches button{border:1px solid var(--line);padding:8px 14px;border-radius:var(--radius)}.switches .chosen{background:var(--ink);color:var(--paper)}
.muted{color:var(--muted)}
.breadcrumb{position:sticky;top:0;z-index:12;background:var(--paper);padding:9px var(--pad);border-bottom:1px solid var(--line);gap:14px}
.breadcrumb small{margin-left:auto;text-transform:uppercase;letter-spacing:.08em}.breadcrumb .home{max-width:47%;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
footer{border-top:1px solid var(--line);padding:34px var(--pad);font-size:13px}footer small{width:100%;color:var(--muted)}
[data-page]:not([data-page=home]) main{min-height:calc(100vh - 108px)}
@media(max-width:640px){body{font-size:14px}button{min-height:39px}.row,.spread{gap:10px}input,textarea{font-size:16px}.breadcrumb{padding:5px 15px}.breadcrumb small{font-size:10px}.btn,.solid,.line{padding:11px 15px}}
`;
// The build carries unminified code for offline downloads. CLI and test runs use native source.
export function readableSources() {
  return Object.fromEntries(
    [["runtime", mount], ...Object.entries(studios).map(([id, [, handler]]) => [id, handler])].map(
      ([key, fn]) => [key, fn.toString().replaceAll("\r\n", "\n")],
    ),
  );
}
let cache;
export function flagship(m, p = null) {
  const source = typeof __DS13_SOURCE__ === "undefined" ? (cache ??= readableSources()) : __DS13_SOURCE__;
  const s = recipe(m),
    [meta, , style] = studios[s.id];
  const cfg = {
    meta,
    project: p,
    angle: m.angle,
    ms: s.ms,
    photos: Object.fromEntries(meta.media.map((k) => [k, photos[k]])),
  };
  const json = JSON.stringify(cfg).replaceAll("<", "\\u003c");
  const css =
    ":root{\n" +
    Object.entries(s.vars)
      .map(([k, v]) => "--" + k + ":" + v + ";")
      .join("\n") +
    "\n}\n" +
    foundation +
    style +
    `\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important;scroll-behavior:auto!important}#experience{--scroll:0!important}}`;
  const credit =
    brandNotes(m) +
    "\n" +
    notices12 +
    "\nPhotographic studies · Design Studio, generated specifically for these independent examples. No brand affiliation.";
  const md = [
    "# " + (p?.name || s.title),
    p?.brief,
    p?.direction,
    p?.target,
    p?.cta,
    meta.intent,
    meta.flow,
    brandNotes(m),
    credit.slice(credit.indexOf(notices12)),
  ]
    .filter(Boolean)
    .join("\n\n");
  const body = '<div id="experience" tabindex="-1" data-id="' + s.id + '"></div>';
  const script =
    "(" + source.runtime + ")(document.getElementById('experience')," + source[s.id] + "," + json + ");";
  const html =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data:; base-uri \'none\'; form-action \'none\'"><title>Design Studio · ' +
    s.title +
    "</title><!-- " +
    credit.replaceAll("--", "—") +
    " --><style>" +
    css +
    "</style></head><body>" +
    body +
    "<script>" +
    script +
    "</script></body></html>";
  return {
    html,
    css,
    md,
    script,
    body,
    profile: {
      ...s,
      layout: (m.angle || "home") + " · " + meta.scene,
      tier: "flagship",
      intent: meta.intent,
      flow: meta.flow,
    },
    credit,
    files13: () => {
      const main = `import React, {useRef,useEffect} from "react";
import {createRoot} from "react-dom/client";
import mount from "./runtime.js";
import site from "./site.js";
import config from "./project.json";
import "../style.css";
export function Study(){
 const element=useRef(null);
 useEffect(()=>mount(element.current,site,config),[]);
 return <div id="experience" tabIndex={-1} ref={element} data-id={config.meta.id} />;
}
createRoot(document.querySelector("#app")).render(<Study/>);
`;
      return {
        "index.html": html,
        "src/site.js": "/* Design Studio · MIT · see NOTICE.txt */\nexport default " + source[s.id] + "\n",
        "src/runtime.js":
          "/* Design Studio · MIT · see NOTICE.txt */\nexport default " + source.runtime + "\n",
        "src/main.jsx": main,
        "src/project.json": JSON.stringify(cfg, null, 2),
        "DESIGN.md": md,
        "NOTICE.txt": credit,
        "profile.json": JSON.stringify(s, null, 2),
        "app.html":
          '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Studio</title></head><body><div id="app"></div><script type="module" src="./src/main.jsx"></script></body></html>',
        "package.json": JSON.stringify(
          {
            private: true,
            type: "module",
            scripts: { dev: "vite --open /app.html", build: "vite build", preview: "vite preview" },
            dependencies: { react: "^19.2.0", "react-dom": "^19.2.0", vite: "^7.2.0" },
          },
          null,
          2,
        ),
        "vite.config.js": 'export default {base:"./", build:{rollupOptions:{input:"app.html"}}};\n',
        "README.md":
          "Open index.html directly for the standalone offline experience. For the editable React project, run npm install and npm run dev with Node 24. Use npm run build and npm run preview, then open /app.html. Edit src/site.js for views and behavior, src/project.json for project settings and original embedded images, style.css for styling. State is local to the page. All data and business actions are simulated. Keep NOTICE.txt with copies.\n\n" +
          credit,
      };
    },
  };
}
