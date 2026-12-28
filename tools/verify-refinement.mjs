import assert from "node:assert/strict";
import {
  analyze,
  compareBoxes,
  validRun,
  trackLayout,
} from "../src/refine.mjs";
const a = {
  x: 5,
  y: 15,
  w: 40,
  h: 20,
  role: "control",
  family: "button",
  label: "A",
  scope: 1,
  tag: "button",
  radius: "8px",
  pad: "4px",
  size: 15,
  weight: 500,
  zone: "content",
  level: 0,
};
const b = { ...a, x: 7, y: 47, h: 25, label: "B" };
const d = compareBoxes(a, b);
assert.deepEqual(d.y, {
  start: 32,
  end: 37,
  center: 34.5,
  gap: 12,
  overlap: 0,
});
assert.equal(d.x.overlap, 38);
assert.equal(compareBoxes(b, a).x.start, -2);
assert.equal(compareBoxes(a, { ...a, x: 45 }).x.gap, 0);
const data = {
  boxes: [a, b, { ...a, role: "heading", family: "", level: 1, size: 32 }],
  width: 1440,
  height: 900,
  overflow: 0,
  image: "data:image/png;base64,AAAA",
};
assert(validRun(data));
assert(!validRun({ ...data, image: "https://example.invalid" }));
assert(!validRun({ ...data, boxes: [{ ...a, x: NaN }] }));
const audit = analyze(data);
assert.equal(audit.issues.length, 1);
assert.equal(audit.issues[0].field, "h");
assert.equal(audit.type[0], 2);
assert.deepEqual(audit.warnings, []);
assert(
  analyze({ ...data, boxes: [a, b] }).warnings.some((x) => x.key === "titles"),
);
assert(!analyze({ ...data, boxes: [a, { ...b, scope: 2 }] }).issues.length);
let x = 0,
  time = 0;
const anchor = {
  tagName: "HEADER",
  classList: [],
  getBoundingClientRect: () => ({ x, y: 0, width: 360, height: 50 }),
};
const win = {
  scrollY: 0,
  document: { querySelectorAll: () => [anchor] },
  performance: { now: () => time },
  requestAnimationFrame(fn) {
    time += 20;
    x = time === 20 ? 7 : 0;
    fn();
  },
  setTimeout,
  clearTimeout,
};
const run = await trackLayout({ wait: 60 }, win);
assert.equal(run.peak, 7);
assert.equal(run.rows[0].dx, 7);
assert.equal(x, 0);
await assert.rejects(trackLayout({ scenario: "lab" }, win));
console.log(
  "PASS refinement geometry, hierarchy, groups, validation and transient drift",
);
