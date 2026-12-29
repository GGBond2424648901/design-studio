import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const args = process.argv.slice(2);
const root = [
  process.env.DESIGN_STUDIO_ROOT,
  fileURLToPath(new URL("../../../", import.meta.url)),

].find((x) => x && fs.existsSync(path.join(x, "data", "works.json")));
if (!root) {
  console.error(
    "未找到 Design Studio 索引，请设置 DESIGN_STUDIO_ROOT 指向项目目录",
  );
  process.exit(1);
}
function flag(n, needsValue = false) {
  const i = args.indexOf("--" + n);
  if (i < 0) return needsValue ? null : false;
  if (needsValue && !args[i + 1]) throw Error("缺少 --" + n + " 参数");
  return args.splice(i, needsValue ? 2 : 1)[needsValue ? 1 : 0];
}
const data = (n) => path.join(root, "data", n);
const read = (n) =>
  JSON.parse(fs.readFileSync(data(n + ".json"), "utf8").replace(/^\uFEFF/, ""));
const works = read("works"),
  repos = read("repos"),
  index = new Map(works.map((x) => [x.id, x]));
const out = (value) => console.log(JSON.stringify(value, null, 2));
const limit = Math.min(500, Math.max(1, parseInt(flag("limit", true)) || 8)),
  category = flag("category", true),
  id = flag("id", true),
  source = flag("source"),
  stats = flag("stats"),
  boards = flag("boards"),
  board = flag("board", true);
const sevenOnly = flag("seven");
const projects = flag("projects"),
  systems = flag("systems"),
  sites = flag("sites"),
  commercial = flag("commercial"),
  multi = flag("multi"),
  industry = flag("industry", true),
  provider = flag("provider", true),
  projectFiles = flag("project-files"),
  projectSources = flag("project-sources");
const origin = flag("origin", true),
  newOnly = flag("new"),
  originals = flag("originals"),
  sources = flag("sources"),
  files = flag("files"),
  directory = flag("directory");
const studio = flag("studio"),
  group = flag("group", true),
  styles = flag("styles"),
  reference = flag("references"),
  repoList = flag("studio-sources"),
  fileList = flag("studio-files"),
  ref = flag("ref", true);
if (fs.existsSync(data("portable.json"))) {
  const results = works.filter(
    (x) =>
      (!id || x.id === id) &&
      (!category || x.category === category) &&
      args.every((q) =>
        JSON.stringify(x).toLowerCase().includes(q.toLowerCase()),
      ),
  );
  out(
    stats
      ? {
          version: "13.0",
          portable: true,
          works: works.length,
          community: "node scripts/community.mjs",
        }
      : results.slice(0, limit),
  );
  process.exit(0);
}
const vault = process.env.STUDIO_LIBRARY || "./library";
const additions=[...new Map([7,9,92,93].flatMap(n=>{const f=path.join(vault,"round"+n,"entries.json");return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,"utf8")):[]}).map(x=>[x.id,x])).values()];
for (const row of additions) {
  if (index.has(row.id)) continue;
  index.set(row.id,row);
  if(row.collection==="work") works.push(row);
}
const catalog = fs.existsSync(data("vault-sources.json"))
  ? read("vault-sources")
  : [];
const normalized = (v) =>
  String(v || "")
    .toLowerCase()
    .replace(/[ ._-]/g, "");
const requested = normalized(origin);
const exact = catalog.some((x) => normalized(x.origin) === requested);
const accepts = (x) =>
  !origin ||
  (exact
    ? normalized(x.origin) === requested
    : normalized(x.origin).includes(requested));
function format(x) {
  if (!x) return null;
  if (x.seven) return {...x, preview:"http://127.0.0.1:4290/#"+ (x.collection==="work"?"work=":"code=") +encodeURIComponent(x.id),poster:x.cover,implementation:x.local};
  return {
    ...x,
    preview: "http://127.0.0.1:4290/#work=" + encodeURIComponent(x.id),
    video: x.vault
      ? path.join(vault, "public", "reels", x.id + ".mp4")
      : undefined,
    poster: x.src
      ? path.join(x.vault ? vault : root, "public", "gallery", x.id + ".webp")
      : undefined,
    implementation: x.implementation
      ? x.implementation
      : x.period
        ? path.join(root, "public", "lab", "frames.js")
        : x.shader
          ? path.join(root, "src", "Shader.jsx")
          : x.id.startsWith("orb-")
            ? path.join(root, "src", "Orb.jsx")
            : x.local,
  };
}
const projectMatch = (w) =>
  w.project &&
  (!multi || w.pages > 1) &&
  (!sites || w.group === "websites") &&
  (!systems || w.group === "systems") &&
  (!commercial || w.group === "commercial") &&
  (!provider || normalized(w.provider).includes(normalized(provider))) &&
  (!industry || normalized(w.industry).includes(normalized(industry)));
const projectFilter =
  projects || systems || sites || commercial || multi || industry || provider;
const projectWorks = works.filter((x) => x.project);
if (studio || group || styles || reference || repoList || fileList || ref) {
  const terms = args
    .join(" ")
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const list = fileList
    ? JSON.parse(
        fs.readFileSync(path.join(vault, "round3", "files.json"), "utf8"),
      ).map(([name, local]) => ({ name, local }))
    : repoList
      ? read("v4-sources")
      : reference
        ? read(
            fs.existsSync(data("originals.json"))
              ? "originals"
              : "v4-reference",
          )
        : styles || ref
          ? read("v4-styles")
          : read("v4-works");
  const found = list.filter(
    (x) =>
      (!ref || x.ref === ref) &&
      (!id || x.id === id || x.name === id) &&
      (!group || group === x.group) &&
      (!category || category === x.category) &&
      (!(provider || origin) ||
        normalized(x.site || x.provider || x.name).includes(
          normalized(provider || origin),
        )) &&
      terms.every((t) =>
        [
          x.title,
          x.id,
          x.category,
          x.kind,
          x.access,
          x.site,
          x.name,
          x.repo,
          x.local,
          x.tags,
          x.url,
          x.website,
          x.provider,
          x.topic,
          x.group,
          x.author,
          x.ref,
        ]
          .join(" ")
          .toLowerCase()
          .includes(t),
      ),
  );
  out({
    hits: found.length,
    items: found.slice(0, limit).map((x) =>
      x.round === 3
        ? format(x)
        : reference
          ? {
              ...x,
              id: "ref-" + x.ref,
              preview: "http://127.0.0.1:4290/#studio=refs:" + x.ref,
              api: "http://127.0.0.1:4293/v1/items/ref-" + x.ref,
              desk: "http://127.0.0.1:4290/#code=ref-" + x.ref,
            }
          : x.group === "styles"
            ? {
                ...x,
                preview: "http://127.0.0.1:4290/#studio=styles:" + x.ref,
              }
            : x,
    ),
  });
} else if (projectFiles || projectSources) {
  const base = path.join(vault, "round2"),
    p = path.join(base, projectFiles ? "project-files.json" : "records.json");
  if (!fs.existsSync(p))
    throw Error("找不到第二轮源码索引，请检查 STUDIO_LIBRARY");
  const allowed = new Set(
    projectWorks.filter(projectMatch).map((w) => w.projectId),
  );
  const terms = args.join(" ").toLowerCase().split(/\s+/).filter(Boolean);
  const list = JSON.parse(fs.readFileSync(p, "utf8"))
    .map((x) =>
      projectFiles
        ? { name: x[0], local: x[1] }
        : { ...x, local: x.dir || path.join(base, "repos", x.name) },
    )
    .filter(
      (x) =>
        (!id || x.name === id.replace(/^p2-/, "")) &&
        (!projectFilter || allowed.has(x.name)) &&
        terms.every((t) =>
          [x.name, x.url, x.local].join(" ").toLowerCase().includes(t),
        ),
    );
  out({
    hits: list.length,
    items: list.slice(0, limit).map((x) => ({
      ...x,
      preview: index.has("p2-" + x.name)
        ? "http://127.0.0.1:4290/#work=p2-" + x.name
        : null,
    })),
  });
} else if (sources || directory || files) {
  const terms = args.join(" ").toLowerCase().split(/\s+/).filter(Boolean);
  let list = catalog;
  if (directory) list = read("vault-directory");
  if (files) {
    const file = path.join(vault, "source-files.json");
    if (!fs.existsSync(file)) {
      console.error("找不到源文件清单，请设置 STUDIO_LIBRARY");
      process.exit(2);
    }
    list = JSON.parse(fs.readFileSync(file, "utf8")).map(([n, local]) => ({
      origin: catalog[n]?.origin,
      local,
    }));
  }
  const found = list.filter(
    (x) =>
      accepts(x) &&
      terms.every((t) => Object.values(x).join(" ").toLowerCase().includes(t)),
  );
  out({
    hits: found.length,
    items: found.slice(0, sources ? found.length : limit),
  });
} else if (stats) {
  const count = (k) =>
    Object.fromEntries(
      Object.entries(Object.groupBy(works, (x) => x[k])).map(([n, v]) => [
        n,
        v.length,
      ]),
    );
  out({
    root,
    works: works.length,
    studio7:{works:additions.filter(r=>r.collection==="work").length, guides:additions.filter(r=>r.collection==="repo").length},
    curated: works.filter((w) => w.origin).length,
    newRecordings: works.filter((w) => w.vault && !w.project && w.round !== 3)
      .length,
    studio5: fs.existsSync(data("originals.json"))
      ? (() => {
          const rows = read("originals");
          return {
            references: rows.length,
            videos: rows.filter((x) => x.medium === "video").length,
            mobile: rows.filter((x) => x.mobile).length,
            iframeCandidates: rows.filter((x) => x.embed).length,
            pageFragments: rows.filter((x) => x.markup).length,
            repositoryLinks: rows.filter((x) => x.brand).length,
            uniqueRepositories: new Set(
              rows.filter((x) => x.brand).map((x) => x.brand.url),
            ).size,
            preview: "http://127.0.0.1:4290/#studio=refs",
            api: "http://127.0.0.1:4293/v1",
          };
        })()
      : undefined,
    studio4: fs.existsSync(data("v4-stats.json"))
      ? read("v4-stats")
      : undefined,
    projects: projectWorks.length,
    projectPages: projectWorks.reduce((a, w) => a + w.pages, 0),
    multiPageProjects: projectWorks.filter((w) => w.pages > 1).length,
    projectGroups: Object.fromEntries(
      Object.entries(Object.groupBy(projectWorks, (w) => w.group)).map(
        ([n, a]) => [n, a.length],
      ),
    ),
    origins: catalog.length,
    playableOrigins: catalog.filter((x) => x.previews).length,
    snapshots: repos.length,
    upstream: new Set(repos.map((r) => r.url.toLowerCase())).size,
    byCategory: count("category"),
    byType: count("kind"),
  });
} else if (boards || board) {
  let list = [];
  if (fs.existsSync(data("studio.sqlite"))) {
    const { DatabaseSync } = await import("node:sqlite");
    const db = new DatabaseSync(data("studio.sqlite"), { readOnly: true });
    const r = db.prepare("SELECT value FROM state WHERE id='personal'").get();
    db.close();
    list = r ? JSON.parse(r.value).boards : [];
  }
  if (boards)
    out(list.map((b) => ({ id: b.id, name: b.name, count: b.items.length })));
  else {
    const found = list.filter((b) => b.name === board || b.id === board);
    if (found.length !== 1) {
      console.error("未找到唯一灵感板，请使用 --boards 查看 ID。");
      process.exit(2);
    }
    const b = found[0];
    out({
      name: b.name,
      goal: b.goal,
      items: b.items.map((x) => ({ ...x, work: format(index.get(x.id)) })),
    });
  }
} else if (id) {
  if (!index.has(id)) {
    console.error("不存在的案例 ID");
    process.exit(2);
  }
  out(format(index.get(id)));
} else {
  const terms = args
    .join(" ")
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const scored = (source ? repos : works)
    .filter(
      (w) =>
        accepts(w) &&
        (!sevenOnly || w.seven) &&
        (!originals || w.origin) &&
        (!newOnly || (w.vault && !w.project && w.round !== 3)) &&
        (!projectFilter || projectMatch(w)) &&
        (!category || w.category === category),
    )
    .map((w) => {
      const txt = [
        w.id,
        w.name,
        w.title,
        w.category,
        w.tags,
        w.origin,
        w.industry,
        w.provider,
        w.originalTitle,
        w.routes?.map((r) => r.original),
        w.kind,
        w.note,
        w.author,
        w.repo,
        w.source,
        source ? w.url : "",
      ]
        .join(" ")
        .toLowerCase();
      const title = [w.title, w.name].join(" ").toLowerCase();
      const score = terms.reduce(
        (n, k) => n + (title.includes(k) ? 7 : txt.includes(k) ? 1 : -1e5),
        0,
      );
      return { w, score };
    })
    .filter((x) => x.score >= 0)
    .sort((a, b) => b.score - a.score);
  out({
    hits: scored.length,
    items: scored.slice(0, limit).map((x) => (source ? x.w : format(x.w))),
  });
}
