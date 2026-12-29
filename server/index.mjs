import "./vault.mjs";
import { community, attachState, withheld, posts } from "./community.mjs";
import { renderPage } from "./site.mjs";
import { library } from "./library.mjs";
import { auth, account, origin, shared } from "./auth.mjs";
import { canServeAsset, canPreview, publicData } from "./public-data.mjs";
import { get, summary, supplements } from "./resources.mjs";
import http from "node:http";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { preview, stream } from "./preview.mjs";
process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const db = new DatabaseSync(
  process.env.STUDIO_STATE_DB || "data/studio.sqlite",
);
db.exec(
  "PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS state(id TEXT PRIMARY KEY,value TEXT NOT NULL)",
);
attachState(db);
const read = db.prepare("SELECT value FROM state WHERE id=?"),
  write = db.prepare("INSERT OR REPLACE INTO state VALUES(?,?)");
const rows = (n) => JSON.parse(fs.readFileSync("data/" + n + ".json", "utf8")).concat(n==="works"?supplements.filter(w=>w.collection==="work"):[]);
const list = (name, id, hidden) =>
  JSON.stringify(
    publicData(
      rows(name)
        .filter((x) => !hidden.has(id(x)))
        .map((row) => {
          const key = id(row),
            a = get(key);
          const val = {
            ...a,
            credits: summary(a).credits,
            previewReady: canPreview(key),
          };
          if (name === "works" && !canPreview(key)) {
            delete val.src;
            delete val.routes;
          }
          return val;
        }),
    ),
  );
let cacheKey = null,
  catalog,
  repos,
  styles;
function cached() {
  const hidden = withheld(),
    key = JSON.stringify([...hidden]);
  if (key !== cacheKey) {
    catalog = list("works", (x) => x.id, hidden);
    repos = list("repos", (x) => "repo-" + x.name, hidden);
    styles = list("v4-styles", (x) => "style-" + x.ref, hidden);
    cacheKey = key;
  }
  return hidden;
}
cached();
http.createServer(preview).listen(4291, "127.0.0.1");
http
  .createServer(async (req, res) => {
    try {
      const u = new URL(req.url, origin),
        url = decodeURIComponent(u.pathname);
      if (
        req.headers.host !== new URL(origin).host ||
        u.origin !== origin ||
        (req.headers.origin &&
          req.headers.origin !== origin &&
          !url.startsWith("/api/auth/callback/"))
      )
        return res.writeHead(403).end();
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
      res.setHeader("X-Frame-Options", "SAMEORIGIN");
      if (
        /^\/(gallery|reels)\//i.test(url) &&
        withheld().has(
          url
            .split("/")
            .pop()
            .replace(/\.\w+$/, ""),
        )
      )
        return res.writeHead(404).end();
      if (url.startsWith("/api/community/"))
        return await community(req, res, u);
      if (url === "/api/skill.zip" || url === "/api/motion.zip" || url === "/api/frontend.zip") {
 const name=url==="/api/motion.zip"?"ui-motion-designer":url==="/api/frontend.zip"?"frontend-experience":"design-studio";
        if (req.method !== "GET") return res.writeHead(405).end();
        if (!account(req)) return res.writeHead(401).end();
        res.setHeader(
          "Content-Disposition",
          'attachment; filename="'+name+'.zip"',
        );
        res.setHeader("Content-Type", "application/zip");
        return res.end(fs.readFileSync("skill/"+name+".zip"));
      }
      if (url.startsWith("/v1/")) return library(req, res, true);
      if (url.startsWith("/api/auth/")) return await auth(req, res, u);
      if (url === "/auth-result") {
        res.setHeader("Content-Type", "text/html;charset=utf-8");
        return res.end(
          '<!doctype html><meta charset="UTF-8"><title>Design Studio</title><p>' +
            (u.searchParams.get("success") === "1"
              ? "授权完成，可以返回设计站。"
              : "授权未完成，请返回设计站重试。") +
            '</p><a href="/">返回 Design Studio</a><script>if(window.opener){window.opener.postMessage({type:"studio-oauth"},location.origin);window.close()}</script>',
        );
      }
      const json = (body) => {
        res.setHeader("Content-Type", "application/json;charset=utf-8");
        res.end(body);
      };
      if (url === "/api/state") {
        const user = account(req);
        if (!user) return res.writeHead(401).end();
        if (req.method === "GET") return json(read.get(user.id)?.value || "{}");
        if (
          req.method === "PUT" &&
          req.headers.origin === origin &&
          req.headers["content-type"] === "application/json" &&
          req.headers["x-studio-user"] === user.id
        ) {
          let body = "";
          req.setEncoding("utf8");
          for await (const part of req) {
            body += part;
            if (body.length > 3000000) return res.writeHead(413).end();
          }
          if (account(req)?.id !== user.id) return res.writeHead(403).end();
          const x = JSON.parse(body);
          if (
            !Array.isArray(x.boards) ||
            !Array.isArray(x.likes) ||
            x.boards.some(
              (b) =>
                !b || !Array.isArray(b.items) || typeof b.name !== "string",
            )
          )
            throw Error();
          write.run(
            user.id,
            JSON.stringify({ boards: x.boards, likes: x.likes }),
          );
          return json('{"ok":true}');
        }
        return res.writeHead(403).end();
      }
      if (!["GET", "HEAD"].includes(req.method))
        return res.writeHead(405).end();
      if (url === "/api/catalog") {
        const hidden = cached(),
          extra = posts().filter((w) => !hidden.has(w.id));
        return json(
          extra.length
            ? JSON.stringify(publicData(extra)).slice(0, -1) +
                (catalog === "[]" ? "]" : "," + catalog.slice(1))
            : catalog,
        );
      }
      if (url === "/api/repos" || url === "/api/styles") cached();
      if (url === "/api/repos") return json(repos);
      if (url === "/api/styles") return json(styles);
      if (url === "/api/config")
        return json(
          JSON.stringify({
            vault: shared
              ? process.env.STUDIO_VAULT_ORIGIN + "/vault"
              : "http://127.0.0.1:4292/vault",
            shared,
            version: "11.0",
            portable: fs.existsSync("data/portable.json"),
          }),
        );
      if (renderPage(url, res)) return;
      if (url.startsWith("/preview/") && !shared)
        return stream("public", url, res);
      if (
        shared &&
        /^\/(gallery|reels)\//i.test(url) &&
        !canPreview(
          url
            .split("/")
            .pop()
            .replace(/\.\w+$/, ""),
        )
      )
        return res.writeHead(404).end();
      if (/^\/(demos|effects)\//i.test(url) && !canServeAsset("studio", url))
        return res.writeHead(404).end();
      return stream("dist", url === "/" ? "index.html" : url, res);
    } catch {
      if (!res.headersSent) res.writeHead(400);
      res.end();
    }
  })
  .listen(4290, "127.0.0.1", () => console.log("Design Studio " + origin));
