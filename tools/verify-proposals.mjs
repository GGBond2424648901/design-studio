import assert from "node:assert/strict";
import {
  catalog,
  search,
  generate,
  designFile,
  channels,
  rights,
  motionFor,
  motion,
  recommend,
} from "../src/concepts.mjs";
import { types, layouts } from "../src/design9.mjs";
import { validDocument } from "../src/workspace.mjs";
import k from "../src/knowledge9.json" with { type: "json" };
import guides from "../src/guides.json" with { type: "json" };
import raw from "../src/library93.json" with { type: "json" };
const pool = catalog(raw);
assert.equal(new Set(pool.map((x) => x.url.toLowerCase())).size, 4756);
for (const x of pool) {
  assert.equal(
    new URL(x.url).hostname.replace(/^www\./, ""),
    new URL(channels[x.key][1]).hostname.replace(/^www\./, ""),
  );
  if (x.site) {
    const u = new URL(x.site);
    assert(/^https?:$/.test(u.protocol) && !u.username && !u.password);
  }
  assert(rights(x).license);
}
assert.equal(new Set(motion.map((m) => m.repo)).size, 10);
for (const m of motion)
  assert(m.license === "MIT" && m.proof.includes(m.rev) && m.rev.length === 40);
const d = {
  name: "Atlas",
  brief: "搜索与筛选",
  target: "Home",
  type: "brand",
  direction: "",
  memo: "",
  theme: "editorial",
  layout: "spread",
  rules: [],
  ratings: {},
  notes: {},
  answers: {},
  refs: [],
};
assert.equal(recommend(d), "task");
assert.equal(motionFor({ ...d, brief: "天气" }, "task").name, "Meteocons");
assert.equal(
  motionFor({ ...d, brief: "统计金额" }, "task").name,
  "Number Flow",
);
for (const type of Object.keys(types)) {
  const doc = { ...d, type },
    ps = generate(doc, k, pool);
  assert.equal(new Set(ps.map((p) => p.theme.slug)).size, 3);
  assert.equal(new Set(ps.map((p) => p.layout)).size, 3);
  for (const p of ps) {
    assert(layouts[p.layout]);
    assert.equal(p.refs.length, 4);
    const md = designFile(doc, p, k, guides);
    assert(
      md.includes("Atlas") &&
        md.includes(p.flow) &&
        md.includes("--color-paper") &&
        md.includes(p.refs[0].x.url),
    );
  }
}
const x = search(pool, d, "task", "r", "linear")[0].x;
assert(/linear/i.test(x.name));
const pinned = { ...d, concept: "task", picks: { task: [x.url] } };
assert(validDocument({ d: pinned, history: [] }, k.themes));
assert(
  !validDocument(
    { d: { ...d, picks: { task: ["javascript:alert()"] } }, history: [] },
    k.themes,
  ),
);
assert.equal(generate(pinned, k, pool)[2].refs[0].x.url, x.url);
console.log("PASS 12.0 proposals, sources, pins, motion and project DESIGN.md");

const glassBrief = { ...d, brief: "液态玻璃取色器" };
assert.match(
  designFile(glassBrief, generate(glassBrief, k, pool)[0], k, guides),
  /#lab\/glass\/color/,
);

const navBrief = { ...d, brief: "导航切换和搜索聚焦" };
const navFile = designFile(navBrief, generate(navBrief, k, pool)[0], k, guides);
for (const id of ["nav", "search"])
  assert(navFile.includes("#lab/interactions/" + id));
