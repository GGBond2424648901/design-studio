import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import {
  specs,
  recipe,
  rev,
  inkOn,
  cleanMix,
  validBrands,
  searchStudies,
  luminance,
  notices12,
} from "../src/brands.mjs";
import { renderStudy, studyFiles } from "../src/stage12.mjs";
import { layouts12 } from "../src/brandStyle.mjs";
import { generate, designFile } from "../src/concepts.mjs";
import { flagshipIds } from "../src/flagship13.mjs";
import { similarity, closest } from "../src/visual13.mjs";
assert.equal(flagshipIds.length, 12);
assert.equal(new Set(flagshipIds.map((base) => renderStudy({ base }).profile.flow)).size, 12);
const read = (f) => fs.readFileSync(f, "utf8").replaceAll("\r\n", "\n");
const docs = JSON.parse(read("skill/frontend-experience/references/brand-docs.json"));
assert.equal(rev, docs.rev);
assert.equal(specs.length, 134);
assert.equal(new Set(specs.map((s) => s.id)).size, 134);
assert.equal(new Set(specs.map((s) => s.hash)).size, 134);
assert.equal(new Set(specs.map((s) => s.layout + "/" + s.task + "/" + s.art)).size, 134);
assert(notices12.includes("2026 VoltAgent") && notices12.includes("2026 Design Studio"));
for (const s of specs) {
  const { html, profile, body } = renderStudy({ base: s.id });
  assert.equal(docs.items.find((x) => x.id === s.id).hash, s.hash);
  assert(Object.hasOwn(layouts12, s.layout));
  assert.equal(new Set(layouts12[s.layout][0].replaceAll("/", "")).size, 4);
  assert.equal(new Set(s.items).size, 3);
  assert(html.includes(profile.sources[0].reference));
  assert.equal(similarity(s.id, s.id).score, 100);
  if (profile.tier === "flagship") {
    const files = studyFiles(renderStudy({ base: s.id }));
    for (const f of [
      "src/site.js",
      "src/runtime.js",
      "src/main.jsx",
      "src/project.json",
      "app.html",
      "README.md",
      "NOTICE.txt",
      "index.html",
      "Study.jsx",
      "interaction.js",
      "package.json",
      "style.css",
      "vite.config.js",
    ])
      assert(files[f]?.length > 0, f);
    assert(files["DESIGN.md"].includes(profile.flow));
    assert.equal(JSON.parse(files["src/project.json"]).meta.id, s.id);
    assert(closest(s.id).other !== s.id);
    assert(body.includes("experience"));
  } else assert(!body.includes("undefined") && body.includes("data-go") && body.includes("data-pick"));
  assert(!/<(?:script|img|iframe)\b[^>]*src=/i.test(body));
  for (const c of [s.bg, s.ink, s.accent]) assert.match(c, /^#[0-9a-f]{6}$/i);
  const [a, b] = [luminance(s.bg), luminance(s.ink)].sort((x, y) => x - y);
  assert((b + 0.05) / (a + 0.05) >= 4.5, s.id);
  const [low, high] = [luminance(inkOn(s.accent)), luminance(s.accent)].sort((x, y) => x - y);
  assert((high + 0.05) / (low + 0.05) >= 4.5, s.id + " action");
}
const mix = {
  base: "stripe",
  typeface: "anthropic",
  motion: "airbnb",
  shape: "apple",
  color: "linear.app",
};
const trial = {
  name: "</script><iframe src=x>",
  cta: "Review",
  type: "system",
  brief: "Check",
  target: "Home",
};
const v = renderStudy(mix, trial),
  files = studyFiles(v);
assert(!v.html.includes(trial.name) && v.html.includes("\\u003ciframe"));
assert.equal(v.profile.journey.task, "dashboard");
assert.equal(v.profile.sources.length, 5);
for (const x of v.profile.sources) assert(files["DESIGN.md"].includes(x.reference));
assert(validBrands({ scene: mix }));
assert.equal(
  new Set(["story", "scene", "task"].map((angle) => renderStudy({ ...mix, angle }, trial).profile.layout))
    .size,
  3,
);
assert(!validBrands({ task: { ...mix, color: "../../foo" } }));
assert(!validBrands({ all: mix }));
assert.deepEqual(cleanMix({ base: "stripe", motion: "stripe" }), { base: "stripe" });
assert(searchStudies("stripe").some((x) => x.id === "stripe"));
const knowledge = JSON.parse(read("src/knowledge9.json"));
const project = { ...trial, refs: [], notes: {}, rules: [], direction: "", brands: { scene: mix } };
const result = generate(project, knowledge, []);
assert.deepEqual(
  result.map((p) => !!p.theme.brand),
  [false, true, false],
);
assert.equal(result[1].theme.vars["color-paper"], recipe(mix).bg);
let cli;
for (const name of ["design-studio", "ui-motion-designer", "frontend-experience"]) {
  const dir = "skill/" + name + "/scripts/";
  for (const f of [
    "studios13.mjs",
    "flagship13.mjs",
    "photos13.json",
    "visual13.json",
    "visual13.mjs",
    "art12.mjs",
    "brands.mjs",
    "brandStyle.mjs",
    "stage12.mjs",
    "controller12.mjs",
    "studies.json",
  ])
    assert.equal(read("src/" + f), read(dir + f), name + "/" + f);
  const run = (...args) =>
    execFileSync(process.execPath, [dir + "brand.mjs", ...args], { encoding: "utf8" });
  const html = run("--id", "stripe", "--color", "linear.app", "--format", "html");
  assert.equal(html, renderStudy({ base: "stripe", color: "linear.app" }).html);
  assert.deepEqual(JSON.parse(run("--id", "apple", "--compare", "stripe")), similarity("apple", "stripe"));
  const query = run("airbnb");
  if (cli) assert.equal(query, cli);
  else cli = query;
}
const md = execFileSync(
  process.execPath,
  [
    "skill/design-studio/scripts/propose.mjs",
    "--name",
    "Orbit",
    "--type",
    "system",
    "--brand",
    "stripe",
    "--color",
    "linear.app",
    "--select",
    "scene",
  ],
  { encoding: "utf8" },
);
assert(md.includes("/stripe/DESIGN.md") && md.includes("/linear.app/DESIGN.md"));
console.log(
  "PASS 134 studies, source attribution, HTML, project content, blends, proposals and 3 portable Skills",
);
