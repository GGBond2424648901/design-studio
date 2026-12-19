// Simulate a reverse proxy locally. All users and data created in this test live in memory.
import assert from "node:assert/strict";
import http from "node:http";
import { once } from "node:events";
import fs from "node:fs";
Object.assign(process.env, {
  STUDIO_IDENTITY_DB: ":memory:",
  STUDIO_STATE_DB: ":memory:",
  STUDIO_ORIGIN: "https://studio.example.org",
  STUDIO_PREVIEW_ORIGIN: "https://preview.example.net",
  STUDIO_VAULT_ORIGIN: "https://media.example.net",
});
const servers = new Map(),
  pending = [],
  listen = http.Server.prototype.listen;
http.Server.prototype.listen = function (port) {
  servers.set(port, this);
  pending.push(once(this, "listening"));
  return listen.call(this, 0, "127.0.0.1");
};
const studio = process.env.STUDIO_ORIGIN;
async function req(path, cookie = "", body, service = 4290) {
  return new Promise((resolve, reject) => {
    const headers = {
      host: service === 4290 ? new URL(studio).host : "127.0.0.1:" + service,
      origin: studio,
      cookie,
      "content-type": "application/json",
    };
    const request = http.request(
      {
        host: "127.0.0.1",
        port: servers.get(service).address().port,
        path,
        headers,
        method: body ? "POST" : "GET",
      },
      (res) => {
        let text = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (text += c));
        res.on("end", () =>
          resolve({
            text,
            code: res.statusCode,
            cookie: res.headers["set-cookie"]?.[0],
          }),
        );
      },
    );
    request.on("error", reject);
    request.end(body ? JSON.stringify(body) : undefined);
  });
}
try {
  await import("../server/index.mjs");
  http.Server.prototype.listen = listen;
  await Promise.all(pending);
  const license = await req("/license.txt");
  assert.equal(license.code, 200);
  assert.equal(license.text, fs.readFileSync("LICENSE", "utf8"));
  assert.match((await req("/lab/lucide-LICENSE.txt")).text, /Lucide/);
  const res = await req("/api/auth/register", "", {
    name: "tester",
    password: "only-for-in-memory-testing",
  });
  assert.equal(res.code, 200);
  assert.match(res.cookie, /^__Host-studio_sid=.*HttpOnly.*Secure/);
  const cookie = res.cookie.split(";")[0];
  const allow = fs.existsSync("data/publish.json")
    ? JSON.parse(
        fs.readFileSync("data/publish.json", "utf8").replace(/^\uFEFF/, ""),
      )
    : {};
  const catalog = JSON.parse((await req("/api/catalog")).text);
  if (fs.existsSync("data/portable.json")) {
    assert.equal(catalog.length, 5);
    assert(
      catalog.every((w) => w.previewReady && w.credits.site === studio + "/"),
    );
    for (const w of catalog) {
      const result = await req("/v1/items/" + w.id);
      assert.equal(result.code, 200);
      assert.equal(JSON.parse(result.text).canExport, true);
      assert(!result.text.includes("127.0.0.1"));
      const base = "/v1/items/" + w.id;
      for (const op of ["ai", "zip", "md"]) {
        assert.equal((await req(base + "/" + op)).code, 401);
        assert.equal((await req(base + "/" + op, cookie)).code, 200);
      }
      const md = await req(base + "/md", cookie);
      assert(!md.text.includes("127.0.0.1:429"));
      assert(md.text.includes(studio));
    }
    assert((await req("/sitemap.xml")).text.includes(studio + "/works/helix"));
    assert.equal((await req("/api/skill.zip")).code, 401);
    assert.equal((await req("/api/skill.zip", cookie)).code, 200);
    assert.equal((await req("/api/motion.zip")).code, 401);
    assert.equal((await req("/api/motion.zip", cookie)).code, 200);
    assert.equal((await req("/workshop")).code, 200);
    console.log(
      "PASS shared starter: all five demo exports, secure cookies, public URLs, workshop and both Skill ZIPs",
    );
  } else {
    const item = catalog.find(
      (x) => !allow[x.id]?.preview && !allow[x.id]?.download,
    );
    assert(item && !item.previewReady && !item.src);
    assert.equal((await req("/gallery/" + item.id + ".webp")).code, 404);
    const base = "/v1/items/" + item.id;
    assert.equal(JSON.parse((await req(base, cookie)).text).canExport, false);
    for (const op of ["file", "download", "ai", "zip", "md"]) {
      assert.equal((await req(base + "/" + op)).code, 401);
      assert.equal((await req(base + "/" + op, cookie)).code, 403);
    }
  }
  const rows = JSON.parse((await req("/v1/references")).text);
  assert(
    rows
      .filter((x) => !allow[x.id]?.preview)
      .every((x) => !x.media && !x.mobile && !x.embed),
  );
  assert.equal((await req("/vault/v4/desk.json", "", null, 4292)).code, 404);
  assert.equal(
    (await req("/work/not-approved/index.html", "", null, 4291)).code,
    404,
  );

  console.log("PASS: shared profile, secure cookies and preview restrictions");
} finally {
  http.Server.prototype.listen = listen;
  for (const srv of servers.values()) srv.close();
}
