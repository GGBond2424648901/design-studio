import {similarity} from "./visual13.mjs";
import {experience,searchStudies,cleanMix,recipe,previewLink} from "./brands.mjs";
import {renderStudy,studyFiles} from "./stage12.mjs";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const load = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const data = JSON.parse(
  load(new URL("../references/brand-docs.json", import.meta.url)),
);
const args = process.argv.slice(2);
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
const url = (row) =>
  data.repo + "/blob/" + data.rev + "/design-md/" + row.id + "/DESIGN.md";
function fail(note) {
  console.error(note);
  process.exit(1);
}
if (args.includes("--help") || !args.length) {
  console.log(
    "node scripts/brand.mjs [--id apple --compare stripe | --id nike --export new-folder | --stats | query | --id stripe --format html|css|js|json|md|react [--color nike --typeface anthropic --shape apple --motion airbnb --name Demo --type shop --out demo.html] | --id linear.app [--read | --section Typography] [--root directory]]",
  );
} else if (args.includes("--stats")) {
  console.log(
    JSON.stringify({
      author: data.author,
      revision: data.rev,
      count: data.items.length,
      flagships:data.items.filter(x=>experience(x.id).tier==="flagship").length,
      groups: data.groups.map(([name], i) => [
        name,
        data.items.filter((r) => r.group === i).length,
      ]),
      license: "MIT",
    }),
  );
} else if (args.includes("--compare")){
 const pair=similarity(opt("--id"),opt("--compare"))
 if(!pair)fail("Choose two indexed ids")
 console.log(JSON.stringify(pair))
} else if(args.includes("--format")||args.includes("--export")){
 const base=opt("--id");
 const fields=["color","typeface","shape","motion"];
 const mix=cleanMix({base,...(opt("--angle")?{angle:opt("--angle")}:{ }),...Object.fromEntries(fields.filter(k=>args.includes("--"+k)).map(k=>[k,opt("--"+k)]))});
 const project=opt("--name")?{name:opt("--name"),type:opt("--type")||"brand",brief:opt("--brief")||"",target:opt("--target")||"",cta:opt("--cta")||"",en:args.includes("--en")}:null;
 if(args.includes("--export")){
  const dir=opt("--export")
  if(!dir||fs.existsSync(dir))fail("Use a new output directory")
  const files=studyFiles(renderStudy(mix,project))
  fs.mkdirSync(dir)
  for(const [name,code] of Object.entries(files)){
   const file=path.join(dir,name)
   fs.mkdirSync(path.dirname(file),{recursive:true})
   fs.writeFileSync(file,code,{flag:"wx"})
  }
  console.log(Object.keys(files).length+" files exported")
 }else{
 const key=({html:"index.html",react:"Study.jsx",css:"style.css",js:"interaction.js",md:"DESIGN.md",json:"profile.json"})[opt("--format")];
 if(typeof key!=="string")fail("Unknown format");
 const file=studyFiles(renderStudy(mix,project))[key];
 if(opt("--out"))fs.writeFileSync(opt("--out"),file,{flag:"wx"});else process.stdout.write(file);
 }
} else if (args.includes("--read") || args.includes("--section")) {
  const r = data.items.find((r) => r.id === opt("--id"));
  if (!r || !/^[\w-]+(?:\.[\w-]+)*$/.test(r.id))
    fail("Provide an indexed --id");
  const config = new URL(fs.existsSync(new URL("../local.json",import.meta.url))?"../local.json":"../../frontend-experience/local.json", import.meta.url);
  const dir =
    opt("--root") ||
    process.env.DESIGN_MD_ROOT ||
    (fs.existsSync(config) ? JSON.parse(load(config)).root : null);
  if (!dir) fail("Set --root to the local checkout. " + url(r));
  const base = fs.realpathSync(dir),
    file = fs.realpathSync(path.join(base, "design-md", r.id, "DESIGN.md"));
  const rel = path.relative(base, file);
  if (
    rel.startsWith("..") ||
    path.isAbsolute(rel) ||
    fs.statSync(file).size > 1048576
  )
    fail("Unexpected input");
  const text = load(file);
  if (createHash("sha256").update(text).digest("hex") !== r.hash)
    fail("Version mismatch. " + url(r));
  const section = opt("--section")?.toLowerCase();
  const selected = section
    ? text
        .split(/(?=^##\s)/m)
        .find(
          (block) =>
            block.startsWith("## ") &&
            block.split("\n")[0].toLowerCase().includes(section),
        )
    : text;
  if (!selected) fail(r.topics.join(" | "));
  console.log(
    selected +
      "\n\n---\nIndependent study by VoltAgent · " +
      url(r) +
      "\n" +
      data.repo +
      "\nBrand assets excluded.\n\n" +
      data.license,
  );
} else {
  const query = args.join(" ").toLowerCase();
  const hits=new Set(searchStudies(query).map(x=>x.id));
  const items = data.items.filter((r) =>
    opt("--id")
      ? r.id === opt("--id")
      : hits.has(r.id)||[
          r.id,
          r.title,
          ...r.palette,
          ...r.fonts,
          ...r.topics,
          ...data.groups[r.group],
        ]
          .join(" ")
          .toLowerCase()
          .includes(query),
  );
  if (!items.length) fail("No match");
  console.log(
    JSON.stringify(
      items.map((r) => ({
        id: r.id, ...experience(r.id), preview: previewLink(r.id), layout:recipe({base:r.id}).layout, motion:recipe({base:r.id}).motion, task:recipe({base:r.id}).task,
        title: r.title,
        group: data.groups[r.group],
        palette: r.palette,
        fonts: r.fonts,
        topics: r.topics,
        author: data.author,
        reference: url(r),
        source: data.repo,
        license: "MIT",
        proof: data.repo + "/blob/" + data.rev + "/LICENSE",
      })),
      null,
      2,
    ),
  );
}
