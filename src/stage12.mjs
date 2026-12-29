import { recipe, notices12, brandNotes } from "./brands.mjs";
import { illustration } from "./art12.mjs";
import { css12, layouts12 } from "./brandStyle.mjs";
import { interaction } from "./controller12.mjs";
const esc = (x) =>
  String(x).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
function trial(p) {
  const type = p.type || "brand",
    en = !!p.en;
  const [task, action, items] =
    {
      system: ["tasks", "Complete/完成任务", "Review/审核;Publish/发布;Archive/归档"],
      ai: ["talk", "Send/发送", "Discover/探索;Compose/创作;Refine/优化"],
      shop: ["shop", "Add to bag/加入购物袋", "Basic/基础;Pro/专业;Studio/工作室"],
      ios: ["tabs", "Save/保存", "Now/此刻;Explore/探索;Profile/个人"],
      brand: ["essay", "View details/了解详情", "Overview/概览;Approach/方法;Work/作品"],
    }[type] || [];
  if (!task) throw Error("Unknown project type");
  const tr = (x) => x.split("/")[en ? 0 : 1];
  return {
    task,
    head: p.name || p.target || (en ? "New project" : "新项目"),
    note:
      [p.target, p.brief || p.direction].filter(Boolean).join(" · ") ||
      (en ? "Your project preview" : "项目风格试穿"),
    cta: p.cta || tr(action),
    items: items.split(";").map(tr),
    en,
  };
}
const category = {
  tabs: "Channels",
  stay: "Destinations",
  edit: "Workspace",
  find: "Results",
  essay: "Sections",
  product: "Collection",
  tasks: "Open items",
  chart: "Performance",
  code: "Files",
  car: "Finish",
  book: "Availability",
  talk: "Prompts",
  build: "Pipeline",
  flow: "Workflow",
  query: "Data explorer",
  compare: "Compare",
  gallery: "Library",
  timeline: "Storyboard",
  make: "Studio",
  mail: "Inbox",
  cards: "Wallet",
  shop: "Collection",
  playlist: "Playlist",
  ride: "Route",
  convert: "Currency",
};
function fields(s) {
  const input = (label, value = "", type = "text", more = "") =>
    `<label>${label}<input data-field type="${type}" maxlength="120" value="${esc(value)}" ${more}></label>`;
  const small = s.en === false;
  const note = small ? "内容" : "Message";
  const range = input("Position", 0, "range", 'min="0" max="100" step="1"');
  const days = `<fieldset><legend>September · 2027</legend>${[13, 14, 15, 16, 17, 18, 19].map((d, i) => `<button type="button" data-day="${d}" aria-pressed="${!i}">${d}</button>`).join("")}</fieldset>`;
  const variants = {
    chart:
      '<strong data-total></strong><svg viewBox="0 0 360 82" aria-label="Sample values"><polyline fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="3"/></svg>',
    stay: days + input("Nights", 2, "number", 'min="1" max="14"'),
    book: days,
    edit: `<label>Draft<textarea data-field rows="2" maxlength="256">${esc(s.items[0])}</textarea></label>`,
    talk:
      "<div data-log></div>" +
      input(note, "", "text", `placeholder="${small ? "输入一条消息" : "Write something…"}"`),
    find: input("Search", "", "search", 'placeholder="Filter the list…"'),
    make: input("Describe a variation", s.items[0]),
    mail: input("Subject", s.items[0]),
    query:
      input("Filter sample data", "", "search", 'placeholder="North, West or East"') +
      "<table><tbody></tbody></table>",
    code: `<label>Sandbox · text only<textarea spellcheck="false" data-field rows="3" maxlength="320"></textarea></label>`,
    car: input("Rotation", 0, "range", 'min="-15" max="15"'),
    tasks: '<progress value="0" max="3"></progress>',
    flow: '<progress value="0" max="3"></progress>',
    build: '<progress value="0" max="3"></progress>',
    timeline: range,
    playlist: range,
    ride: input("Pickup", "Central Park"),
    compare: "<table><tbody></tbody></table>",
    convert:
      input("USD", 100, "number", 'min="1" max="999999" step="any"') + "<strong data-total></strong>",
    gallery: '<div class="strip"><i></i><i></i><i></i></div>',
    product: input("View angle", 0, "range", 'min="-12" max="12"'),
    shop: input(small ? "数量" : "Quantity", 1, "number", 'min="1" max="9"'),
    cards: "<strong data-total></strong>",
  };
  return variants[s.task] || "";
}
import {isFlagship,flagship} from "./flagship13.mjs";
export function renderStudy(m, project = null) {
  if(isFlagship(m.base))return flagship(m,project);
  const b = recipe(m);
  const s = project ? { ...b, ...trial(project), project: true } : b;
  const angle = project?.angle || m.angle;
  if (angle === "scene") s.layout = "panorama";
  if (angle === "task") s.layout = "workbench";
  if (angle === "story") s.layout = "spread";
  const small = s.en === false,
    brand = project ? s.head : s.title;
  const parts = {
    h: `<section class="headline"><small>${esc(project ? project.target || (small ? "项目预览" : "Project preview") : category[s.task])}</small><h1>${esc(s.head)}</h1><p>${esc(s.note)}</p></section>`,
    v: `<figure>${illustration(s)}<figcaption><b>01</b><span data-caption></span></figcaption></figure>`,
    p: `<nav aria-label="${small ? "切换内容" : "Selections"}">${s.items.map((x, i) => `<button data-pick="${i}" type="button" aria-pressed="${i === 0}"><small>0${i + 1}</small><span>${esc(x)}</span><i aria-hidden="true">↗</i></button>`).join("")}</nav>`,
    w: `<form>${fields(s)}<output role="status"></output><button type="button" data-go><span>${esc(s.cta)}</span><b aria-hidden="true">→</b></button></form>`,
  };
  const [areas, cols, style] = layouts12[s.layout];
  const order = [...new Set(areas.replaceAll("/", ""))];
  const head = `<header><strong>${esc(brand)}</strong><small>${small ? "交互样例" : "Interactive study"}</small><button type="button" data-reset>${small ? "重置" : "Reset"} ↺</button></header>`;
  const body = `<body data-id="${s.id}" data-color="${b.mix.color || s.id}" data-shape="${b.mix.shape || s.id}" data-typeface="${b.mix.typeface || s.id}" data-kind="${s.task}" data-layout="${s.layout}" data-motion="${s.motion}" class="${style}" data-choice="0" data-step="0">${head}<main>${order.map((id) => parts[id]).join("")}</main></body>`;
  const css = css12(s, areas, cols);
  const md =
    (project
      ? ["# " + project.name, project.target, project.brief, project.direction, project.cta, project.angle]
          .filter(Boolean)
          .join("\n") + "\n\n"
      : "") +
    brandNotes(m) +
    "\n\nRendered scene · " +
    s.layout +
    " / " +
    s.task +
    "\n\n~~~css\n" +
    css.split("/* scene */")[0] +
    "\n~~~\n\n" +
    notices12;
  const credit = [...s.sources.map((x) => x.title + " · " + x.reference), notices12]
    .join("\n")
    .replaceAll("--", "—");
  const html = `<!doctype html>
<html lang="${small ? "zh-CN" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<title>${esc(brand)} · Design Studio</title>
<!-- ${credit} -->
<style>${css}</style></head>
${body.replace("</body>", "<script>" + interaction + "</script></body>")}</html>`;
  return { html, css, md, script: interaction, body, profile: s, credit };
}
export function studyFiles(view) {
  const { html, css, md, script, profile: s, credit } = view;
  const header = "/* " + credit.replaceAll("*/", "* /") + " */\n";
  const jsx =
    header +
    'import React from "react";\nconst html = ' +
    JSON.stringify(html).replaceAll("<", "\\u003c") +
    ';\nexport default function Study({height=680}) {\n return <iframe title="Design Studio" sandbox="allow-scripts" style={{border:0,width:"100%",height}} srcDoc={html} />;\n}\n';
  return {
    "index.html": html,
    "Study.jsx": jsx,
    "style.css": header + css,
    "interaction.js": header + script,
    "profile.json": JSON.stringify(s, null, 2),
    "DESIGN.md": md,
    "NOTICE.txt": credit,
    "README.md":
      "Open index.html offline. CSS and JS are embedded for portability. The separate files are editable copies. Study.jsx embeds the same document in React.\n\n" +
      credit,
    ...(view.files13?.()||{}),
  };
}
