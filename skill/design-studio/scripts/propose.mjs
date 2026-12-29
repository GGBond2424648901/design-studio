import {cleanMix} from "./brands.mjs";
import fs from "node:fs";
import { parseArgs } from "node:util";
import {
  channels,
  catalog,
  search,
  generate,
  designFile,
  conceptIds,
  recommend,
  motion,
  motionFor,
  rights,
} from "./concepts.mjs";
const read = (file) =>
  JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const ref = (name) =>
  read(new URL("../references/" + name + ".json", import.meta.url));
const { values: o } = parseArgs({
  options: Object.fromEntries([
    ...["help", "en", "motion", "json"].map((k) => [k, { type: "boolean" }]),
    ...[
      "brand","color","shape","typeface","tempo",
      "name",
      "brief",
      "type",
      "cta",
      "target",
      "direction",
      "project",
      "select",
      "out",
      "search",
      "source",
      "limit",
    ].map((k) => [k, { type: "string" }]),
  ]),
});
if (o.help) {
  console.log(
    "node scripts/propose.mjs [--project design-studio.json] --name NAME --type brand|shop|system|ai|ios --brief TEXT [--cta TEXT] [--target PAGE] [--direction TEXT] [--en] [--json]\n  --select story|scene|task [--out DESIGN.md] (creates a new file)\n  --search QUERY [--source l|r|n|c|t|b|a] [--limit 12]\n  --motion (10 source and license records)",
  );
  process.exit(0);
}
const data = o.project ? read(o.project) : {},
  d = {
    name: "",
    type: "brand",
    target: o.en ? "Home" : "首页",
    brief: "",
    direction: "",
    refs: [],
    notes: {},
    rules: [],
    answers: {},
    ratings: {},
    ...data.d,
  };
for (const key of ["name", "type", "brief", "cta", "target", "direction"])
  if (o[key] !== undefined) d[key] = o[key];
if(o.brand){
 const mix=cleanMix(Object.fromEntries(Object.entries({base:o.brand,color:o.color,shape:o.shape,typeface:o.typeface,motion:o.tempo}).filter(([,v])=>v)));
 const slot=o.select||d.concept||recommend(d);
 if(!conceptIds.includes(slot))throw Error("Unknown proposal");
 d.brands={...d.brands,[slot]:mix};
}
const en = !!o.en,
  k = ref("knowledge9"),
  pool = catalog(ref("library93")),
  options = generate(d, k, pool, en),
  id = o.select || d.concept || recommend(d);
if (
  !conceptIds.includes(id) ||
  (o.source && !Object.hasOwn(channels, o.source))
)
  throw Error("Check --select or --source");
const selected = options.find((p) => p.id === id);
const link = (x) => ({
  source: channels[x.key][0],
  name: x.name,
  reference: x.url,
  site: x.site || null,
  ...rights(x, en),
  colors: x.colors,
});
const json = (x) => console.log(JSON.stringify(x, null, 2));
if (o.motion) json({ suggested: motionFor(d, id).name, available: motion });
else if (o.search !== undefined || o.source)
  json(
    search(pool, d, id, o.source, o.search)
      .slice(0, Math.min(100, Math.max(1, Number(o.limit || 12))))
      .map(({ x, hits }) => ({ ...link(x), hits })),
  );
else if (o.out || (o.select && !o.json)) {
  const md = designFile(
    d,
    selected,
    k,
    ref("sources"),
    (data.works || []).filter((w) => d.refs.includes(w.id)),
    en,
    data.history || [],
  );
  if (o.out) {
    fs.writeFileSync(o.out, md, { flag: "wx" });
    console.log(o.out);
  } else process.stdout.write(md);
} else if (o.json)
  json({
    selection: id,
    options: options.map(({ refs, ...p }) => ({
      ...p,
      motionLibrary: motionFor(d, p.id),
      refs: refs.map(({ x, hits }) => ({ ...link(x), hits })),
    })),
  });
else
  for (const p of options)
    console.log(
      [
        p.letter +
          " · " +
          p.name +
          " (" +
          p.id +
          ") " +
          (p.id === id ? "★" : ""),
        p.why,
        p.flow,
        p.grid,
        p.theme.name + " · " + p.theme.display.face,
        p.motion,
        p.risk,
        motionFor(d, p.id).name,
        ...p.refs.map(({ x }) => x.name + " " + x.url),
        "",
      ].join("\n"),
    );
