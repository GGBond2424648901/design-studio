// Run from the repository root with a local, pinned VoltAgent checkout. Never execute Markdown.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const read = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
const db = JSON.parse(read("skill/frontend-experience/references/brand-docs.json"));
const root = process.argv[2];
if (!root) throw Error("Pass path to awesome-design-md");
const defs = new Map(
  read("tools/directions.tsv")
    .trim()
    .split("\n")
    .map((line) => {
      const [id, ...rest] = line.split("|");
      return [id, rest];
    }),
);
assert.equal(defs.size, db.items.length);
const curated = {
  kraken: "ffffff 101114 7132f5 8 8 600",
  lamborghini: "000000 ffffff FFC000 0 8 750",
  lovable: "f7f4ed 1c1c1c 3b82f6 16 8 500",
  mastercard: "F3F0EE 141413 CF4500 24 8 500",
  runwayml: "030303 ffffff e9ecf2 8 4 500",
  sanity: "ffffff 0b0b0b 0052ef 4 4 600",
  spotify: "121212 ffffff 1ed760 999 8 800",
  starbucks: "f2f0eb 1e3932 006241 999 8 600",
  tesla: "ffffff 171a20 3E6AE1 4 8 550",
  theverge: "131313 ffffff 3cffd0 0 4 800",
};
const custom = {
  spacex: ["000000", "ffffff", "ededed"],
  dji: ["ffffff", "181818", "0070d5"],
  binance: ["0b0e11", "eaecef", "fcd535"],
  sentry: ["1f1633", "ffffff", "e1567c"],
  playstation: ["000000", "ffffff", "0070d1"],
  shopify: ["000000", "ffffff", "95bf47"],
  revolut: ["191c1f", "ffffff", "4f55f1"],
  "nintendo-2001": ["7a8aba", "101420", "e60012"],
  hashicorp: ["000000", "ffffff", "ffffff"],
  paypal: ["ffffff", "000000", "003087"],
  nike: ["ffffff", "111111", "111111"],
  ysl: ["ffffff", "000000", "000000"],
  v0: ["fafafa", "171717", "171717"],
  intercom: ["f5f1ec", "111111", "111111"],
  mixpanel: ["fafafa", "1f2023", "7856ff"],
  figma: ["ffffff", "000000", "000000"],
};
const field = (d, key) => d.match(new RegExp("^ +" + key + ": +[\"']?([^\\n\"']+)", "m"))?.[1]?.trim();
const section = (d, key) => d.split("\n" + key + ":\n")[1]?.split(/\n\w+/)[0] || "";
const pick = (s, def) => (Number.isFinite(parseFloat(s)) ? parseFloat(s) : def);
const specs = db.items.map((r) => {
  assert(/^[a-z0-9.-]+$/.test(r.id));
  const id = r.id,
    d = read(path.join(root, "design-md", id, "DESIGN.md"));
  assert.equal(createHash("sha256").update(d).digest("hex"), r.hash, id);
  const fm = d.match(/^---\n([\s\S]+?)\n---[ \t]*\n/)?.[1] || "";
  const [layout, art, task, head, note, cta, options, motion] = defs.get(id);
  assert(motion && options.split(";").length === 3);
  const palette = section(fm, "colors"),
    type = section(fm, "typography"),
    round = section(fm, "rounded"),
    space = section(fm, "spacing");
  const primary =
    section(fm, "components").match(/(?:button-primary|primary-button):\n((?:    .+\n?)+)/)?.[1] || "";
  const token = field(primary, "rounded")?.match(/rounded\.([\w-]+)/)?.[1];
  const hex = (key, fallback) => field(palette, key)?.match(/#[a-f0-9]{6}/i)?.[0] || fallback;
  const manual = curated[id]?.split(" ");
  const inkSet = manual || custom[id];
  let [bg, ink, accent] = inkSet
    ? inkSet.slice(0, 3).map((x) => "#" + x)
    : [hex("canvas", r.palette[0]), hex("ink", r.palette[1]), hex("primary", r.palette[2])];
  assert(
    [bg, ink, accent].every((x) => /^#[a-f0-9]{6}$/i.test(x)),
    id,
  );
  const entries = [...type.matchAll(/^  ([\w.-]+):[^\n]*\n((?:    .+\n?)+)/gm)].map(([, name, style]) => ({
    name,
    style,
    size: pick(field(style, "fontSize"), 0),
  }));
  const heading =
    entries.find((x) => /^(display|hero|heading-1|h1)(-|$)/.test(x.name) && x.size >= 25) || entries[0];
  const typeBlock = heading?.style || type;
  const height = pick(field(typeBlock, "fontSize"), 58);
  const body = entries.find((x) => /^(body|paragraph|text)(-md|-base|-regular)?$/.test(x.name));
  const btn =
    entries.find((x) => x.name === field(primary, "typography")?.match(/typography\.([\w-]+)/)?.[1]) ||
    entries.find((x) => x.name === "button");
  const padding = (field(primary, "padding") || "")
    .match(/[\d.]+px/g)
    ?.slice(0, 2)
    .map(parseFloat);
  const fontMetrics = {
    scale: heading?.name || "adapted",
    bodyPx: body?.size || 14,
    buttonPx: btn?.size || 14,
    buttonWeight: pick(field(btn?.style || "", "fontWeight"), 600),
    buttonPadding: padding || [10, 17],
    leading: pick(field(typeBlock, "lineHeight"), 1.04),
  };
  const weight = pick(manual?.[5] || field(typeBlock, "fontWeight"), 600);
  const radius = pick(manual?.[3] || field(round, token || "md"), 8);
  const gap = pick(manual?.[4] || field(space, "sm"), 8);
  const face =
    field(typeBlock, "fontFamily")
      ?.split(/[,#]/)[0]
      .trim()
      .replace(/[^A-Za-z0-9 .-]/g, "") ||
    r.fonts[0] ||
    "System sans";
  const family =
    /serif|editorial|Copernicus|Georgia|Reckless|Domaine|arcadia|pplx|^Wired/i.test(face) &&
    !/sans-serif/i.test(face)
      ? "serif"
      : /mono/i.test(face)
        ? "mono"
        : /condensed|Futura|din-bold/i.test(face)
          ? "narrow"
          : "sans";
  const tracking = Number((pick(field(typeBlock, "letterSpacing"), -1.8) / height).toFixed(3));
  return {
    id,
    fontMetrics,
    title: r.title,
    group: r.group,
    layout,
    art,
    task,
    head,
    note,
    cta,
    items: options.split(";"),
    motion,
    bg,
    ink,
    accent,
    face,
    family,
    height,
    weight,
    radius,
    gap,
    tracking,
    mode: fm ? "tokens" : "manual",
    paletteAdjusted: !!inkSet,
    responsive: r.topics.some((t) => /responsive/i.test(t)),
    hash: r.hash,
  };
});
const output = {
  rev: db.rev,
  repo: db.repo,
  groups: db.groups,
  license: db.license,
  own: read("LICENSE"),
  specs,
};
const contents = JSON.stringify(output, null, 2) + "\n";
for (const dir of [
  "src",
  ...["design-studio", "ui-motion-designer", "frontend-experience"].map((p) => "skill/" + p + "/scripts"),
]) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + "/studies.json", contents);
}
console.log(
  "Profiles",
  specs.length,
  ...["layout", "art", "task", "motion"].map((k) => k + " " + new Set(specs.map((x) => x[k])).size),
);
