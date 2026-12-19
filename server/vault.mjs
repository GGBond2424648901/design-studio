import fs from "node:fs";
import { canServeAsset } from "./public-data.mjs";
import { origin } from "./auth.mjs";
import http from "node:http";
import { stream } from "./preview.mjs";
const host = "127.0.0.1:4292";
export const archive = http
  .createServer((req, res) => {
    try {
      if (req.headers.host !== host || !["GET", "HEAD"].includes(req.method))
        return res.writeHead(403).end();
      const url = decodeURIComponent(
        new URL(req.url, "http://" + host).pathname,
      );
      if (!canServeAsset("vault",url)) return res.writeHead(404).end();
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob: data:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; worker-src 'self' blob:; base-uri 'none'; frame-ancestors " +
          origin +
          "; form-action 'none'; object-src 'none'",
      );
      if (url === "/vault/v4/gpu.js") {
        const file =
          (process.env.STUDIO_VAULT || "./library/public") +
          "/v4/gpu.js";
        const js = fs.readFileSync(file, "utf8");
        res.writeHead(200, {
          "Content-Type": "text/javascript",
          "Cache-Control": "no-store",
        });
        return res.end(
          js +
            '\n;{const orig= $("save").onclick; $("save").onclick=()=>parent.postMessage({type:"frame-export"},' +
            JSON.stringify(origin) +
            ');window.addEventListener("message",e=>{if(e.origin===' +
            JSON.stringify(origin) +
            '&&e.source===parent&&e.data?.type==="frame-access"&&e.data.ok)orig()})}',
        );
      }
      if (url === "/vault/v4/desk.json") return res.writeHead(404).end();
      if (url.startsWith("/vault/"))
        return stream(
          process.env.STUDIO_VAULT || "./library/public",
          url.slice(7),
          res,
        );
      res.writeHead(404).end();
    } catch {
      res.writeHead(400).end();
    }
  })
  .on("error", (e) => {
    if (e.code !== "EADDRINUSE") throw e;
  })
  .listen(4292, "127.0.0.1");
