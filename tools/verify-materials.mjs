import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
const read = (f) => fs.readFileSync(f, "utf8");
const prefix = "skill/frontend-experience/";
const db = JSON.parse(read(prefix + "references/brand-docs.json"));
assert.equal(db.items.length, 134);
assert(db.license.includes("2026 VoltAgent"));
assert.equal(new Set(db.items.map((i) => i.id)).size, db.items.length);
assert.equal(new Set(db.items.map((i) => i.hash)).size, db.items.length);
for (const i of db.items) {
  assert.match(i.id, /^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/);
  assert(i.title && db.groups[i.group]?.length === 2 && i.topics.length);
  assert(i.palette.length && i.palette.every((c) => /^#[0-9a-f]{6}$/i.test(c)));
}
const run = (...args) =>
  JSON.parse(
    execFileSync(process.execPath, [prefix + "scripts/brand.mjs", ...args]),
  );
assert.equal(run("--id", "linear.app")[0].source, db.repo);
assert(run("金融科技").some((x) => x.id === "stripe"));
assert(read("public/lab/glass-hq/LICENSE.txt").includes("2026 Glass HQ"));
assert(read("src/Hero.jsx").includes('className="playGlass"'));
assert(!read("src/Hero.jsx").includes("glass-hq"));
assert(read("public/lab/lens.js").includes("import("));
console.log("Brand studies, CLI and material credits verified");
