import { origin, shared } from "./auth.mjs";
import { get, catalogIds } from "./resources.mjs";
import { person } from "./community.mjs";
import fs from "node:fs";
import { canPreview } from "./public-data.mjs";
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const routes = {
  "/": "开源设计分享站",
  "/community": "设计社区",
  "/rank": "热门排行",
  "/workshop":"设计工坊",
  "/skills": "设计师工具",
  "/policy": "隐私与版权",
  "/library": "作品库",
  "/submit": "提交作品",
  "/admin": "审核中心",
  "/settings": "账户设置",
  "/report": "版权反馈",
  "/profile": "我的主页",
  "/lab": "动效实验室",
  "/boards": "灵感板",
  "/saved": "我的收藏",
};
export const permalink = (w) => "/works/" + encodeURIComponent(w.id);
export function renderPage(path, res) {
  const send = (body, type = "text/html;charset=utf-8", status = 200) => {
    res.writeHead(status, { "Content-Type": type });
    res.end(body);
    return true;
  };
  if (path === "/license.txt" || path === "/lab/lucide-LICENSE.txt") {
    const file =
      path === "/license.txt" ? "LICENSE" : "public/lab/lucide-LICENSE.txt";
    return send(fs.readFileSync(file, "utf8"), "text/plain; charset=utf-8");
  }
  if (path === "/robots.txt")
    return send(
      "User-agent: *\n" +
        (shared
          ? "Disallow: /api/\nDisallow: /v1/\nDisallow: /admin\nSitemap: " +
            origin +
            "/sitemap.xml"
          : "Disallow: /") +
        "\n",
      "text/plain",
    );
  if (path === "/sitemap.xml") {
    const links = [
      "/",
      "/community",
      "/rank",
      "/skills",
      "/workshop",
      "/library",
      ...catalogIds().map(permalink),
    ];
    return send(
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        links
          .map((l) => "<url><loc>" + esc(origin + l) + "</loc></url>")
          .join("") +
        "</urlset>",
      "application/xml",
    );
  }
  const m = path.match(/^\/(works|u)\/([-\w.]+)$/);
  if (!m && !Object.hasOwn(routes, path)) return false;
  let title = routes[path],
    note = "发现官网、产品界面与交互动效。按许可查找实现，分享自己的设计作品。",
    img = "/art/metal-still.jpg",
    w;
  if (m) {
    try {
      if (m[1] === "works") {
        w = get(m[2]);
        title = w.title;
        note = [w.author, w.category, w.license, w.note]
          .filter(Boolean)
          .join(" · ")
          .slice(0, 235);
        if (w.community) img = w.cover;
        else if (
          w.collection === "work" &&
          canPreview(w.id) &&
          !w.vault &&
          fs.existsSync("dist/gallery/" + w.id + ".webp")
        )
          img = "/gallery/" + w.id + ".webp";
      } else {
        const user = person(m[2]);
        if (!user) throw Error();
        title = user.name;
        note = user.bio || "Design Studio · 设计师主页";
      }
    } catch {
      return send(
        '<!doctype html><meta charset="utf-8"><title>404</title><h1>作品或主页暂不可用</h1><a href="/">返回 Design Studio</a>',
        undefined,
        404,
      );
    }
  }
  const name = title + " · Design Studio",
    url = origin + path;
  const meta =
    "<title>" +
    esc(name) +
    '</title><link rel="canonical" href="' +
    esc(url) +
    '"><meta name="description" content="' +
    esc(note) +
    '">' +
    ["title", "description", "url", "image", "type", "site_name"]
      .map(
        (k, i) =>
          '<meta property="og:' +
          k +
          '" content="' +
          esc(
            [
              name,
              note,
              url,
              origin + img,
              w ? "article" : "website",
              "Design Studio",
            ][i],
          ) +
          '">',
      )
      .join("") +
    '<meta name="twitter:card" content="summary_large_image">' +
    (!shared ||
    /^\/(settings|report|admin|submit|profile|boards|saved)$/.test(path)
      ? '<meta name="robots" content="noindex">'
      : "");
  const index = fs
    .readFileSync(
      fs.existsSync("dist/index.html") ? "dist/index.html" : "index.html",
      "utf8",
    )
    .replace(/<meta name="description"[^>]*>/, "")
    .replace(/<title>.*?<\/title>/, () => meta)
    .replace(
      '<div id="root"></div>',
      () =>
        '<div id="root"><noscript><h1>' +
        esc(title) +
        "</h1><p>" +
        esc(note) +
        "</p>" +
        (w
          ? '<a href="' +
            esc(w.credits.reference) +
            '">参考链接</a> <a href="' +
            esc(w.credits.site) +
            '">源站网址</a>'
          : "") +
        "</noscript></div>",
    );
  return send(index);
}
