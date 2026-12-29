import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const read = (p) => fs.readFileSync(p, "utf8").replace(/^\uFEFF/, "").replaceAll("\r\n","\n");
const json = (p) => JSON.parse(read("data/" + p + ".json"));
assert(json("portable").version === "11.0", "Run only on the public starter");
const expected = [
  "works",
  "portable",
  "rights",
  "repos",
  "originals",
  "public-directory",
  "starter",
  "upstream",
  "v4-styles",
];
const ids = ["helix", "forma", "lumen", "sonic", "quantix"];
const works = json("works"),
  rights = json("rights"),
  approved = json("starter");
assert.deepEqual(Object.keys(rights).sort(), ids.sort());
assert.deepEqual(works.map((x) => x.id).sort(), ids);
assert.deepEqual(Object.keys(approved).sort(), ids);
for (const w of works) {
  const r = rights[w.id];
  assert(
    r.author === "Design Studio" &&
      r.license.startsWith("MIT") &&
      r.reference &&
      r.site &&
      r.licenseURL,
  );
  assert(
    w.src === "/?demo=" + w.id && /^\.\/src\/(Helix|Demos)\.jsx$/.test(w.local),
  );
  assert(approved[w.id].preview && approved[w.id].download);
  for (const f of ["reels/" + w.id + ".mp4", "gallery/" + w.id + ".webp"])
    assert(fs.statSync("public/" + f).size > 0);
}
for (const name of ["repos", "originals", "v4-styles"])
  assert.equal(json(name).length, 0);
const files = [];
function visit(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (dir === "." && ["node_modules", "dist","pages-dist", ".git"].includes(ent.name))
      continue;
    const f = path.join(dir, ent.name).split(path.sep).join("/");
    assert(!ent.isSymbolicLink(), "Unexpected link " + f);
    if (ent.isDirectory()) {
      visit(f);
      continue;
    }
    if (f.startsWith("data/"))
      assert(
        expected.includes(f.slice(5).replace(/\.json$/, "")) &&
          f.endsWith(".json"),
        f,
      );
    assert(
      !/(?:^|\/)(?:\.env(?!\.example$)|sources\/|backups\/|qa\/|.*\.(?:db|sqlite|pem|key|pfx|pid|log|bak)\b)/i.test(
        f,
      ),
      f,
    );
    if (/\.(?:mp4|webp|jpg|zip|png)$/.test(f)) {
      assert(
        /^public\/(art|reels|gallery)\/[\w.-]+$/.test(f) ||
          ["public/favicon-32.png","public/apple-touch-icon.png","skill/design-studio.zip","skill/ui-motion-designer.zip","skill/frontend-experience.zip"].includes(f),
        f,
      );
    } else {
      const data = read(f);
      assert(
        !/(?:\b[A-Z]:[\\/]([A-Za-z]|用户)|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----|gh[pousr]_[0-9a-zA-Z]{32,}|github_pat_[0-9a-zA-Z_]{50,}|GOCSPX-[\w-]{12,}|^(?:GOOGLE|GITHUB)_CLIENT_(?:SECRET|ID)=\S)/m.test(
          data,
        ),
        "Private path or token in " + f,
      );
    }
    files.push(f);
  }
}
visit(".");
assert.equal(read("LICENSE"),read("skill/frontend-experience/LICENSE"));
assert(read("public/lab/glass-hq/LICENSE.txt").includes("2026 Glass HQ"));
assert(!files.includes("skill/frontend-experience/local.json"));
const glass = JSON.parse(read("src/glass/files.json"));
assert(glass.length === new Set(glass).size && glass.includes("render/worker.ts"));
for (const file of glass) assert(files.includes("src/glass/liquidui/"+file),file);
for (const name of ["pier","summit","cove","stars"]) assert(files.includes("public/art/glass-"+name+".webp"));
assert(read("src/glass/liquidui/LICENSE").includes("Leo66Gao") && read("src/glass/SPEC-LICENSE").includes("Duoasa"));
assert(files.includes("src/glass/Forest.jsx") && files.filter(f=>f.startsWith("src/glass/")).every(f=>!/(?:data:video|base64,\w{300}|forest\.mp4|lantern\.jpg)/i.test(read(f))));
for(const icon of ["favicon.svg","favicon-32.png","apple-touch-icon.png"]){
  assert(files.includes("public/"+icon)&&read("index.html").includes('href="/'+icon+'"'),"Missing site icon "+icon);
}
assert(read("LICENSE").includes("2026 Design Studio"));
assert.equal(read("LICENSE"), read("skill/design-studio/LICENSE"));
assert.equal(read("LICENSE"), read("skill/ui-motion-designer/LICENSE"));
assert.equal(JSON.parse(read("src/guides.json")).length,16);
assert.equal(read("src/guides.json"),read("skill/design-studio/references/sources.json"));
assert.equal(JSON.parse(read("skill/ui-motion-designer/references/sources.json")).length,8);
for (const [file,dir] of [["motion93.json","scripts"],["library93.json","references"]])assert.equal(read("src/"+file),read("skill/design-studio/"+dir+"/"+file));
for (const name of ["advisor","inspect","monitor","concepts"])assert.equal(read("src/"+name+".mjs"),read("skill/design-studio/scripts/"+name+".mjs"));
const k9=JSON.parse(read("src/knowledge9.json"));
assert.equal(new Set(k9.themes.map(x=>x.slug)).size,50);
assert.equal(new Set(k9.rules.map(x=>x.id)).size,141);
assert.equal(read("src/knowledge9.json"),read("skill/design-studio/references/knowledge9.json"));
assert.equal(read("src/design9.mjs"),read("skill/design-studio/scripts/design9.mjs"));
console.log(
  "Public package verified:",
  files.length,
  "files,",
  works.length,
  "owned demo entries",
);

assert.equal(read("src/refine.mjs"),read("skill/design-studio/scripts/measure.mjs"));
