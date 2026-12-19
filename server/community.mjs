import { identity as db, origin, shared, account, isAdmin } from "./auth.mjs";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import {
  get,
  summary,
  registerCommunity,
  invalidateCommunity,
} from "./resources.mjs";
import { publicData } from "./public-data.mjs";
import fs from "node:fs";
const q = (s) => db.prepare(s);
db.exec(
  "CREATE TABLE IF NOT EXISTS people(id TEXT PRIMARY KEY, slug TEXT UNIQUE COLLATE NOCASE, name TEXT, bio TEXT, site TEXT, hue INTEGER);" +
    "CREATE TABLE IF NOT EXISTS follows(actor TEXT,target TEXT,PRIMARY KEY(actor,target));" +
    "CREATE TABLE IF NOT EXISTS hearts(actor TEXT,target TEXT,ts INTEGER,PRIMARY KEY(actor,target));CREATE INDEX IF NOT EXISTS hearts_target ON hearts(target);" +
    "CREATE TABLE IF NOT EXISTS posts(id TEXT PRIMARY KEY,owner TEXT,doc TEXT,cover BLOB,code TEXT,status TEXT,reason TEXT,ts INTEGER,export INTEGER DEFAULT 0);" +
    "CREATE TABLE IF NOT EXISTS flags(id TEXT PRIMARY KEY,owner TEXT,work TEXT,description TEXT,contact TEXT,status TEXT,ts INTEGER);" +
    "CREATE TABLE IF NOT EXISTS decisions(work TEXT PRIMARY KEY,hidden INTEGER,reviewer TEXT,reason TEXT,ts INTEGER);" +
    "CREATE TABLE IF NOT EXISTS revisions(work TEXT,reviewer TEXT,action TEXT,reason TEXT,ts INTEGER);",
);
let stateDB;
export function attachState(d) {
  stateDB = d;
}
const validUser = (id) => q("select * from people where id=?").get(id);
const exec = (sql, ...args) => q(sql).run(...args);
let denied;
const dataVersion = q("PRAGMA data_version");
let lastVersion;
function blocked(id) {
  const v = dataVersion.get().data_version;
  if (v !== lastVersion) {
    lastVersion = v;
    denied = null;
  }
  return (denied ??= withheld()).has(id);
}
export const withheld = () =>
  new Set(
    q("select work from decisions where hidden=1")
      .all()
      .map((x) => x.work),
  );
const statusRows = (s = "", ...args) =>
  q(
    "select id,owner,doc,status,reason,ts,export,length(code)>0 hasCode from posts " +
      s,
  )
    .all(...args)
    .map(({ doc, ...x }) => ({ ...JSON.parse(doc), ...x }));
const rowFor = (x) => {
  const doc = JSON.parse(x.doc),
    person = validUser(x.owner);
  const credits = {
    reference: doc.reference,
    site: doc.site,
    by: doc.author,
    label: "原作者",
    kind: "site",
  };
  const rights = {
    ...doc,
    proof: doc.reference,
    scope: x.export ? "code" : "reference",
    notes:
      "投稿人申报 · " +
      (x.export ? "已审核文件分发" : "仅公开预览，未开放源码"),
  };
  delete rights.description;
  return {
    id: x.id,
    collection: "work",
    title: doc.title,
    kind: "社区投稿",
    category: doc.category,
    author: doc.author,
    rights,
    credits,
    url: doc.reference,
    tags: doc.tags,
    note: doc.description,
    license: doc.license,
    provider: person?.name,
    creator: person?.slug,
    community: true,
    approvedCode: !!x.export,
    previewReady: true,
    cover: "/api/community/image/" + x.id,
    sourceName: doc.filename,
  };
};
export const posts = () =>
  q(
    "select id,owner,doc,export from posts where status='approved' order by ts desc",
  )
    .all()
    .map(rowFor);
registerCommunity({
  posts,
  blocked,
  one(id) {
    const x = q(
      "select id,owner,doc,export from posts where id=? AND status='approved'",
    ).get(id);
    if (x) return rowFor(x);
  },
  code: (id) =>
    q(
      "select code from posts where id=? and status='approved' and export=1",
    ).get(id)?.code,
});
export function erase(id) {
  db.exec("BEGIN IMMEDIATE");
  try {
    for (const x of q("select id from posts where owner=?").all(id)) {
      exec("delete from hearts where target=?", x.id);
      invalidateCommunity(x.id);
    }
    for (const sql of [
      "delete from posts where owner=?",
      "delete from flags where owner=?",
      "delete from hearts where actor=?",
      "delete from follows where target=?1 or actor=?1",
      "delete from people where id=?",
      "delete from recovery where id=?",
      "delete from sessions where identity=?",
      "delete from identities where id=?",
    ]) {
      if (sql.includes("?1"))
        exec("delete from follows where actor=? or target=?", id, id);
      else exec(sql, id);
    }
    stateDB.prepare("DELETE FROM state WHERE id=?").run(id);
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
const fail = (message, status = 400) => {
  throw Object.assign(Error(message), { status });
};
function str(v, n, min = 0) {
  if (
    typeof v !== "string" ||
    v.trim().length < min ||
    v.length > n ||
    /[\x00-\x08\x0b-\x1f]/.test(v)
  )
    fail("请检查必填项与文本长度");
  return v.trim();
}
function url(v, optional = false) {
  if (!v && optional) return "";
  let u;
  try {
    u = new URL(str(v, 1200, 8));
  } catch {}
  if (
    !u ||
    u.protocol !== "https:" ||
    !u.hostname.includes(".") ||
    u.username ||
    u.password ||
    u.port ||
    /^(?:\d+\.){3}\d+$|\.local$/.test(u.hostname)
  )
    fail("请使用公开的 HTTPS 链接");
  return u.href;
}
const one = (table, id) => q("select * from " + table + " where id=?").get(id);
const check = (id) => {
  if (!id || !/^[-\w.]{1,180}$/.test(id)) fail("无效的编号");
  return get(id);
};
const profile = (p) => ({
  slug: p.slug,
  bio: p.bio,
  name: p.name,
  site: p.site,
  hue: p.hue,
  followers: q("select count(*) n from follows where target=?").get(p.id).n,
  following: q("select count(*) n from follows where actor=?").get(p.id).n,
  works: q(
    "select count(*) n from posts where owner=? and status='approved' and id not in (select work from decisions where hidden=1)",
  ).get(p.id).n,
});
export const person = (slug) => {
  const p = q("select * from people where slug=?").get(slug);
  return p ? profile(p) : null;
};
function feed(id) {
  const self = id && validUser(id);
  const hidden = withheld(),
    visible = (x) =>
      !hidden.has(x.target) &&
      (!x.target.startsWith("post-") ||
        !!q("select 1 from posts where id=? and status='approved'").get(
          x.target,
        ));
  return {
    admin: isAdmin(id),
    self: self ? profile(self) : null,
    people: q("select * from people order by rowid desc").all().map(profile),
    following: id
      ? q(
          "select p.slug from follows f join people p on p.id=f.target where f.actor=?",
        )
          .all(id)
          .map((x) => x.slug)
      : [],
    hearts: id
      ? q("select target from hearts where actor=? order by ts desc")
          .all(id)
          .map((x) => x.target)
      : [],
    counts: Object.fromEntries(
      q("select target,count(*) n from hearts group by target")
        .all()
        .filter(visible)
        .map((x) => [x.target, x.n]),
    ),
    week: Object.fromEntries(
      q("select target,count(*) n from hearts where ts>? group by target")
        .all(Date.now() - 604800000)
        .filter(visible)
        .map((x) => [x.target, x.n]),
    ),
    mine: id ? statusRows("where owner=? order by ts desc", id) : [],
  };
}
const rate = new Map();
function limit(key, n) {
  let a = rate.get(key);
  if (!a || a.until < Date.now())
    rate.set(key, (a = { until: Date.now() + 600000, n: 0 }));
  if (++a.n > n) fail("操作频繁，请稍后再试", 429);
  if (rate.size > 2000)
    for (const [k, v] of rate) if (v.until < Date.now()) rate.delete(k);
}
export async function community(req, res, u) {
  const send = (obj, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json;charset=utf-8" });
    res.end(JSON.stringify(obj));
  };
  try {
    const [, , , op, id] = u.pathname.split("/");
    const me = account(req),
      uid = me?.id,
      admin = isAdmin(uid);
    if (req.method === "GET" || req.method === "HEAD") {
      if (op === "feed") return send(feed(uid));
      if (op === "image") {
        const row = q("select owner,status,cover from posts where id=?").get(
          id,
        );
        if (
          !row ||
          ((row.status !== "approved" || blocked(id)) &&
            !admin &&
            uid !== row.owner)
        )
          fail("图片不存在", 404);
        res.writeHead(200, {
          "Content-Type": "image/webp",
          "Content-Security-Policy": "default-src 'none'; sandbox",
        });
        return res.end(row.cover);
      }
      if (op === "queue" && admin)
        return send({
          posts: statusRows("order by ts desc"),
          flags: q("select * from flags order by ts desc").all(),
          hidden: [...withheld()],
          log: q(
            "select work,action,reason,ts from revisions order by rowid desc limit 60",
          ).all(),
        });
      if (op === "review" && admin) {
        const row = one("posts", id);
        if (!row) fail("投稿不存在", 404);
        return send({ code: row.code });
      }
      if (op === "lookup" && admin) {
        const item = summary(check(id));
        return send({ ...publicData(item), hidden: blocked(id) });
      }
      if (op === "export" && uid)
        return send({
          ...feed(uid),
          mine: statusRows("where owner=?", uid).map((x) => ({
            ...x,
            code: q("select code from posts where id=?").get(x.id).code,
          })),
          people: undefined,
          counts: undefined,
          week: undefined,
        });
      fail("无权访问", 403);
    }
    if (
      req.method !== "POST" ||
      req.headers.origin !== origin ||
      req.headers["content-type"]?.split(";")[0] !== "application/json"
    )
      fail("无效来源", 403);
    if (!uid && op !== "report") fail("请先登录", 401);
    if (uid && req.headers["x-studio-user"] !== uid)
      fail("账户已切换，请刷新", 403);
    limit(
      (shared
        ? req.headers["x-real-ip"] || req.socket.remoteAddress
        : req.socket.remoteAddress) +
        ":" +
        op,
      op === "report" ? 6 : op === "submit" ? 15 : 180,
    );
    let raw = "";
    req.setEncoding("utf8");
    for await (const p of req) {
      raw += p;
      if (raw.length > (op === "submit" ? 4800000 : 6400))
        fail("文件过大", 413);
    }
    const b = JSON.parse(raw),
      now = Date.now(),
      target = b.id;
    if (uid && account(req)?.id !== uid) fail("登录失效", 401);
    if (op === "profile") {
      const slug = str(b.slug, 32, 3).toLowerCase();
      if (
        !/^[a-z0-9][a-z0-9_-]+$/.test(slug) ||
        /^(admin|official|support|design-studio|system|root)$/.test(slug)
      )
        fail("请使用 3–32 位英文、数字、短横线或下划线");
      const existing = validUser(uid);
      if (existing && existing.slug !== slug) fail("主页地址不可修改");
      if (!existing && person(slug)) fail("此地址已被使用", 409);
      exec(
        "insert or replace into people values(?,?,?,?,?,?)",
        uid,
        slug,
        str(b.name, 48, 1),
        str(b.bio || "", 240),
        url(b.site, true),
        Math.max(0, Math.min(359, Number(b.hue) || 0)),
      );
    } else if (op === "follow") {
      const other = q("select id from people where slug=?").get(
        str(b.slug, 32, 3),
      );
      if (!other || other.id === uid) fail("无法关注此主页");
      exec(
        b.on === true
          ? "insert or ignore into follows values(?,?)"
          : "delete from follows where actor=? and target=?",
        uid,
        other.id,
      );
    } else if (op === "heart") {
      check(target);
      if (b.on === true)
        exec("insert or ignore into hearts values(?,?,?)", uid, target, now);
      else exec("delete from hearts where actor=? and target=?", uid, target);
    } else if (op === "report") {
      check(target);
      exec(
        "insert into flags values(?,?,?,?,?,'open',?)",
        randomUUID(),
        uid || "",
        target,
        str(b.description, 2000, 8),
        str(b.contact, 190, 3),
        now,
      );
    } else if (op === "submit") {
      if (!validUser(uid)) fail("请先创建公开主页");
      const doc = {
        title: str(b.title, 90, 2),
        category: str(b.category, 36, 1),
        tags: str(b.tags || "", 95),
        description: str(b.description, 900, 8),
        reference: url(b.reference),
        site: url(b.site),
        author: str(b.author, 120, 1),
        license: str(b.license, 120, 2),
        licenseURL: url(b.licenseURL, true),
        filename: str(b.filename || "example.txt", 60, 1),
      };
      const code = b.code || "";
      if (
        typeof code !== "string" ||
        code.length > 160000 ||
        ![true, "on"].includes(b.consent) ||
        !/^[-\w]+\.(?:html|css|js|jsx|ts|tsx|vue|glsl|txt|md)$/i.test(
          doc.filename,
        )
      )
        fail("请确认展示许可和源码文件名");
      if (
        code &&
        (!doc.licenseURL ||
          ![true, "on"].includes(b.grant) ||
          /未核实|待核实|unknown|仅参考/i.test(doc.license))
      )
        fail("提交源码需要许可依据及分发授权");
      const img = Buffer.from(String(b.image).split(",")[1] || "", "base64");
      if (!img.length || img.length > 3145728)
        fail("请上传 3 MB 以内的作品封面");
      const src = sharp(img, { limitInputPixels: 18000000, animated: true });
      const meta = await src.metadata().catch(() => null);
      if (
        !meta ||
        !["png", "jpeg", "webp", "gif"].includes(meta.format) ||
        meta.width * meta.height > 18000000
      )
        fail("请选择尺寸合适的 PNG、JPEG、WebP 或 GIF");
      const cover = await src
        .resize({ width: 1440, withoutEnlargement: true })
        .webp({ quality: 84 })
        .toBuffer();
      if (account(req)?.id !== uid || !validUser(uid)) fail("请重新登录", 401);
      exec(
        "insert into posts(id,owner,doc,cover,code,status,reason,ts) values(?,?,?,?,?,'pending','',?)",
        "post-" + randomUUID(),
        uid,
        JSON.stringify(doc),
        cover,
        code,
        now,
      );
    } else if (op === "withdraw") {
      if (
        !exec(
          "update posts set status='withdrawn',export=0,reason='',ts=? where id=? and owner=? and status in ('approved','pending')",
          now,
          target,
          uid,
        ).changes
      )
        fail("无法撤回");
      invalidateCommunity(target);
    } else if (admin && ["review", "resolve", "hide", "restore"].includes(op)) {
      const reason = str(b.reason || "", 500, op === "restore" ? 0 : 2);
      if (op === "review") {
        const row = one("posts", target);
        if (
          !row ||
          !["pending", "approved", "rejected"].includes(row.status) ||
          b.ts !== row.ts
        )
          fail("状态已变更，请刷新", 409);
        const release = b.approve === true;
        if (release && row.owner === uid)
          fail("请由另一位管理员审核自己的投稿", 403);
        if (
          release &&
          b.download === true &&
          (!row.code || !JSON.parse(row.doc).licenseURL)
        )
          fail("缺少许可或源码");
        exec(
          "update posts set status=?,export=?,reason=?,ts=? where id=?",
          release ? "approved" : "rejected",
          release && b.download === true ? 1 : 0,
          reason,
          now,
          target,
        );
        invalidateCommunity(target);
      } else if (op === "resolve") {
        if (
          !exec(
            "update flags set status='closed' where id=? and status='open'",
            target,
          ).changes
        )
          fail("已处理或不存在");
      } else {
        if (op === "hide") check(target);
        else if (!blocked(target)) fail("未下架");
        exec(
          "insert or replace into decisions values(?,?,?,?,?)",
          target,
          op === "hide" ? 1 : 0,
          uid,
          reason,
          now,
        );
      }
      denied = null;
      exec(
        "insert into revisions values(?,?,?,?,?)",
        target,
        uid,
        op === "review"
          ? b.approve
            ? b.download
              ? "publish+source"
              : "publish"
            : "reject"
          : op,
        reason,
        now,
      );
    } else fail("无权操作", 403);
    return send({ ok: true });
  } catch (e) {
    if (!res.headersSent)
      send(
        { error: e.status ? e.message : "请求有误，请检查填写内容" },
        e.status || 400,
      );
  }
}
