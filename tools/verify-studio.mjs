import "./verify-refinement.mjs";
import "./verify-materials.mjs";
import "./verify-presets.mjs";
import "./verify-proposals.mjs";
import "./verify-advisor.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import {
  archive,
  compare,
  checks,
  report,
  tokens,
  themeLink,
  matches,
} from "../src/design9.mjs";
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const k = read("src/knowledge9.json"),
  sources = read("src/guides.json");
const d = {
  name: "Original",
  type: "brand",
  refs: ["A", "B"],
  theme: "editorial",
  layout: "spread",
  answers: {},
  notes: {},
  ratings: {},
  rules: [9, 40],
};
assert.equal(new Set(sources.map((g) => g.key)).size, 16);
for (const g of sources)
  for (const key of ["author", "reference", "site", "license", "licenseURL"])
    assert.ok(g[key], g.key + " " + key);
assert.equal(k.themes.length, 50);
assert.equal(k.rules.length, 141);
const g = sources.find((g) => g.key === "hallmark");
for (const t of k.themes) {
  const css = tokens(t, k.notices[0], themeLink(g, t));
  for (const key of [
    "--color-paper",
    "--color-ink",
    "--color-accent",
    "--font-display",
    "Copyright",
    t.slug + ".md",
  ])
    assert.ok(css.includes(key));
}
assert.equal(compare(d, d, k.themes).score, 100);
assert.equal(compare(d, { ...d, refs: ["B", "C"] }, k.themes).score, 73);
assert.equal(
  compare({ ...d, layout: null }, { ...d, layout: null }, k.themes).parts
    .layout,
  0,
);
const h = archive([], d);
assert.equal(archive(h, d).length, 1);
assert.equal(archive(h, { ...d, brief: "New audience" }).length, 2);
assert.ok(matches(k.rules[8], "减少动态"));
assert.ok(
  checks({ ...d, type: "ios" }, k.rules)
    .find((x) => x.id === "ux40")
    .question[0].includes("VoiceOver"),
);
const md = report(d, k, sources, [], true);
for (const notice of k.notices) assert.ok(md.includes(notice));
const invoke = (...args) =>
  JSON.parse(
    execFileSync(
      process.execPath,
      ["skill/design-studio/scripts/studio.mjs", ...args],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    ),
  );
assert.equal(invoke("--ux", "--platform", "iOS").rules.length, 80);
assert.throws(() => invoke("--ux", "--platform", "typo"));
assert.ok(
  invoke("--review", "system").checks.some((x) => x.key === "operational"),
);
console.log(
  "PASS workshop: attribution, theme exports, guide filters, iOS, review, history and deduplication",
);

import {
  createWorkspace,
  reconcile,
  validDocument,
} from "../src/workspace.mjs";
import { W, H, describe, similarity, nearPairs } from "../src/visual.mjs";
const testD = { ...d, brief: "", target: "home", memo: "", direction: "" },
  initial = { d: testD, history: [] };
assert(validDocument(initial, k.themes));
assert(!validDocument({ d: { ...testD, refs: 4 }, history: [] }, k.themes));
let row = null,
  offline = false;
const r = {
  get: async () => {
    if (offline) throw Error("offline");
    return structuredClone(row);
  },
  put: async (doc, rev) => {
    if (rev !== (row?.revision || 0)) return null;
    row = {
      revision: rev + 1,
      payload: structuredClone(doc),
      updated_at: new Date().toISOString(),
    };
    return row;
  },
};
function memory(cache = null) {
  return { getItem: () => cache, setItem: (_, v) => (cache = v) };
}
function device(storage = memory(), remote = r) {
  return createWorkspace({
    key: "test",
    empty: initial,
    themes: k.themes,
    remote,
    storage,
  });
}
const cache = memory(),
  a = device(cache),
  b = device();
await a.sync();
assert(!row);
a.write({ d: { ...testD, name: "Desktop" }, history: [{ time: 1, d: testD }] });
await a.sync();
await b.sync();
assert.equal(b.getSnapshot().doc.d.name, "Desktop");
offline = true;
a.write({ ...a.getSnapshot().doc, d: { ...testD, name: "Offline" } });
await a.sync();
assert(a.getSnapshot().dirty);
a.stop();
offline = false;
b.write({ d: { ...testD, name: "Mobile" }, history: [] });
await b.sync();
const reloaded = device(cache);
await reloaded.sync();
await b.sync();
assert(reloaded.getSnapshot().conflict);
assert.equal(b.getSnapshot().doc.d.name, "Offline");
assert.deepEqual(
  b.getSnapshot().doc.history.map((x) => x.d.name),
  ["Mobile"],
);
assert.equal(
  archive(
    [{ time: 2, d: testD }],
    Object.fromEntries(Object.entries(testD).reverse()),
  ).length,
  1,
);
const orphan = device(memory(JSON.stringify(initial)), null);
orphan.write(initial);
assert(!orphan.getSnapshot().dirty);
const concurrent = reconcile(
  { d: testD, history: [{ time: 3, d: testD }] },
  { d: testD, history: [{ time: 3, d: { ...testD, name: "collision" } }] },
  null,
);
assert.equal(new Set(concurrent.doc.history.map((h) => h.time)).size, 2);
for (const dev of [reloaded, b, orphan]) dev.stop();
function pixels(delta, reverse) {
  const p = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const x = i % W,
      a = x < 10 !== reverse ? 216 : 38;
    p.set([a + delta, a - 10, a + 10, 255], i * 4);
  }
  return describe(p);
}
const photo = pixels(0, false),
  other = pixels(0, true),
  near = pixels(6, false);
assert.equal(similarity(photo, photo).score, 100);
assert(similarity(photo, other).score < 60);
assert(similarity(photo, near).score >= 90);
assert.equal(similarity(photo, null), null);
assert.equal(
  nearPairs([photo, near, other].map((vector, id) => ({ id, vector }))).length,
  1,
);
console.log(
  "PASS two clients, offline recovery, conflicts, deletion, timestamps, canonical JSON and visual matching",
);
