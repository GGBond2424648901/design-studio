import {BookOpen} from "lucide-react";
import {openCode} from "./Workbench";

import { tx, useEnglish } from "./locale";
import React, { useEffect, useState, useRef } from "react";
import { useAccount } from "./Account";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  UserPlus,
  Heart,
  CircleUserRound,
  PenLine,
  UsersRound,
  Globe,
  CloudUpload,
  Search,
  Download,
  Copy,
  ShieldCheck,
  Shield,
  Flame,
  Box,
  Settings2,
  Plus,
  ExternalLink,
  Bookmark,
  ChevronRight,
  FileCode2,
  Flag,
  LockKeyhole,
  X,
  Link2,
} from "lucide-react";
import { Card } from "./Preview";
import { licenseGroups } from "./license.mjs";

export async function api6(op, body, user) {
  const res = await fetch(
    "/api/community/" + op,
    body
      ? {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Studio-User": user?.id || "",
          },
          body: JSON.stringify(body),
        }
      : { cache: "no-store" },
  );
  const data = await res.json();
  if (!res.ok) throw Error(data.error || "请求失败，请重试");
  return data;
}
const empty = {
  counts: {},
  hearts: [],
  following: [],
  people: [],
  week: {},
  mine: [],
};
export function useSocial(user, requireLogin, toast) {
  const [data, set] = useState(empty),
    pending = useRef(0);
  async function refresh() {
    const n = ++pending.current;
    try {
      const d = await api6("feed");
      if (n === pending.current) set({ ...d, ready: true });
    } catch (e) {
      if (n === pending.current)
        set({ ...empty, ready: true, loadError: true });
      toast(e.message);
    }
  }
  useEffect(() => {
    set(empty);
    refresh();
    return () => {
      pending.current++;
    };
  }, [user?.id]);
  async function act(op, b) {
    try {
      let me = user;
      if (!me) {
        if (!(await requireLogin("登录后参与社区"))) return false;
        me = (await (await fetch("/api/auth/session")).json()).user;
      }
      await api6(op, b, me);
      await refresh();
      return true;
    } catch (e) {
      toast(e.message);
      return false;
    }
  }
  return { ...data, act, refresh, user, toast, requireLogin };
}
export function Vote({ ctx, w }) {
  const s = ctx.social;
  if (!s) return null;
  const on = s.hearts.includes(w.id);
  return (
    <button
      className={"sixvote " + (on ? "hearted" : "")}
      title={tx(on ? "取消点赞" : "点赞")}
      aria-label={tx(on ? "取消点赞" : "点赞")}
      aria-pressed={on}
      onClick={() => s.act("heart", { id: w.id, on: !on })}
    >
      <Heart size={16} fill={on ? "currentColor" : "none"} />
      <span>{s.counts[w.id] || 0}</span>
    </button>
  );
}
export function LicensePicker({ value, set }) {
  return (
    <label className="licensePick">
      <ShieldCheck size={16} />
      <select
        value={value}
        aria-label={tx("筛选许可")}
        onChange={(e) => set(e.target.value)}
      >
        <option value="">{tx("全部许可")}</option>
        {Object.entries(licenseGroups).map(([k, v]) => (
          <option key={k} value={k}>
            {tx(v)}
          </option>
        ))}
      </select>
    </label>
  );
}
function Avatar({ p }) {
  return (
    <div className="dsAvatar" style={{ "--h": p?.hue || 256 }}>
      {Array.from(p?.name || "D")[0]}
    </div>
  );
}
function Follow({ p, s }) {
  const on = s.following.includes(p.slug);
  return s.self?.slug === p.slug ? (
    <a className="soft" href="/settings">
      <PenLine size={15} />
      {tx("编辑主页")}
    </a>
  ) : (
    <button
      className="soft"
      aria-pressed={on}
      onClick={() => s.act("follow", { slug: p.slug, on: !on })}
    >
      {on ? <Check size={16} /> : <UserPlus size={16} />}
      {tx(on ? "已关注" : "关注")}
    </button>
  );
}
const statuses = {
  pending: "待审核",
  approved: "已通过",
  rejected: "需修改",
  withdrawn: "已撤回",
};
function Profile({ p, ctx, items }) {
  const s = ctx.social;
  if (!p) return <Empty text="设计师主页尚未公开" />;
  const works = items.filter((x) => x.creator === p.slug);
  return (
    <>
      <div className="creatorHero">
        <Avatar p={p} />
        <div>
          <h1>{p.name}</h1>
          <b>
            @{p.slug}　·　{works.length} 件作品　 {p.followers} 位关注者　{" "}
            {p.following} {tx("关注")}
          </b>
          <p>{p.bio}</p>
          {p.site && (
            <a
              className="byline"
              href={p.site}
              target="_blank"
              rel="noreferrer"
            >
              <Globe size={14} />
              {new URL(p.site).host} ↗
            </a>
          )}
        </div>
        <div className="pair">
          <Follow {...{ p, s }} />
          <button
            className="soft"
            onClick={() => ctx.copy(location.origin + "/u/" + p.slug)}
          >
            <Link2 size={15} />
            {tx("分享主页")}
          </button>
        </div>
      </div>
      <h2>{tx("公开作品")}</h2>
      <Cards rows={works} ctx={ctx} />
    </>
  );
}
function Empty({ text, children }) {
  return (
    <div className="sixEmpty">
      <Box size={28} />
      <h3>{tx(text)}</h3>
      {children}
    </div>
  );
}
function Cards({ rows, ctx }) {
  const [limit, more] = useState(24);
  if (!rows.length)
    return (
      <Empty text="这里还没有作品">
        <a className="byline" href="/submit">
          {tx("提交作品")} <ArrowRight size={15} />
        </a>
      </Empty>
    );
  return (
    <>
      <div className="grid">
        {rows.slice(0, limit).map((w) => (
          <Card key={w.id} {...{ w, ctx }} />
        ))}
      </div>
      {limit < rows.length && (
        <button className="soft" onClick={() => more(limit + 24)}>
          {tx("加载更多")}
        </button>
      )}
    </>
  );
}
function CreatorList({ s, rows }) {
  return rows.length ? (
    <div className="creators">
      {rows.map((p) => (
        <div key={p.slug}>
          <a href={"/u/" + p.slug}>
            <Avatar p={p} />
            <div>
              <strong>{p.name}</strong>
              <small>
                @{p.slug} · {p.works} 件作品
              </small>
            </div>
          </a>
          <Follow {...{ p, s }} />
        </div>
      ))}
    </div>
  ) : (
    <Empty text="还没有公开的设计师主页">
      <a className="byline" href="/settings">
        {tx("创建我的主页")} <ArrowRight size={15} />
      </a>
    </Empty>
  );
}
function Field({ label, area, tip, ...props }) {
  const C = area ? "textarea" : "input";
  return (
    <label className="sf">
      <span>
        {tx(label)}
        {props.required && <i> *</i>}
      </span>
      <C {...props} />
      {tip && <small>{tip}</small>}
    </label>
  );
}
function wrap(handler, error) {
  return async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.dataset.busy) return;
    form.dataset.busy = 1;
    error("");
    try {
      await handler(Object.fromEntries(new FormData(form)), form);
    } catch (ex) {
      error(ex.message);
    } finally {
      delete form.dataset.busy;
    }
  };
}
function Message({ text }) {
  return text ? (
    <div className="inline6" role="status">
      {tx(text)}
    </div>
  ) : null;
}
function Settings({ s }) {
  const p = s.self || {},
    [hue, pick] = useState(p.hue ?? 256),
    [msg, say] = useState(""),
    [feedback, alert] = useState(""),
    [key, set] = useState(""),
    [mode, choose] = useState("");
  useEffect(() => pick(p.hue ?? 256), [p.hue]);
  async function secure(b) {
    const r = await fetch("/api/auth/" + mode, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Studio-User": s.user.id,
      },
      body: JSON.stringify(b),
    });
    const obj = await r.json();
    if (!r.ok) throw Error(obj.error || "操作失败");
    if (mode === "delete") location.assign("/");
    else {
      set(obj.key);
      choose("");
    }
  }
  return (
    <div className="sixSplit">
      <form
        key={p.slug || "first"}
        onSubmit={wrap(async (b) => {
          await api6("profile", { ...b, hue }, s.user);
          location.assign("/u/" + b.slug.toLowerCase());
        }, say)}
        className="sixPanel"
      >
        <h2>{tx(p.slug ? "编辑主页" : "创建公开主页")}</h2>
        <p>
          {tx("只公开你在这里填写的资料。登录信息、收藏和灵感板保持私密。")}
        </p>
        <div className="pair">
          <Avatar p={{ name: p.name || s.user.name, hue }} />
          {[256, 201, 146, 30, 334].map((x) => (
            <button
              type="button"
              key={x}
              aria-label={"主题色 " + x}
              className="hue"
              style={{ background: "hsl(" + x + " 74% 66%)" }}
              aria-pressed={hue === x}
              onClick={() => pick(x)}
            >
              {x === hue && <Check size={16} />}
            </button>
          ))}
        </div>
        <Field
          label={tx("显示名称")}
          name="name"
          required
          maxLength={48}
          defaultValue={p.name || s.user.name}
        />
        <Field
          label={tx("主页地址")}
          tip={tx("使用英文、数字、短横线或下划线。创建后不可修改。")}
          name="slug"
          required
          placeholder="studio-name"
          pattern="[A-Za-z0-9][A-Za-z0-9_\-]{2,31}"
          readOnly={!!p.slug}
          defaultValue={p.slug}
        />
        <Field
          label={tx("个人网站")}
          type="url"
          name="site"
          defaultValue={p.site}
          placeholder="https://"
        />
        <Field
          label={tx("个人介绍")}
          area
          name="bio"
          maxLength={240}
          defaultValue={p.bio}
        />
        <Message text={msg} />
        <button className="primary">
          {tx("保存主页")} <ArrowRight size={16} />
        </button>
      </form>
      <section className="sixPanel">
        <h2>{tx("账户安全")}</h2>
        <p>
          {s.user.name} · {s.user.provider}
        </p>
        {s.user.provider === "local" ? (
          <>
            <p>
              {tx(
                "生成一次性恢复码并离线保管。生成新码后旧码失效。忘记密码时，在登录窗口使用恢复码重设密码。",
              )}
            </p>
            <button
              className="soft"
              onClick={() => {
                choose("key");
                set("");
                alert("");
              }}
            >
              {tx("生成恢复码")}
            </button>
          </>
        ) : (
          <p>第三方账号请通过原登录平台找回。</p>
        )}
        {key && (
          <>
            <code className="recovery">{tx(key)}</code>
            <button className="soft" onClick={() => set("")}>
              已保存，隐藏恢复码
            </button>
          </>
        )}
        <hr />
        <p>{tx("注销会删除账号、主页、收藏、灵感板和投稿，无法恢复。")}</p>
        <button
          className="danger6"
          onClick={() => {
            choose("delete");
            alert("");
            set("");
          }}
        >
          {tx("注销账号")}
        </button>
        {mode && (
          <form key={mode} onSubmit={wrap(secure, alert)}>
            {s.user.provider === "local" && (
              <Field
                type="password"
                autoComplete="current-password"
                name="password"
                label="确认原密码"
                required
              />
            )}
            {mode === "delete" && (
              <Field
                label="输入 DELETE 确认永久注销"
                name="confirm"
                required
                pattern="DELETE"
              />
            )}
            <Message text={feedback} />
            <div className="pair">
              <button className="soft">
                {tx(mode === "delete" ? "确认永久注销" : "确认生成")}
              </button>
              <button type="button" onClick={() => choose("")}>
                {tx("取消")}
              </button>
            </div>
          </form>
        )}
        <hr />
        <a className="byline" href="/policy">
          {tx("隐私与版权")} <ArrowUpRight size={14} />
        </a>
      </section>
    </div>
  );
}
function Submit({ s }) {
  const [msg, say] = useState(""),
    [preview, show] = useState(""),
    [title, name] = useState(""),
    [copy, fill] = useState(null);
  const mine = s.mine;
  async function submit(b) {
    if (!preview) throw Error("请先选择封面");
    await api6("submit", { ...b, image: preview }, s.user);
    location.assign("/submit?sent=1");
  }
  if (!s.self)
    return (
      <Empty text="提交作品前，请先创建公开主页">
        <a className="primary" href="/settings">
          {tx("创建公开主页")} <ArrowRight size={16} />
        </a>
      </Empty>
    );
  return (
    <>
      <Message
        text={
          location.search.includes("sent=1")
            ? "已提交，可以在我的投稿中查看进度。"
            : ""
        }
      />
      <div className="sixSplit">
        <form
          className="sixPanel"
          key={copy?.id || "new"}
          onSubmit={wrap(submit, say)}
        >
          <h2>{tx("作品信息")}</h2>
          <p>
            {tx(
              "原作和推荐作品都可以提交。请标明实际的原作者，审核通过后才会公开。",
            )}
          </p>
          <Field
            label={tx("作品标题")}
            required
            name="title"
            defaultValue={copy?.title}
            minLength={2}
            maxLength={90}
            onChange={(e) => name(e.target.value)}
          />
          <div className="duet">
            <label className="sf">
              <span>{tx("作品类别")}</span>
              <select name="category" defaultValue={copy?.category}>
                {[
                  "官网设计",
                  "系统设计",
                  "AI 产品",
                  "创意交互",
                  "动态设计",
                  "数据可视化",
                  "组件设计",
                  "电商零售",
                  "品牌与内容",
                ].map((t) => (
                  <option key={t} value={t}>
                    {tx(t)}
                  </option>
                ))}
              </select>
            </label>
            <Field
              label={tx("标签")}
              name="tags"
              maxLength={95}
              placeholder="用空格分隔"
              defaultValue={copy?.tags}
            />
          </div>
          <Field
            label={tx("设计说明")}
            area
            required
            name="description"
            minLength={8}
            maxLength={900}
            defaultValue={copy?.description}
          />
          <h3>{tx("署名与许可")}</h3>
          <Field
            label={tx("原作者 / 团队")}
            required
            name="author"
            maxLength={120}
            defaultValue={copy?.author}
            placeholder="无法核实时请填原作者待核实"
          />
          <Field
            label={tx("参考链接")}
            type="url"
            required
            name="reference"
            placeholder="https://"
            defaultValue={copy?.reference}
          />
          <Field
            label={tx("源站网址")}
            type="url"
            required
            name="site"
            placeholder="https://"
            defaultValue={copy?.site}
          />
          <div className="duet">
            <Field
              label={tx("开源许可 / 使用条件")}
              required
              name="license"
              maxLength={120}
              placeholder="MIT 或许可未核实"
              defaultValue={copy?.license}
            />
            <Field
              label={tx("许可依据")}
              name="licenseURL"
              type="url"
              placeholder="https://"
              defaultValue={copy?.licenseURL}
            />
          </div>
          <details>
            <summary>{tx("附带源码（可选）")}</summary>
            <p>
              只接收有权分发的单个文本文件。本站不执行投稿代码。请勿包含私钥或个人数据。
            </p>
            <Field
              label={tx("文件名")}
              name="filename"
              defaultValue={copy?.filename || "example.css"}
            />
            <Field
              label={tx("源代码")}
              area
              name="code"
              maxLength={160000}
              defaultValue={copy?.code}
            />
            <label>
              <input type="checkbox" name="grant" />{" "}
              {tx("我确认有权授权站内分发该文件")}
            </label>
          </details>
          <label>
            <input type="checkbox" name="consent" required />{" "}
            {tx("我有权公开所提交的预览和说明，并同意")}
            <a href="/policy" target="_blank">
              {tx("《投稿条款》")}
            </a>
          </label>
          <Message text={msg} />
          <button className="primary">
            {tx("提交审核")} <ArrowRight size={16} />
          </button>
        </form>
        <aside>
          <section className="sixPanel">
            <h2>{tx("作品预览")}</h2>
            <label className="up6">
              {preview ? (
                <img src={preview} />
              ) : (
                <>
                  <CloudUpload size={34} />
                  {tx("上传静态或动态封面")}
                  <small>PNG / JPG / WebP / GIF · ≤ 3 MB</small>
                </>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp"
                aria-label="上传作品封面"
                onChange={(e) => {
                  const f = e.target.files[0];
                  if (!f) return;
                  show("");
                  if (f.size > 3145728) return say("封面超过 3 MB");
                  const r = new FileReader();
                  r.onload = () => {
                    show(r.result);
                    say("");
                  };
                  r.readAsDataURL(f);
                }}
              />
            </label>
            <b>{title || "作品标题"}</b>
            <a className="byline" href={"/u/" + s.self.slug}>
              @{s.self.slug}
            </a>
          </section>
          <section className="sixPanel">
            <h2>我的投稿 · {mine.length}</h2>
            {!mine.length && <p>{tx("提交后会在这里显示审核状态。")}</p>}
            {mine.map((x) => (
              <div key={x.id} className="postLine">
                <b>{x.title}</b>
                <small>
                  {tx(statuses[x.status])}　{x.reason}
                </small>
                <div className="pair">
                  {x.status === "approved" && (
                    <a className="byline" href={"/works/" + x.id}>
                      {tx("查看作品")} ↗
                    </a>
                  )}
                  {["approved", "pending"].includes(x.status) ? (
                    <button
                      onClick={async () => {
                        if (
                          confirm("确认撤回这件作品？") &&
                          (await s.act("withdraw", { id: x.id }))
                        )
                          location.reload();
                      }}
                    >
                      撤回
                    </button>
                  ) : (
                    <button
                      onClick={async () => {
                        const d = await api6("export");
                        fill(d.mine.find((v) => v.id === x.id));
                        name(x.title);
                        show("");
                        window.scrollTo(0, 0);
                      }}
                    >
                      修改后重投
                    </button>
                  )}
                </div>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </>
  );
}

function Admin({ s, items }) {
  const [queue, set] = useState(),
    [tab, pick] = useState("posts"),
    [select, choose] = useState(""),
    [msg, say] = useState(""),
    [code, show] = useState(""),
    [filter, filterBy] = useState("pending"),
    [find, search] = useState("");
  const refresh = () =>
    api6("queue")
      .then(set)
      .catch((e) => say(e.message));
  useEffect(() => {
    if (s.admin) refresh();
  }, [s.admin]);
  const row = queue?.posts.find((x) => x.id === select);
  useEffect(() => {
    show("");
    let live = true;
    if (row?.hasCode)
      api6("review/" + row.id)
        .then((d) => live && show(d.code))
        .catch((e) => say(e.message));
    return () => {
      live = false;
    };
  }, [select, row?.ts]);
  async function review(op, b) {
    await api6(op, b, s.user);
    say("已保存，变更已生效");
    await refresh();
    choose("");
  }
  if (!s.admin)
    return (
      <Empty text="仅管理员可以审核作品">
        <p>站点所有者可在服务器上授予管理权限。</p>
      </Empty>
    );
  if (!queue) return <p>{msg || "正在加载…"}</p>;
  const targets = queue.posts.filter((x) => !filter || x.status === filter);
  return (
    <>
      <div className="pills6">
        {Object.entries({
          posts: "投稿审核",
          catalog: "作品管理",
          flags: "版权反馈",
          log: "操作记录",
        }).map(([k, v]) => (
          <button
            key={k}
            onClick={() => {
              pick(k);
              say("");
            }}
            aria-pressed={k === tab}
          >
            {tx(v)}
          </button>
        ))}
      </div>
      <Message text={msg} />
      {tab === "posts" && (
        <div className="sixSplit rev">
          <div className="sixPanel">
            <select
              value={filter}
              onChange={(e) => {
                filterBy(e.target.value);
                choose("");
              }}
            >
              <option value="">{tx("全部状态")}</option>
              {Object.entries(statuses).map(([k, v]) => (
                <option key={k} value={k}>
                  {tx(v)}
                </option>
              ))}
            </select>
            {!targets.length && <p>此队列暂无投稿。</p>}
            {targets.map((x) => (
              <button
                className="reviewRow"
                key={x.id}
                onClick={() => {
                  choose(x.id);
                  say("");
                }}
                aria-pressed={x === row}
              >
                <img src={"/api/community/image/" + x.id} />
                <div>
                  {x.title}
                  <small>
                    {x.author} · {tx(statuses[x.status])}
                  </small>
                </div>
              </button>
            ))}
          </div>
          {row ? (
            <form
              key={row.id}
              className="sixPanel"
              onSubmit={(e) => {
                const approve = e.nativeEvent.submitter.value === "approve";
                wrap(
                  async (b) =>
                    review("review", {
                      id: row.id,
                      ts: row.ts,
                      approve,
                      download: !!b.download,
                      reason: b.reason,
                    }),
                  say,
                )(e);
              }}
            >
              <img
                className="sixHeroImg"
                src={"/api/community/image/" + row.id}
              />
              <h2>{row.title}</h2>
              <p>{row.description}</p>
              <b>
                {row.author}　/　{row.license}
              </b>
              {["reference", "site", "licenseURL"].map(
                (k, i) =>
                  row[k] && (
                    <a
                      className="byline"
                      target="_blank"
                      rel="noreferrer"
                      key={k}
                      href={row[k]}
                    >
                      {["参考链接", "源站网址", "许可依据"][i]} · {row[k]} ↗
                    </a>
                  ),
              )}
              {row.hasCode && (
                <>
                  <details>
                    <summary>检查原文件 · {row.filename}</summary>
                    <pre>{code}</pre>
                  </details>
                  <label>
                    <input
                      type="checkbox"
                      name="download"
                      defaultChecked={!!row.export}
                    />{" "}
                    已核对文件及许可，允许登录后下载和复制
                  </label>
                </>
              )}
              {row.status !== "withdrawn" && (
                <>
                  <Field
                    label="审核意见（投稿人可见）"
                    required
                    name="reason"
                    minLength={2}
                    maxLength={500}
                  />
                  <div className="pair">
                    <button className="primary" value="approve">
                      通过并发布
                    </button>
                    <button className="danger6" value="reject">
                      退回修改
                    </button>
                  </div>
                </>
              )}
            </form>
          ) : (
            <Empty text="选择投稿，核对原作者、出处、封面和许可" />
          )}
        </div>
      )}
      {tab === "catalog" && (
        <div className="sixSplit">
          <section className="sixPanel">
            <h2>已发布作品</h2>
            <input
              placeholder="按名称或作品编号搜索"
              onChange={(e) => search(e.target.value.toLowerCase())}
            />
            {items
              .filter(
                (x) =>
                  !queue.hidden.includes(x.id) &&
                  (x.title + " " + x.id).toLowerCase().includes(find),
              )
              .slice(0, 12)
              .map((x) => (
                <button
                  key={x.id}
                  onClick={() => choose(x.id)}
                  className="reviewRow"
                >
                  {x.title}
                  <small>{x.license}</small>
                </button>
              ))}
          </section>
          <section className="sixPanel">
            <h2>下架或恢复</h2>
            <form
              key={select}
              onSubmit={wrap(
                async (b) =>
                  review(queue.hidden.includes(b.id) ? "restore" : "hide", b),
                say,
              )}
            >
              <Field
                label="作品、原作、样板或仓库编号"
                name="id"
                required
                defaultValue={select}
              />
              <Field label="操作依据" name="reason" required minLength={2} />
              <button className="soft">
                {tx(
                  queue.hidden.includes(select) ? "恢复展示" : "更新上架状态",
                )}
              </button>
            </form>
            {queue.hidden.map((id) => (
              <button className="reviewRow" key={id} onClick={() => choose(id)}>
                {id} · 已下架
              </button>
            ))}
          </section>
        </div>
      )}
      {tab === "flags" && (
        <section className="sixPanel">
          {!queue.flags.length && <p>{tx("暂无反馈")}</p>}
          {queue.flags.map((f) => (
            <div className="postLine" key={f.id}>
              <b>{f.work}</b>
              <p>{f.description}</p>
              <small>{f.contact}</small>
              {f.status === "open" ? (
                <form
                  onSubmit={wrap(
                    (b) => review("resolve", { ...b, id: f.id }),
                    say,
                  )}
                >
                  <Field
                    label="处理记录"
                    name="reason"
                    required
                    minLength={2}
                  />
                  <div className="pair">
                    <button
                      type="button"
                      className="soft"
                      onClick={() => {
                        choose(f.work);
                        pick("catalog");
                      }}
                    >
                      管理作品
                    </button>
                    <button className="soft">标为已处理</button>
                  </div>
                </form>
              ) : (
                <p>已处理</p>
              )}
            </div>
          ))}
        </section>
      )}
      {tab === "log" && (
        <section className="sixPanel">
          {!queue.log.length && <p>{tx("暂无操作")}</p>}
          {queue.log.map((l, i) => (
            <div className="postLine" key={i}>
              <b>
                {l.action} · {l.work}
              </b>
              <small>
                {new Date(l.ts).toLocaleString()}　{l.reason}
              </small>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
function Report({ s }) {
  const [msg, say] = useState(""),
    [sent, done] = useState(false);
  return sent ? (
    <Empty text="反馈已提交，管理员可以在审核中心查看。">
      <a href="/">返回首页</a>
    </Empty>
  ) : (
    <form
      className="sixPanel narrow"
      onSubmit={wrap(async (b) => {
        await api6("report", b, s.user);
        done(true);
      }, say)}
    >
      <p>
        如果署名有误、链接失效或涉及未授权使用，请附上原作与权利依据。联系方式仅用于处理本次反馈。
      </p>
      <Field
        required
        name="id"
        label={tx("作品编号")}
        defaultValue={new URLSearchParams(location.search).get("id") || ""}
      />
      <Field
        required
        area
        name="description"
        label="情况说明及依据"
        minLength={8}
        maxLength={2000}
      />
      <Field
        required
        type="email"
        label={tx("联系邮箱")}
        name="contact"
        maxLength={190}
      />
      <Message text={msg} />
      <button className="primary">{tx("提交反馈")}</button>
    </form>
  );
}
function Policy() {
  return (
    <div className="sixPanel policy6">
      <h2>{tx("使用与投稿条款")}</h2>
      <p>
        {tx(
          "浏览、复制出处和分享链接无需账号。请保留作品作者、版本和许可声明。公开展示、登录或下载均不代表自动获得商用、修改或再分发权。第三方代码、视频、截图、字体和商标按各自条款使用。",
        )}
      </p>
      <h3>{tx("投稿与撤回")}</h3>
      <p>
        {tx(
          "投稿请确认有权授权本站存储、转码和公开展示封面与说明。附带代码须单独确认分发授权。审核员可以查看待审核原件，代码默认不对访客分发。投稿人可在「我的投稿」撤回，已下载的副本无法收回。禁止上传敏感资料、恶意代码或冒用他人身份。",
        )}
      </p>
      <h3>{tx("账号与隐私")}</h3>
      <p>
        {tx(
          "游客的收藏和偏好存储在浏览器。登录后，服务器保存账户标识、名称、密码派生值或第三方平台标识、会话、收藏和灵感板。公开主页由你主动创建，点赞和关注仅展示总数。第三方登录会跳转至对应平台。外部链接和联网预览可能向原站发起请求。",
        )}
      </p>
      <p>
        {tx(
          "你可以从账户菜单导出个人数据，或在账户设置注销。注销删除账号及其关联投稿、收藏和互动，管理决策和必要的审核记录可能保留。投诉联系方式仅供管理员处理争议。",
        )}
      </p>
      <h3>{tx("版权与纠错")}</h3>
      <p>
        {tx(
          "作品详情提供参考链接、源站和许可依据。若需更正或下架，请注明作品编号、原始链接及权属证明。",
        )}
      </p>
      <p>
        <a
          className="byline"
          href="/license.txt"
          target="_blank"
          rel="noopener noreferrer"
        >
          © 2026 Design Studio · MIT ↗
        </a>
      </p>
      <a className="byline" href="/report">
        <Flag size={15} />
        {tx("版权反馈")}
      </a>
    </div>
  );
}
function SkillHub({ s, ctx }) {
  const en=useEnglish()
  const [query, type] = useState(""),
    [results, set] = useState(null),
    [filter, change] = useState("");
  const link =
    location.origin +
    "/v1/search?" +
    new URLSearchParams({ q: query, license: filter, limit: 12 });
  useEffect(() => {
    const c = new AbortController();
    const t = setTimeout(
      () =>
        fetch(link, { signal: c.signal })
          .then((r) => r.json())
          .then(set)
          .catch(() => {}),
      240,
    );
    return () => {
      c.abort();
      clearTimeout(t);
    };
  }, [link]);
  return (
    <>
      <div className="skillHero">
        <div>
          <b>DESIGN STUDIO　/　SKILL 13.0</b>
          <h2>{tx("全领域设计师")}</h2>
          <p>
            {tx(
              "从真实作品查找灵感，核对署名、开源许可与实现细节。支持作品检索、设计简报和本地 MCP。",
            )}
          </p>
          <button
            className="primary"
            onClick={async () => {
              if (await s.requireLogin("登录后下载设计师 Skill"))
                location.assign("/api/skill.zip");
            }}
          >
            <Download size={17} />
            {tx("下载 Skill · ZIP")}
          </button>
        </div>
        <div className="skillOrb" aria-hidden="true">
          {Array.from({ length: 26 }, (_, i) => (
            <i key={i} style={{ "--i": i }} />
          ))}
        </div>
      </div>
      <div className="quick-links7"><a href="/workshop#workshop/themes/docs">{en?"Brand studies":"品牌研究"} ↗</a><button onClick={async()=>{if(await s.requireLogin(en?"Sign in to download":"登录后下载前端开发经验"))location.assign("/api/frontend.zip")}}>{en?"Frontend experience":"前端开发经验"} 1.0 ↓</button><a href="/workshop#workshop/review">{tx("设计评审中心")} ↗</a><a href="/workshop">设计工坊 · 16 个来源 ↗</a><button onClick={async()=>{if(await s.requireLogin("登录后下载动效设计师"))location.assign("/api/motion.zip")}}>下载 UI Motion Designer 4.0 ↓</button></div><details className="sixPanel">
        <summary>{tx("安装与使用")}</summary>
        <p>
          {tx(
            "解压后，将 design-studio 文件夹放入 Codex 的 skills 目录。开启新会话，输入 $design-studio 并描述项目。离线检索需要本机资料目录，远程检索可使用下方的公开 API。MCP 只在可信本机运行。",
          )}
        </p>
      </details>
      <div className="pair apiRow">
        <h2>{tx("AI 检索 API")}</h2>
        <LicensePicker value={filter} set={change} />
        <button className="soft" onClick={() => ctx.copy(link)}>
          <Copy size={14} />
          {tx("复制接口")}
        </button>
      </div>
      <input
        className="query6"
        placeholder={tx("搜索作品、作者、仓库或技术…")}
        value={query}
        onChange={(e) => type(e.target.value)}
      />
      <code className="endpoint">{link}</code>
      <p>
        {results?.hits ?? "…"} {tx("条匹配 · 公开接口仅返回索引，文件需登录。")}
      </p>
      <section className="apiResults">
        {results?.items.map((w) => (
          <a href={"/works/" + w.id} key={w.id}>
            <span>{w.title}</span>
            <small>
              {w.author}　·　{w.license}
            </small>
            <ChevronRight size={17} />
          </a>
        ))}
      </section>
    </>
  );
}
const Workshop=React.lazy(()=>import("./Atelier"));
const titles = {
  workshop:"设计工坊",
  community: "设计社区",
  rank: "热门排行",
  settings: "账户设置",
  profile: "我的主页",
  skills: "设计师工具",
  submit: "提交作品",
  admin: "审核中心",
  report: "版权反馈",
  policy: "隐私与版权",
  u: "设计师主页",
};
export const section = location.pathname.split("/")[1];
export const sixPage = Object.hasOwn(titles, section);
export function Community({ ctx, items }) {
  const s = ctx.social,
    k = section,
    [tab, pick] = useState("all");
  const people = s.people.filter((p) => s.following.includes(p.slug));
  const ranking = k === "rank",
    counts = tab === "week" ? s.week : s.counts;
  const must = ["admin", "profile", "settings", "submit"].includes(k);
  const ranked = items
    .filter((w) => counts[w.id])
    .sort(
      (a, b) => counts[b.id] - counts[a.id] || a.title.localeCompare(b.title),
    );
  if(k==="workshop")return <div className="localStudio9"><React.Suspense fallback={<p>Design Studio…</p>}><Workshop studio={!window.studioConfig?.portable} ctx={ctx} items={items} open={openCode} gate={s.requireLogin}/></React.Suspense></div>
  return (
    <div className="sixWrap">
      <aside className="sixRail">
        <small>STUDIO　/　07</small>
        {[
          ["community", UsersRound],
          ["rank", Flame],
          ["workshop", BookOpen],["skills", FileCode2],
          ["submit", CloudUpload],
          ["profile", CircleUserRound],
          ["settings", Settings2],
          ...(s.admin ? [["admin", ShieldCheck]] : []),
          ["policy", Shield],
          ["report", Flag],
        ].map(([key, Icon]) => (
          <a key={key} className={k === key ? "here" : ""} href={"/" + key}>
            <Icon size={17} />
            {tx(titles[key])}
          </a>
        ))}
      </aside>
      <section className="sixContent">
        {k !== "u" && (
          <div className="sixHeading">
            <h1>{tx(titles[k])}</h1>
            {(ranking || k === "community") && (
              <a href="/submit" className="primary">
                <Plus size={17} />
                {tx("提交作品")}
              </a>
            )}
          </div>
        )}
        {!s.ready ? (
          <div className="empty" role="status">
            Design Studio…
          </div>
        ) : s.loadError ? (
          <button className="pill" onClick={s.refresh}>
            {tx("重新加载")}
          </button>
        ) : must && !s.user ? (
          <Empty text="登录后继续">
            <button
              className="primary"
              onClick={() => s.requireLogin("登录后继续")}
            >
              {tx("登录 / 注册")}
            </button>
          </Empty>
        ) : k === "settings" ? (
          <Settings key={s.user.id} s={s} />
        ) : k === "submit" ? (
          <Submit s={s} />
        ) : k === "admin" ? (
          <Admin s={s} items={items} />
        ) : k === "report" ? (
          <Report s={s} />
        ) : k === "policy" ? (
          <Policy />
        ) : k === "skills" ? (
          <SkillHub {...{ ctx, s }} />
        ) : k === "u" || k === "profile" ? (
          k === "profile" && !s.self ? (
            <Empty text="设置名称与简介，分享你的设计作品">
              <a className="primary" href="/settings">
                {tx("创建公开主页")}
              </a>
            </Empty>
          ) : (
            <Profile
              p={
                k === "profile"
                  ? s.self
                  : s.people.find(
                      (p) =>
                        p.slug ===
                        location.pathname.split("/")[2].toLowerCase(),
                    )
              }
              {...{ ctx, items }}
            />
          )
        ) : (
          <>
            <div className="pills6">
              {(ranking
                ? [
                    ["all", "全部时间"],
                    ["week", "近 7 天"],
                  ]
                : [
                    ["all", "最新投稿"],
                    ["authors", "设计师"],
                    ["following", "已关注"],
                    ["liked", "我赞过的"],
                  ]
              ).map(([key, v]) => (
                <button
                  key={key}
                  onClick={() => pick(key)}
                  aria-pressed={tab === key}
                >
                  {tx(v)}
                </button>
              ))}
            </div>
            {ranking ? (
              ranked.length ? (
                <div className="leader6">
                  {ranked.map((x, i) => (
                    <button key={x.id} onClick={() => ctx.view(x)}>
                      <b>{String(i + 1).padStart(2, "0")}</b>
                      <img
                        src={
                          x.cover ||
                          (x.vault ? window.studioConfig.vault : "") +
                            "/gallery/" +
                            x.id +
                            ".webp"
                        }
                      />
                      <div>
                        {x.title}
                        <small>
                          {x.author} · {x.category}
                        </small>
                      </div>
                      <Heart size={17} />
                      {counts[x.id]}
                    </button>
                  ))}
                </div>
              ) : (
                <Empty text="还没有点赞记录">
                  <a href="/library">{tx("浏览作品库")} ↗</a>
                </Empty>
              )
            ) : tab === "authors" ? (
              <CreatorList rows={s.people} s={s} />
            ) : tab === "following" ? (
              <>
                <CreatorList rows={people} s={s} />
                {!!people.length && (
                  <Cards
                    rows={items.filter((w) => s.following.includes(w.creator))}
                    ctx={ctx}
                  />
                )}
              </>
            ) : tab === "liked" ? (
              <Cards
                rows={items.filter((w) => s.hearts.includes(w.id))}
                ctx={ctx}
              />
            ) : (
              <>
                {!items.some((w) => w.community) && (
                  <div className="skillHero invite">
                    <div>
                      <b>OPEN CALL　 /　 01</b>
                      <h2>{tx("在这里，分享你的设计。")}</h2>
                      <p>
                        {tx(
                          "上传静态或动态封面，附上设计思路与原始出处。通过审核后，你的作品将出现在社区和作品库。",
                        )}
                      </p>
                      <a className="primary" href="/submit">
                        {tx("成为首位投稿人")} <ArrowUpRight size={17} />
                      </a>
                    </div>
                    <div className="skillOrb">
                      {Array.from({ length: 24 }, (_, i) => (
                        <i key={i} style={{ "--i": i }} />
                      ))}
                    </div>
                  </div>
                )}
                {items.some((w) => w.community) && (
                  <Cards rows={items.filter((w) => w.community)} ctx={ctx} />
                )}
                <h2>{tx("编辑精选")}</h2>
                <Cards
                  rows={items.filter((w) => !w.community).slice(0, 6)}
                  ctx={ctx}
                />
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
}
