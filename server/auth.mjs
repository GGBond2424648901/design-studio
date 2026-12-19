import { DatabaseSync } from "node:sqlite";
import {
  randomBytes,
  createHash,
  scrypt,
  timingSafeEqual,
  randomUUID,
} from "node:crypto";
import { promisify } from "node:util";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
const local = fileURLToPath(new URL("../.env", import.meta.url));
if (existsSync(local)) process.loadEnvFile(local);
export const origin = new URL(
  process.env.STUDIO_ORIGIN || "http://127.0.0.1:4290",
).origin;
export const shared = origin !== "http://127.0.0.1:4290";
if (shared && !origin.startsWith("https://"))
  throw Error("STUDIO_ORIGIN needs HTTPS");
export const identity = new DatabaseSync(
  process.env.STUDIO_IDENTITY_DB ||
    fileURLToPath(new URL("../data/accounts.sqlite", import.meta.url)),
);
const db = identity;
db.exec(
  "PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS identities(id TEXT PRIMARY KEY,provider TEXT,subject TEXT,name TEXT,salt TEXT,digest TEXT,UNIQUE(provider,subject)); CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,identity TEXT,expires INTEGER); CREATE TABLE IF NOT EXISTS flows(state TEXT PRIMARY KEY,binding TEXT,provider TEXT,verifier TEXT,expires INTEGER);",
);
db.exec(
  "CREATE TABLE IF NOT EXISTS recovery(id TEXT PRIMARY KEY, digest TEXT NOT NULL); CREATE TABLE IF NOT EXISTS admins(id TEXT PRIMARY KEY)",
);
export const isAdmin = (id) =>
  !!id && !!db.prepare("SELECT 1 FROM admins WHERE id=?").get(id);
const derive = promisify(scrypt);
const token = () => randomBytes(32).toString("base64url");
const hash = (s) => createHash("sha256").update(s).digest("base64url");
const cookies = (req) =>
  Object.fromEntries(
    (req.headers.cookie || "").split(/;\s*/).map((x) => x.split("=")),
  );
const prefix = shared ? "__Host-" : "";
const cookie = (name, value, age) =>
  prefix +
  name +
  "=" +
  value +
  "; HttpOnly; SameSite=Lax; Path=/; Max-Age=" +
  age +
  (shared ? "; Secure" : "");
const session = (req) => hash(cookies(req)[prefix + "studio_sid"] || "");
export function account(req) {
  return (
    db
      .prepare(
        "SELECT i.id,i.provider,i.name FROM sessions s JOIN identities i ON s.identity=i.id WHERE s.hash=? AND s.expires>?",
      )
      .get(session(req), Date.now()) || null
  );
}
function login(req, res, id) {
  const sid = token(),
    ttl = 7 * 86400;
  db.prepare("DELETE FROM sessions WHERE expires<=? OR hash=?").run(
    Date.now(),
    session(req),
  );
  db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(
    hash(sid),
    id,
    Date.now() + ttl * 1000,
  );
  res.setHeader("Set-Cookie", [
    cookie("studio_sid", sid, ttl),
    cookie("studio_flow", "", 0),
  ]);
  return db
    .prepare("SELECT id,name,provider FROM identities WHERE id=?")
    .get(id);
}
const oauth = {
  google: {
    auth: "https://accounts.google.com/o/oauth2/v2/auth",
    token: "https://oauth2.googleapis.com/token",
    profile: "https://openidconnect.googleapis.com/v1/userinfo",
    scope: "openid profile",
  },
  github: {
    auth: "https://github.com/login/oauth/authorize",
    token: "https://github.com/login/oauth/access_token",
    profile: "https://api.github.com/user",
    scope: "read:user",
  },
};
const config = (k) => ({
  client_id: process.env[k.toUpperCase() + "_CLIENT_ID"],
  client_secret: process.env[k.toUpperCase() + "_CLIENT_SECRET"],
});
function configured(k) {
  return (
    Object.hasOwn(oauth, k) &&
    !!(config(k).client_id && config(k).client_secret)
  );
}
const limits = new Map();
function over(key, max) {
  const now = Date.now();
  for (const [k, v] of limits) if (v.until < now) limits.delete(k);
  const bucket = limits.get(key) || { n: 0, until: now + 600000 };
  limits.set(key, bucket);
  return ++bucket.n > max;
}
const reply = (res, status, data) => {
  res.writeHead(status, {
    "Content-Type": "application/json;charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
};
function redirect(res, location) {
  res.writeHead(303, { Location: location, "Referrer-Policy": "no-referrer" });
  res.end();
}
async function json(url, init) {
  const r = await fetch(url, {
    ...init,
    redirect: "error",
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok) throw Error("provider request failed");
  return r.json();
}
export async function auth(req, res, url) {
  const [op, k, extra] = url.pathname.slice("/api/auth/".length).split("/");
  const fail = (status, error) => reply(res, status, { error });
  const done = (user) =>
    reply(res, 200, {
      user,
      providers: Object.fromEntries(
        Object.keys(oauth).map((n) => [n, configured(n)]),
      ),
    });
  const ip = shared
    ? req.headers["x-real-ip"] || req.socket.remoteAddress
    : req.socket.remoteAddress;
  if (req.method === "GET" && op === "session") return done(account(req));
  if (
    req.method === "GET" &&
    (op === "start" || op === "callback") &&
    configured(k) &&
    !extra
  ) {
    const provider = oauth[k],
      cfg = config(k),
      redirect_uri = origin + "/api/auth/callback/" + k;
    if (op === "start") {
      if (over(ip + "/oauth", 60)) return fail(429, "操作频繁，请稍后重试");
      const binding = token(),
        state = token(),
        verifier = token();
      db.prepare("DELETE FROM flows WHERE expires<=?").run(Date.now());
      db.prepare("INSERT INTO flows VALUES(?,?,?,?,?)").run(
        hash(state),
        hash(binding),
        k,
        verifier,
        Date.now() + 600000,
      );
      res.setHeader("Set-Cookie", cookie("studio_flow", binding, 600));
      return redirect(
        res,
        provider.auth +
          "?" +
          new URLSearchParams({
            client_id: cfg.client_id,
            redirect_uri,
            response_type: "code",
            scope: provider.scope,
            state,
            code_challenge: hash(verifier),
            code_challenge_method: "S256",
          }),
      );
    }
    try {
      const state = url.searchParams.get("state"),
        code = url.searchParams.get("code");
      const flow = db
        .prepare(
          "DELETE FROM flows WHERE state=? AND binding=? AND provider=? AND expires>? RETURNING verifier",
        )
        .get(
          hash(state || ""),
          hash(cookies(req)[prefix + "studio_flow"] || ""),
          k,
          Date.now(),
        );
      if (!flow || !code || url.searchParams.has("error")) throw Error();
      const grant = await json(provider.token, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams({
          ...cfg,
          code,
          redirect_uri,
          grant_type: "authorization_code",
          code_verifier: flow.verifier,
        }),
      });
      if (!grant.access_token || grant.error) throw Error();
      const p = await json(provider.profile, {
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + grant.access_token,
          "User-Agent": "Design-Studio",
        },
      });
      const sub = k === "google" ? p.sub : p.id;
      if (!sub) throw Error();
      const name = String(p.name || p.login || k).slice(0, 60);
      db.prepare(
        "INSERT INTO identities(id,provider,subject,name) VALUES(?,?,?,?) ON CONFLICT(provider,subject) DO UPDATE SET name=excluded.name",
      ).run(randomUUID(), k, String(sub), name);
      login(
        req,
        res,
        db
          .prepare("SELECT id FROM identities WHERE provider=? AND subject=?")
          .get(k, String(sub)).id,
      );
      return redirect(res, "/auth-result?success=1");
    } catch {
      return redirect(res, "/auth-result?success=0");
    }
  }
  if (
    req.method !== "POST" ||
    !["login", "register", "logout", "recover", "key", "delete"].includes(op)
  )
    return fail(404, "登录方式未配置");
  if (
    req.headers.origin !== origin ||
    req.headers["content-type"]?.split(";")[0] !== "application/json"
  )
    return fail(403, "来源不匹配");
  if (op === "logout") {
    db.prepare("DELETE FROM sessions WHERE hash=?").run(session(req));
    res.setHeader("Set-Cookie", cookie("studio_sid", "", 0));
    return done(null);
  }
  if (over(ip + "/auth", 45)) return fail(429, "尝试次数较多，十分钟后再试");
  let body = "";
  req.setEncoding("utf8");
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 3000) return fail(413, "内容过长");
  }
  const { name, password, recovery, confirm } = JSON.parse(body);
  if (op === "key" || op === "delete") {
    const me = account(req);
    if (!me || req.headers["x-studio-user"] !== me.id)
      return fail(403, "请重新登录");
    if (me.provider === "local") {
      const row = db.prepare("SELECT * FROM identities WHERE id=?").get(me.id);
      if (
        typeof password !== "string" ||
        !timingSafeEqual(
          await derive(password, row.salt, 64, {
            N: 32768,
            r: 8,
            p: 3,
            maxmem: 67108864,
          }),
          Buffer.from(row.digest, "hex"),
        )
      )
        return fail(403, "请确认原密码");
      if (!account(req)) return fail(403, "请重新登录");
    }
    if (op === "key") {
      if (me.provider !== "local") return fail(400, "请在第三方平台找回账号");
      const value = token();
      db.prepare("INSERT OR REPLACE INTO recovery VALUES(?,?)").run(
        me.id,
        hash(value),
      );
      return reply(res, 200, { key: value });
    }
    if (confirm !== "DELETE") return fail(400, "请输入 DELETE");
    if (isAdmin(me.id)) return fail(409, "请先通过服务器移交管理权限");
    const { erase } = await import("./community.mjs");
    erase(me.id);
    res.setHeader("Set-Cookie", cookie("studio_sid", "", 0));
    return done(null);
  }
  if (
    typeof name !== "string" ||
    !/^[\p{L}\p{N}_-]{3,32}$/u.test(name) ||
    typeof password !== "string" ||
    password.length < 12 ||
    password.length > 128
  )
    return fail(
      400,
      "用户名为 3–32 个字母、汉字、数字、下划线或短横线，密码为 12–128 个字符",
    );
  const key = name.normalize("NFKC").toLowerCase();
  if (over(ip + "/" + key, 12)) return fail(429, "请稍后重试");
  const old = db
    .prepare("SELECT * FROM identities WHERE provider='local' AND subject=?")
    .get(key);
  const salt = op === "recover" ? token() : old?.salt || token(),
    digest = await derive(password, salt, 64, {
      N: 32768,
      r: 8,
      p: 3,
      maxmem: 64 * 1024 * 1024,
    });
  if (op === "recover") {
    if (
      !old ||
      typeof recovery !== "string" ||
      !db
        .prepare("DELETE FROM recovery WHERE id=? AND digest=?")
        .run(old.id, hash(recovery.trim())).changes
    )
      return fail(403, "用户名或恢复码不正确");
    db.prepare("UPDATE identities SET salt=?,digest=? WHERE id=?").run(
      salt,
      digest.toString("hex"),
      old.id,
    );
    db.prepare("DELETE FROM sessions WHERE identity=?").run(old.id);
    return done(login(req, res, old.id));
  }
  if (op === "register") {
    const id = randomUUID();
    const result = db
      .prepare("INSERT OR IGNORE INTO identities VALUES(?,?,?,?,?,?)")
      .run(id, "local", key, name, salt, digest.toString("hex"));
    if (!result.changes)
      return fail(409, "此用户名已注册，请登录或换一个用户名");
    return done(login(req, res, id));
  }
  if (!old || !timingSafeEqual(digest, Buffer.from(old.digest, "hex")))
    return fail(401, "用户名或密码不正确");
  return done(login(req, res, old.id));
}
