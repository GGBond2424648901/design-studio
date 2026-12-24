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
