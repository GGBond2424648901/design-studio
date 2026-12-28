import http from "node:http";
import { once } from "node:events";
import assert from "node:assert/strict";
import sharp from "sharp";
import { randomUUID } from "node:crypto";
Object.assign(process.env, {
  STUDIO_IDENTITY_DB: ":memory:",
  STUDIO_STATE_DB: ":memory:",
  STUDIO_ORIGIN: "http://127.0.0.1:4290",
});
const listen = http.Server.prototype.listen,
  ports = new Map(),
  promises = [];
http.Server.prototype.listen = function (port) {
  ports.set(port, this);
  promises.push(once(this, "listening"));
  return listen.call(this, 0, "127.0.0.1");
};
const origin = process.env.STUDIO_ORIGIN;
async function call(path, who = {}, body, expect = 200) {
  const text = body && JSON.stringify(body);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: "127.0.0.1",
        port: ports.get(4290).address().port,
        method: body ? "POST" : "GET",
        path,
        headers: {
          host: "127.0.0.1:4290",
          origin,
          cookie: who.cookie || "",
          "Content-Type": "application/json",
          "X-Studio-User": who.user?.id || "",
        },
      },
      (r) => {
        const chunks = [];
        r.on("data", (c) => chunks.push(c));
        r.on("end", () => {
          try {
            const buf = Buffer.concat(chunks);
            assert.equal(
              r.statusCode,
              expect,
              path +
                " got " +
                r.statusCode +
                " " +
                buf.toString("utf8", 0, 128),
            );
            if (r.headers["content-type"]?.includes("application/json"))
              return resolve({
                ...JSON.parse(buf),
                cookie: r.headers["set-cookie"]?.[0]?.split(";")[0],
              });
            resolve(buf);
          } catch (e) {
            reject(e);
          }
        });
      },
    );
    req.on("error", reject);
    req.end(text);
  });
}
try {
  await import("../server/index.mjs");
  await Promise.all(promises);
  assert.match(
    String(await call("/license.txt")),
    /Copyright \(c\) 2026 Design Studio/,
  );
  const { identity } = await import("../server/auth.mjs");
  const me = "/api/community/",
    auth = "/api/auth/",
    guest = {},
    password = randomUUID();
  const signup = (name) => call(auth + "register", guest, { name, password });
  const artist = await signup("artist123"),
    viewer = await signup("viewer123"),
    admin = await signup("mod123");
  identity.prepare("insert into admins values(?)").run(admin.user.id);
  await call(me + "profile", artist, {
    name: "Design <Test>",
    slug: "test-studio",
    bio: "Test",
    hue: 240,
  });
  await call(
    me + "profile",
    viewer,
    { name: "Tester", slug: "test-studio" },
    409,
  );
  await call(me + "follow", viewer, { slug: "test-studio", on: true });
  assert.equal((await call(me + "feed", artist)).self.followers, 1);
  await call(me + "queue", artist, null, 403);
  const image =
    "data:image/png;base64," +
    (
      await sharp({
        create: { width: 120, height: 90, channels: 3, background: "green" },
      })
        .png()
        .toBuffer()
    ).toString("base64");
  const post = {
    title: "Sample <Design>",
    description: "Demo description",
    category: "Design",
    author: "Guest author",
    site: "https://example.org",
    reference: "https://example.org/a",
    license: "MIT",
    licenseURL: "https://example.org/LICENSE",
    filename: "main.css",
    code: "body{color:red}",
    consent: true,
    grant: true,
    image,
  };
  await call(me + "submit", artist, { ...post, grant: false }, 400);
  await call(me + "submit", artist, { ...post, site: "javascript:1" }, 400);
  await call(me + "submit", artist, post);
  const record = (await call(me + "queue", admin)).posts[0],
    id = record.id,
    endpoint = "/v1/items/" + id;
  await call(me + "image/" + id, guest, null, 404);
  await call(endpoint, guest, null, 404);
  assert.equal((await call("/v1/search?creator=test-studio")).hits, 0);
  const review = { id, approve: true, ts: record.ts, reason: "reviewed" };
  await call(me + "review", viewer, review, 403);
  await call(me + "review", admin, review);
  await call(endpoint + "/file", viewer, null, 403);
  await call(me + "review", admin, { ...review, ts: 0 }, 409);
  await call(me + "review", admin, {
    ...review,
    ts: (await call(me + "queue", admin)).posts[0].ts,
    download: true,
  });
  assert.equal(
    (await call("/v1/search?creator=test-studio&license=MIT")).hits,
    1,
  );
  const html = String(await call("/works/" + id));
  assert(
    html.includes("og:title") &&
      html.includes("Sample &lt;Design&gt;") &&
      !html.includes("body{color:red}"),
  );
  assert(String(await call("/sitemap.xml")).includes(id));
  assert(String(await call("/u/test-studio")).includes("Design &lt;Test&gt;"));
  await call(endpoint + "/file", guest, null, 401);
  assert.equal((await call(endpoint + "/file", viewer)).text, post.code);
  assert.equal(
    (await call(endpoint + "/zip", viewer)).subarray(0, 2).toString(),
    "PK",
  );
  await call(me + "heart", viewer, { id, on: true });
  await call(me + "heart", viewer, { id, on: true });
  assert.equal((await call(me + "feed")).week[id], 1);
  await call(me + "report", guest, {
    id,
    contact: "example@example.org",
    description: "Check copyrights",
  });
  const flag = (await call(me + "queue", admin)).flags[0].id;
  await call(me + "hide", admin, { id, reason: "Case open" });
  assert.equal((await call(me + "feed")).week[id], undefined);
  await call(endpoint + "/download", viewer, null, 404);
  await call("/works/" + id, guest, null, 404);
  await call(me + "restore", admin, { id });
  await call(me + "resolve", admin, { id: flag, reason: "Checked" });
  await call(me + "withdraw", artist, { id });
  await call(endpoint, viewer, null, 404);
  assert.equal((await call(me + "feed")).counts[id], undefined);
  const { key } = await call(auth + "key", viewer, { password });
  const reset = { name: "viewer123", password: randomUUID(), recovery: key };
  const after = await call(auth + "recover", guest, reset);
  await call(auth + "recover", guest, reset, 403);
  assert.equal((await call(auth + "session", viewer)).user, null);
  await call(auth + "delete", after, {
    password: reset.password,
    confirm: "DELETE",
  });
  assert.equal((await call(auth + "session", after)).user, null);
  assert.equal((await call(me + "feed", artist)).self.followers, 0);
  await call(auth + "delete", artist, { password, confirm: "DELETE" });
  await call("/u/test-studio", guest, null, 404);
  console.log(
    "PASS 11.0: account, profile, follow, moderation, access, search, OG, sitemap, exports, ranking, removal, complaints, recovery and deletion",
  );
} finally {
  http.Server.prototype.listen = listen;
  for (const s of ports.values()) s.close();
}
