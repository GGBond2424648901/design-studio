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
    "node scripts/brand.mjs [--stats | query | --id linear.app [--read | --section Typography] [--root directory]]",
  );
} else if (args.includes("--stats")) {
  console.log(
    JSON.stringify({
      author: data.author,
      revision: data.rev,
      count: data.items.length,
      groups: data.groups.map(([name], i) => [
        name,
        data.items.filter((r) => r.group === i).length,
      ]),
      license: "MIT",
    }),
  );
} else if (args.includes("--read") || args.includes("--section")) {
  const r = data.items.find((r) => r.id === opt("--id"));
  if (!r || !/^[\w-]+(?:\.[\w-]+)*$/.test(r.id))
    fail("Provide an indexed --id");
  const config = new URL("../local.json", import.meta.url);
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
  const items = data.items.filter((r) =>
    opt("--id")
      ? r.id === opt("--id")
      : [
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
        id: r.id,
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
