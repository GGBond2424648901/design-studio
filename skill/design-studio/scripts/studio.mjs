#!/usr/bin/env node
import fs from "node:fs";
import {
  layouts,
  matches,
  compare,
  types,
  evaluate,
  report,
  tokens,
  themeLink,
} from "./design9.mjs";
const read = (path) =>
  JSON.parse(fs.readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
const k = read(new URL("../references/knowledge9.json", import.meta.url));
const guides = read(new URL("../references/sources.json", import.meta.url));
const source = (key) => guides.find((g) => g.key === key);
const args = process.argv.slice(2),
  has = (flag) => args.includes("--" + flag);
function opt(flag, fallback = "") {
  if (!has(flag)) return fallback;
  const value = args[args.indexOf("--" + flag) + 1];
  if (!value || value.startsWith("--"))
    throw Error("Missing value for --" + flag);
  return value;
}
const print = (obj) => console.log(JSON.stringify(obj, null, 2));
const query = opt("query");
if (has("themes")) {
  const g = source("hallmark");
  print({
    source: g,
    license: k.notices[0],
    themes: k.themes
      .filter((t) => matches(t, query))
      .map((t) => ({ ...t, reference: themeLink(g, t) })),
  });
} else if (has("css")) {
  const t = k.themes.find((x) => x.slug === opt("css"));
  if (!t) throw Error("Unknown theme");
  console.log(tokens(t, k.notices[0], themeLink(source("hallmark"), t)));
} else if (has("ux")) {
  const severity = opt("severity"),
    platform = /^ios$/i.test(opt("platform")) ? "Mobile" : opt("platform");
  if (platform && !["All", "Mobile", "Web", "VisionOS"].includes(platform))
    throw Error("Unknown platform. Choose All, Mobile, iOS, Web or VisionOS");
  if (severity && !k.rules.some((x) => x.severity === severity))
    throw Error("Unknown severity");
  print({
    source: source("promax"),
    license: k.notices[1],
    rules: k.rules.filter(
      (x) =>
        (!severity || severity === x.severity) &&
        (!platform || x.platform === "All" || platform === x.platform) &&
        matches(x, query),
    ),
  });
} else if (has("compare") || has("report")) {
  const data = read(opt(has("compare") ? "compare" : "report"));
  const valid = (d) =>
    d &&
    Array.isArray(d.refs) &&
    Object.hasOwn(layouts, d.layout) &&
    d.notes &&
    d.ratings &&
    d.answers &&
    Object.hasOwn(types, d.type) &&
    k.themes.some((t) => t.slug === d.theme);
  if (
    data.schema !== 9 ||
    !valid(data.d) ||
    !Array.isArray(data.history) ||
    data.history.some((h) => !valid(h.d))
  )
    throw Error(
      "Invalid Design Studio 9 history. Check schema, layout, theme, type, refs, notes, ratings and answers",
    );
  if (has("report"))
    console.log(report(data.d, k, guides, data.works || [], has("en")));
  else
    print(
      data.history
        .map((h) => ({
          time: h.time,
          name: h.d.name,
          ...compare(data.d, h.d, k.themes),
        }))
        .sort((a, b) => b.score - a.score),
    );
} else if (has("review")) {
  const type = opt("review");
  if (!Object.hasOwn(types, type))
    throw Error("Choose " + Object.keys(types).join(", "));
  const rules = opt("rules").split(",").filter(Boolean).map(Number);
  if (rules.some((id) => !k.rules.some((x) => x.id === id)))
    throw Error("Unknown UX rule");
  const rows = evaluate({ type, rules: [...new Set(rules)] }, k.rules).rows;
  print({
    type,
    checks: rows,
    sources: guides.filter((g) => rows.some((r) => r.key === g.key)),
  });
} else
  console.log(
    "Design Studio 11.0\nRelated commands from the Skill directory\n  node scripts/propose.mjs --help\n  node scripts/plan.mjs --help\n  node scripts/audit.mjs --help\n  node scripts/upstream.mjs --help\n\nStudio options\n--themes [--query editorial]\n--css dusk\n--ux [--query 键盘] [--platform Web|Mobile|iOS|VisionOS] [--severity Critical|High|Medium|Low]\n--review brand|shop|system|ai|ios [--rules 1,2,3]\n--compare design-studio.json\n--report design-studio.json [--en]",
  );
