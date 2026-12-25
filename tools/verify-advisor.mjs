import assert from "node:assert/strict";
import fs from "node:fs";
import { plan, phases, lessonsFor, draftRisks } from "../src/advisor.mjs";
import { checkSources } from "../src/monitor.mjs";
import { validScan, patterns } from "../src/inspect.mjs";
import { validDocument } from "../src/workspace.mjs";
import { report } from "../src/design9.mjs";
const sources = JSON.parse(fs.readFileSync("src/guides.json"));
const k = JSON.parse(fs.readFileSync("src/knowledge9.json"));
for (const type of ["brand", "shop", "ai", "system", "ios"])
  for (const phase in phases) {
    const p = plan({ type, brief: "搜索 中文 筛选 按钮" }, phase);
    assert(
      p.methods.length <= 4 &&
        new Set(p.methods.map((x) => x.key)).size === p.methods.length,
    );
    assert(p.methods.every((m) => sources.some((g) => g.key === m.key)));
    assert(p.rules.every((id) => k.rules.some((r) => r.id === id)));
    assert.equal(new Set(p.rules).size, p.rules.length);
  }
assert(plan({ type: "ai", brief: "agent" }).rules.includes(93));
assert(plan({ type: "system", brief: "批量操作" }).rules.includes(91));
assert(plan({ type: "brand", brief: "中文筛选" }).rules.includes(120));
assert.equal(plan({ type: "shop" }, "review").methods[0].key, "impeccable");
const d = {
  type: "brand",
  brief: "",
  target: "",
  refs: ["a", "b"],
  answers: { a: { status: "pass" } },
  name: "Site",
  direction: "",
  memo: "",
  notes: {},
  rules: [],
  ratings: {},
  theme: k.themes[0].slug,
  layout: "stack",
};
assert.deepEqual(
  draftRisks(d).map((x) => x.code),
  ["task", "refs", "proof"],
);
assert(validDocument({ d, history: [] }, k.themes));
const lesson = {
  problem: "Cut off",
  fix: "Allow wrapping",
  result: "Tested 390",
  id: "x",
  time: 1,
};
const test = { ...d, lessons: [lesson] };
assert(validDocument({ d: test, history: [] }, k.themes));
assert(
  !validDocument(
    { d: { ...test, lessons: [lesson, lesson] }, history: [] },
    k.themes,
  ),
);
assert.equal(lessonsFor(d, [{ d: test }, { d: test }]).length, 1);
assert.equal(lessonsFor({ ...d, type: "ai" }, [{ d: test }]).length, 0);
assert.equal(
  lessonsFor({ ...test, lessons: [{ ...lesson, result: "" }] }, [{ d: test }])
    .length,
  0,
);
assert(report(test, k, sources, []).includes(lesson.result));
assert(!validScan({ findings: [{}] }));
assert(
  Object.values(patterns).every((p) => k.rules.some((x) => x.id === p[0])),
);
const baseline = JSON.parse(fs.readFileSync("src/upstream92.json"));
assert.deepEqual(
  baseline.rows.map((x) => [x.key, x.pin]),
  sources.map((x) => [x.key, x.rev]),
);
const one = sources[0];
let calls = 0;
const r = await checkSources(
  [one, { ...one, key: "dup", rev: "0".repeat(40) }, sources.at(-1)],
  async () => {
    calls++;
    return Response.json({ sha: one.rev });
  },
);
assert.equal(calls, 1);
assert.deepEqual(
  r.rows.map((x) => x.state),
  ["current", "changed", "manual"],
);
assert.equal(
  (await checkSources([one], async () => new Response("", { status: 403 })))
    .rows[0].reason,
  "limit",
);
assert.equal(
  (
    await checkSources([one], async () => {
      throw Error();
    })
  ).rows[0].state,
  "unknown",
);
console.log(
  "PASS 9.2 method routing, distinct pins, rate limits, evidence, lesson reuse, export and legacy drafts",
);
