import {study,recipe,searchStudies,previewLink} from "../src/brands.mjs";
import {renderStudy,studyFiles} from "../src/stage12.mjs";
import { account, origin, shared } from "./auth.mjs";
import { publicData, canExport, canPreview } from "./public-data.mjs";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import {
  base,
  search,
  details,
  entry,
  documentFor,
  source,
  archive,
  directory,
  loadDependency,
} from "./resources.mjs";
const hl = loadDependency("highlight.js/lib/core");
for (const name of [
  "javascript",
  "typescript",
  "glsl",
  "xml",
  "css",
  "json",
  "markdown",
  "python",
  "scss",
  "bash",
  "yaml",
])
  hl.registerLanguage(
    name,
    loadDependency("highlight.js/lib/languages/" + name),
  );
function highlight(text, file) {
  const e = path.extname(file).toLowerCase().slice(1);
  const lang =
    {
      js: "javascript",
      jsx: "javascript",
      ts: "typescript",
      tsx: "typescript",
      html: "xml",
      svg: "xml",
      md: "markdown",
      mjs: "javascript",
      py: "python",
      yml: "yaml",
      frag: "glsl",
      vert: "glsl",
    }[e] || e;
  if (
    !hl.getLanguage(lang) ||
    text.length > 100000 ||
    text.split("\n").some((x) => x.length > 1500)
  )
    return null;
  return hl.highlight(text, { language: lang, ignoreIllegals: true }).value;
}
const ui = origin,
  host = "127.0.0.1:4293";
export function library(req, res, internal = false) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'none'; frame-ancestors 'none'; sandbox",
  );
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Cross-Origin-Resource-Policy", "same-site");
  const send = (v, code = 200) => {
    res.writeHead(code, { "Content-Type": "application/json;charset=utf-8" });
    res.end(JSON.stringify(publicData(v)));
  };
  if (
    (!internal && req.headers.host !== host) ||
    (req.headers.origin &&
      ![ui, "http://" + host].includes(req.headers.origin)) ||
    req.headers["sec-fetch-site"] === "cross-site"
  )
    return send({ error: "只允许本地访问" }, 403);
  res.setHeader("Access-Control-Allow-Origin", ui);
  res.setHeader("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }
  if (req.method !== "GET") return send({ error: "只读接口" }, 405);
  const download = (name, type) => {
    res.writeHead(200, {
      "Content-Disposition":
        "attachment; filename*=UTF-8''" +
        encodeURIComponent(name).replaceAll("'", "%27"),
      "Content-Type": type,
    });
  };
  try {
    let u = new URL(req.url, base),
      parts = u.pathname.split("/").slice(1).map(decodeURIComponent),
      [v, route, id, op] = parts,
      q = Object.fromEntries(u.searchParams);
    if (v !== "v1" || parts.length > 4) return send({ error: "未知接口" }, 404);
    if (route === "health")
      return send({ ready: true, version: "13.0", api: base });
    if(route==="brands"){
      if(!id) return send(searchStudies(q.q||q.query||""));
      if(!study(id)) return send({error:"Unknown brand"},404);
      const mix={base:id};
      for(const key of ["color","typeface","shape","motion"])if(q[key]){
        if(!study(q[key]))return send({error:"Unknown donor"},400);
        mix[key]=q[key];
      }
      if(!op)return send({...recipe(mix),preview:previewLink(id)});
      if(!account(req))return send({error:"请登录后获取文件"},401);
      const key=({html:"index.html",css:"style.css",md:"DESIGN.md",react:"Study.jsx",js:"interaction.js"})[op];
      if(typeof key!=="string")return send({error:"Unknown format"},404);
      download(id+"-"+key,"application/octet-stream");
      return res.end(studyFiles(renderStudy(mix))[key]);
    }
    if (route === "search") return send(search(q));
    if (route === "references") return send(directory().map(row => canPreview(row.id) ? row :
      {...row, media: null, mobile: null, medium: null, embed: false, previewReady: false}));
    if (route !== "items" || !id) return send({ error: "未知接口" }, 404);
    if (!op) {
      const d = details(id);
      return send({ ...d, ...(!canPreview(id) ? {media:null,embed:false,medium:null} : {}), canExport: canExport(d) });
    }
    if (!account(req)) return send({ error: "请登录后获取文件" }, 401);
    if (!canExport(details(id)))
      return send({ error: "此版本未开放站内分发，请查看原始出处" }, 403);
    if (op === "file") {
      let r = source(id, q.file, q.offset, q.limit);
      if (q.highlight === "1") r.html = highlight(r.text, r.file);
      return send(r);
    }
    if (op === "download") {
      const e = entry(id, q.file);
      download(path.basename(e.name), "application/octet-stream");
      if (e.p)
        return fs
          .createReadStream(e.p)
          .on("error", () => res.destroy())
          .pipe(res);
      return res.end(e.body);
    }
    if (op === "ai") return send({ text: documentFor(id, q.file, true) });
    if (op === "md") {
      const doc = documentFor(id, q.file, true);
      download(id + ".md", "text/markdown;charset=utf-8");
      return res.end(doc);
    }
    if (op === "zip") {
      details(id);
      download(id + ".zip", "application/zip");
      return archive(id, res);
    }
    return send({ error: "未知操作" }, 404);
  } catch (e) {
    if (!res.headersSent)
      send(
        { error: e.status ? e.message : "资源暂时无法读取" },
        e.status || 400,
      );
    else res.destroy();
  }
}
const app = http.createServer((req, res) => library(req, res, false));
app.on("error", (e) => {
  if (e.code !== "EADDRINUSE") throw e;
  console.error("Local resource service already running or port busy");
});
app.listen(4293, "127.0.0.1", () => console.log(base));
