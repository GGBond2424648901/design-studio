import Theme from "./Theme";
import { tx } from "./locale";

import { classify } from "./license.mjs";
import { Flame, UsersRound } from "lucide-react";
import { Language, useEnglish } from "./locale";
import { AccountButton, useAccount } from "./Account";
import { Attribution, creditText } from "./Attribution";
import React, { useState as state, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Bookmark,
  Search,
  SlidersHorizontal,
  Plus,
  X,
  Columns2,
  Copy,
  Download,
  Trash2,
  Pencil,
  ExternalLink,
  FolderPlus,
  Library,
  Check,
  ChevronDown,
  Archive,
  Layers,
  RefreshCcw,
} from "lucide-react";
import { thumb, Card, Frame, Detail, Btn, Film } from "./Preview";
import { usePageHidden, useReduced, ReelControl } from "./Motion";
import catalogue from "../data/public-directory.json";
const manifests = catalogue["vault-sources"],
  directory = catalogue["vault-directory"];
import Hero from "./Hero";
import "./studio.css";
import "./movement.css";
import StudioFour from "./StudioFour";
import {
  Community,
  section,
  sixPage,
  useSocial,
  LicensePicker,
  api6,
} from "./Community";
import "./six.css";
import "./day.css";
import "./seven.css";
import { DeskHost, openCode } from "./Workbench";
const nav = ["发现", "作品库", "设计馆", "原作馆", "动效实验室", "灵感板"],
  tabs = [
    "全部",
    "官网设计",
    "系统设计",
    "AI 产品",
    "创意交互",
    "动态设计",
    "数据可视化",
    "电商零售",
    "品牌与内容",
    "组件设计",
  ];
const order =
  "forma quantix ds4-bg-aurora p2-adrianhajdin--gsap_cocktails p2-tooplate--2166-ivory-flow p2-satnaing--shadcn-admin p2-templatemo--tm-631-kinetic ds4-bg-liquidchrome p2-adrianhajdin--brainwave p2-templatemo--tm-611-maison-doree v-hover-heros-aurorahero v-board-app-dashboard sonic v-bencho-dock v-evil-blocks-echarts-b-allocation-echarts-sankey-chart v-affect-cover-flow lumen v-mc-quickstart v-hover-modals-springmodal v-bencho-aspect grilli paper-warp sneat-bootstrap-html-admin-template-free-html anime-examples-additive-creature paper-smokering footcap motion-0 adminlte-index2 helix responsive-travel-website orb-voice-orb cryptex motion-82 vanta-halo eduweb vcard-personal-portfolio paper-colorpanels fitlife anime-examples-auto-layout-periodic-table zdog-demos-demo-santorini ridex paper-godrays windmill-dashboard-public tourest motion-48 responsive-watches-website agen-bootstrap-theme novena-theme orb-image-bloom".split(
    " ",
  );
const roles = [
  "整体方向",
  "版式结构",
  "色彩材质",
  "组件交互",
  "动态节奏",
  "数据表达",
  "内容叙事",
];
const all = (url) =>
  fetch("/api/" + url).then((r) => {
    if (!r.ok) throw Error(r.status);
    return r.json();
  });
const board = (name) => ({
  id: crypto.randomUUID(),
  name,
  items: [],
  goal: "",
});
const pathId = location.pathname.match(/^\/works\/([-\w.]+)$/)?.[1];
if (pathId && !location.hash) {
  const key = pathId.startsWith("ref-")
    ? "studio=refs:" + pathId.slice(4)
    : pathId.startsWith("style-")
      ? "studio=styles:" + pathId.slice(6)
      : (pathId.startsWith("repo-")||pathId.startsWith("guide-"))
        ? "code=" + pathId
        : "work=" + pathId;
  history.replaceState(null, "", location.pathname + "#" + key);
}
const urlId = () => new URLSearchParams(location.hash.slice(1)).get("work");
function Modal({ name, close, children, big = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className={big ? "wide" : ""}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section>
        <div className="line">
          <h2>{name}</h2>
          <Btn icon={X} name="关闭" onClick={close} />
        </div>
        {children}
      </section>
    </dialog>
  );
}
function download(name, text) {
  const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function brief(b, index) {
  return [
    "# " + b.name,
    "",
    "用 $design-studio 设计并实现这个项目。",
    b.goal || "从下列参考中提炼设计方向，明确目标、用户和核心流程。",
    "",
    "## 选定参考",
    "",
    ...b.items.flatMap((item) => {
      const w = index[item.id];
      if (!w) return [];
      return [
        "### " + w.title + " · " + item.role,
        item.note || w.note,
        "- " + w.category + " / " + w.kind + " / " + w.author,
        "- 站内体验 " + location.origin + "/works/" + w.id,
        ...creditText(w).map((line) => "- " + line),

        "- " + w.license,
        "",
      ];
    }),
    "## 交付检查",
    "保留原创品牌与内容，按每个参考指定的用途取舍。检查桌面和移动布局、关键操作、加载和异常、键盘和减少动态效果。逐项核对复用授权。",
  ].join("\n");
}
function Boards({
  ctx,
  b,
  update,
  create,
  rename,
  remove,
  choose,
  boards,
  openBrief,
  go,
}) {
  return (
    <>
      <div className="sectionTitle">
        <h2>{tx("灵感板")}</h2>
        <button className="chip" onClick={create}>
          <Plus size={17} />
          新建灵感板
        </button>
      </div>
      <div className="chips">
        {boards.map((v) => (
          <button
            className={"chip " + (b === v ? "selected" : "")}
            key={v.id}
            onClick={() => choose(v.id)}
          >
            {v.name}　{v.items.length}
          </button>
        ))}
      </div>
      <div className="boardtop">
        <div className="line">
          <h3>{b.name}</h3>
          <Btn name="重命名" icon={Pencil} onClick={rename} />
          {boards.length > 1 && (
            <Btn name="删除灵感板" icon={Trash2} onClick={remove} />
          )}
          <button
            className="primary"
            disabled={!b.items.length}
            onClick={openBrief}
          >
            生成设计简报 <ArrowUpRight size={18} />
          </button>
        </div>
        <textarea
          value={b.goal || ""}
          onChange={(e) => update({ ...b, goal: e.target.value })}
          placeholder="写下项目目标、受众和设计要求…"
          maxLength="5000"
        />
      </div>
      {b.items.length ? (
        <div className="grid">
          {b.items.map((item) => {
            const w = ctx.index[item.id],
              patch = (diff) =>
                update({
                  ...b,
                  items: b.items.map((x) =>
                    x === item ? { ...x, ...diff } : x,
                  ),
                });
            if (!w) return null;
            return (
              <div className="boardcard" key={item.id}>
                <Card ctx={ctx} w={w} />
                <div className="line">
                  <select
                    value={item.role}
                    onChange={(e) => patch({ role: e.target.value })}
                  >
                    {roles.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                  <Btn
                    icon={X}
                    name="移出灵感板"
                    onClick={() =>
                      update({ ...b, items: b.items.filter((x) => x !== item) })
                    }
                  />
                </div>
                <textarea
                  placeholder="记录值得借鉴的细节…"
                  maxLength="2000"
                  value={item.note}
                  onChange={(e) => patch({ note: e.target.value })}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <Empty
          msg="打开一件喜欢的作品，点击文件夹图标加入这块灵感板。"
          go={go}
        />
      )}
    </>
  );
}
function Empty({ msg, go }) {
  return (
    <div className="empty">
      <Layers size={35} />
      <p>{tx(msg)}</p>
      <button className="chip" onClick={() => go(1)}>
        {tx("浏览作品库")} <ArrowRight size={16} />
      </button>
    </div>
  );
}
function Header({ page, go, open, search, q }) {
  const navRef = useRef(null);
  useEffect(() => {
    const n = navRef.current;
    const item = n?.querySelector(".current");
    if (!item || n.scrollWidth <= n.clientWidth) return;
    const bounds = item.getBoundingClientRect(),
      view = n.getBoundingClientRect();
    if (bounds.left < view.left + 12 || bounds.right > view.right - 12)
      n.scrollLeft +=
        bounds.left - view.left - (n.clientWidth - bounds.width) / 2;
  }, [page]);
  return (
    <header>
      <button className="wordmark" onClick={() => go(0)}>
        <svg
          viewBox="0 0 42 27"
          width="36"
          fill="currentColor"
          aria-hidden="true"
        >
          <path fillRule="evenodd" d="M1 0 21 10v7L1 27zm5 8v11l10-5.5z" />
          <path d="M22 8 33 1h8l-13 9 12 6v4l-10 6H18l13-7-9-5z" />
        </svg>
        Design Studio <b className="version6">9.2</b>
      </button>
      <nav ref={navRef}>
        {nav.map((n, i) =>
          window.studioConfig?.portable && [2, 3].includes(i) ? null : (
            <button
              key={n}
              aria-current={page === [0, 1, 5, 6, 2, 3][i] ? "page" : undefined}
              className={page === [0, 1, 5, 6, 2, 3][i] ? "current" : ""}
              onClick={() => go([0, 1, 5, 6, 2, 3][i])}
            >
              {tx(n)}
            </button>
          ),
        )}
        <a
          className={
            ["community", "u", "profile"].includes(section) ? "current" : ""
          }
          href="/community"
        >
          {tx("社区")}
        </a>
        <a href="/workshop" className={section==="workshop"?"current":""}>{tx("设计工坊")}</a><a href="/skills" className={section === "skills" ? "current" : ""}>
          Skill
        </a>
      </nav>
      <div className="right">
        <button className="search" onClick={search} aria-label={tx("搜索作品")}>
          <Search size={18} />
          <span>{q || tx("搜索作品")}</span>
          <kbd>Ctrl</kbd>
          <kbd>K</kbd>
        </button>
        <Btn
          name="我的收藏"
          icon={Bookmark}
          active={page === 4}
          onClick={() => go(4)}
        />
        <Theme/><Language />
        <a
          className="offer6"
          href="/submit"
          title={tx("提交作品")}
          aria-label={tx("提交作品")}
        >
          <Plus size={17} />
          <span>{tx("投稿")}</span>
        </a>
        <AccountButton open={open} />
      </div>
    </header>
  );
}
function OriginList({ close, selectOrigin, copy }) {
  const [q, search] = state("");
  const lower = q.trim().toLowerCase();
  return (
    <Modal big name="来源清单" close={close}>
      <p className="sub">
        9 个设计网站与 15
        个开源项目。点击数量浏览站内作品，目录线索仅供查找原站。
      </p>
      <input
        placeholder="搜索来源、组件名称或用途"
        aria-label="搜索来源"
        value={q}
        onChange={(e) => search(e.target.value)}
      />
      <div className="origins">
        {manifests.map((r) => {
          const whole = [r.origin, r.group, r.notes]
            .join(" ")
            .toLowerCase()
            .includes(lower);
          const refs = directory.filter(
            (x) =>
              x.origin === r.origin &&
              (whole ||
                [x.title, x.tags, x.category]
                  .join(" ")
                  .toLowerCase()
                  .includes(lower)),
          );
          if (!whole && !refs.length) return null;
          return (
            <section key={r.origin}>
              <div className="orow">
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.origin} <ArrowUpRight size={14} />
                </a>

                {r.previews ? (
                  <button
                    onClick={() => {
                      close();
                      selectOrigin(r.origin);
                    }}
                  >
                    {r.previews} 件体验 <ArrowRight size={14} />
                  </button>
                ) : (
                  <small>{tx(r.directory ? "仅目录" : "仅源码")}</small>
                )}
              </div>
              <Attribution mini author={false} item={r} />
              <div className="ocopy">{r.notes}</div>
              {refs.length > 0 && (
                <details open={!!lower}>
                  <summary>{refs.length} 条目录线索</summary>
                  <div className="sourcelinks">
                    {refs.map((v) => (
                      <div className="dir-credit" key={v.title}>
                        <a
                          href={v.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {v.title}
                        </a>
                        <Attribution mini author={false} item={v} />
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </section>
          );
        })}
      </div>
    </Modal>
  );
}
function Sources({ repos, ctx, close, items, inspect }) {
  const linked = new Map(
    repos.map((r) => [
      r.name,
      items.filter(
        (w) =>
          w.repo === r.name ||
          w.credits?.repository?.toLowerCase() === r.url.toLowerCase(),
      ),
    ]),
  );
  const [q, type] = state("");
  return (
    <Modal big name="开源项目与参考仓库" close={close}>
      <p className="sub">
        共 {repos.length}{" "}
        个项目。每个仓库保留原始出处与版本，复用前请核对各自的许可。
      </p>
      <input
        placeholder="按仓库或作者搜索"
        value={q}
        onChange={(e) => type(e.target.value)}
      />
      <div className="repoList">
        {repos
          .filter((r) =>
            (r.name + r.url).toLowerCase().includes(q.trim().toLowerCase()),
          )
          .map((r) => (
            <div className="line" key={r.name}>
              <div>
                <a
                  href={r.url + "/tree/" + r.commit}
                  target="_blank"
                  rel="noreferrer"
                >
                  {r.name} <ExternalLink size={12} />
                </a>
                <Attribution mini author={false} item={r} />
                <small>
                  {tx(r.shared ? "共享库" : "本站")}　{r.commit.slice(0, 8)}　
                  {r.licenseFiles.join(" · ") || "需核实许可"}{" "}
                  <button
                    className="wb-trigger"
                    onClick={() => openCode("repo-" + r.name)}
                  >
                    {tx(
                      /react-bits|thebookofshaders/.test(r.name)
                        ? "仓库说明"
                        : "查看源码",
                    )}
                  </button>
                </small>
              </div>
              {linked.get(r.name).length ? (
                <button className="repoCount" onClick={() => inspect(r.name)}>
                  {linked.get(r.name).length} 件参考 ↗
                </button>
              ) : (
                <small className="repoCount">仅源码</small>
              )}
              <Btn
                icon={Copy}
                name="复制仓库链接"
                onClick={() => ctx.copy(r.url)}
              />
            </div>
          ))}
      </div>
    </Modal>
  );
}
function match(w, q) {
  if (q.startsWith("仓库 · ")) {
    const n = q.slice(5);
    return w.repo === n || w.local?.includes("/" + n + "/");
  }
  const words = [
    w.id,
    w.title,
    w.kind,
    w.category,
    w.tags,
    w.origin,
    w.provider,
    w.industry,
    w.originalTitle,
    w.routes?.map((r) => r.original),
    w.author,
    w.source,
    w.repo,
    w.note,
  ]
    .join(" ")
    .toLowerCase();
  return q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((x) => words.includes(x));
}
let pending = Promise.resolve();
export default function Studio() {
  useEnglish();
  const { user: member, requireLogin, logout } = useAccount();
  const [license, lic] = state("");
  const social = useSocial(member, requireLogin, toast);
  const hidden = usePageHidden(),
    reduced = useReduced();
  const [auto, preview] = state(
    () => !reduced && localStorage.getItem("studio-reels") !== "off",
  );
  useEffect(() => {
    preview(!reduced && localStorage.getItem("studio-reels") !== "off");
  }, [reduced]);
  const togglePreview = () => {
    localStorage.setItem("studio-reels", auto ? "off" : "on");
    preview(!auto);
  };

  const [items, load] = state([]),
    [repos, store] = state([]),
    [user, remember] = state(null),
    [page, setPage] = state(() =>
      sixPage
        ? 7
        : section === "library"
          ? 1
          : section === "saved"
            ? 4
            : section === "boards"
              ? 3
              : section === "lab"
                ? 2
                : location.hash.startsWith("#studio=")
                  ? 5
                  : location.hash.startsWith("#origin=")
                    ? 1
                    : 0,
    ),
    [studio, setStudio] = state(
      () => new URLSearchParams(location.hash.slice(1)).get("studio") || "all",
    ),
    [origin, setOrigin] = state(
      () => new URLSearchParams(location.hash.slice(1)).get("origin") || "",
    ),
    [industry, setIndustry] = state(""),
    [provider, setProvider] = state(""),
    [multi, setMulti] = state(false),
    [cat, categorize] = state("全部"),
    [kind, sort] = state("全部"),
    [filter, expand] = state(false);
  const owner = useRef(undefined);
  const [q, type] = state(
      section === "library"
        ? new URLSearchParams(location.search).get("q") || ""
        : "",
    ),
    [draft, enter] = state(""),
    [detail, show] = state(urlId),
    [dialog, pop] = state(null),
    [notice, say] = state(""),
    [error, fail] = state(""),
    [max, more] = state(32);
  const [pair, pick] = state([]),
    [chosen, choose] = state(""),
    [preset, tune] = state(
      section === "lab"
        ? new URLSearchParams(location.search).get("preset")
        : null,
    ),
    [newName, name] = state(""),
    [copyText, edit] = state(""),
    timer = useRef(),
    [labKey, reset] = state(0);
  const modal = (d) => {
    pop(d);
    name("");
  };
  const close = () => pop(null);
  function toast(s) {
    say(s);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => say(""), 2300);
  }
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast("已复制");
      const d = document.querySelector("dialog[open]");
      if (d) {
        d.dataset.copied = "已复制";
        setTimeout(() => delete d.dataset.copied, 1700);
      }
    } catch {
      edit(text);
      modal("copy");
    }
  };
  const search = () => {
    enter(q);
    modal("search");
  };
  function view(w) {
    close();
    location.hash = "work=" + w.id;
    show(w.id);
  }
  function dismiss() {
    if (pathId) {
      location.assign("/");
      return;
    }
    history.replaceState(
      null,
      "",
      location.pathname +
        (page === 5
          ? "#studio=" + encodeURIComponent(studio)
          : origin
            ? "#origin=" + encodeURIComponent(origin)
            : ""),
    );
    show(null);
  }
  function go(i) {
    if (sixPage || pathId || section) {
      location.assign(
        [
          "/",
          "/library",
          "/lab",
          "/boards",
          "/saved",
          "/#studio=all",
          "/#studio=refs",
        ][i],
      );
      return;
    }
    lic("");
    dismiss();
    history.replaceState(null, "", location.pathname);
    close();
    setPage(i === 6 ? 5 : i);
    if (i === 6) {
      setStudio("refs");
      history.replaceState(null, "", "#studio=refs");
    }
    if (i === 5) {
      setStudio("all");
      history.replaceState(null, "", "#studio=all");
    }
    setOrigin("");
    categorize("全部");
    sort("全部");
    type("");
    more(32);
    expand(false);
    tune(null);
    reset((v) => v + 1);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    let active = true;
    const stateData = member
      ? all("state")
      : Promise.resolve(
          JSON.parse(localStorage.getItem("studio-guest") || "{}"),
        );
    Promise.all([all("catalog"), all("repos"), stateData])
      .then(([works, sources, data]) => {
        if (!active) return;
        const score = (w) =>
          w.community ? -1 : ({"seven-ink-club":3.5,"seven-orbit":7.5,"seven-decision-inbox":9.5,"seven-layer-stack":5.5})[w.id]??(order.includes(w.id) ? order.indexOf(w.id) : w.seven?90:100);
        load(works.sort((a, b) => score(a) - score(b)));
        store(sources);
        owner.current = member?.id;
        remember({
          likes: [],
          ...data,
          boards: data.boards?.length ? data.boards : [board("我的灵感")],
        });
      })
      .catch(() => fail("暂时无法载入作品，请刷新后重试。"));
    return () => {
      active = false;
    };
  }, [member?.id]);
  useEffect(() => {
    const sync = () => {
      show(urlId());
      const viewKey = new URLSearchParams(location.hash.slice(1)).get("studio");
      if (viewKey) {
        setStudio(viewKey);
        setPage(5);
      }
      const v = new URLSearchParams(location.hash.slice(1)).get("origin");
      if (v) {
        setOrigin(v);
        setIndustry("");
        setProvider("");
        setMulti(false);
        categorize("全部");
        sort("全部");
        setPage(1);
        more(32);
      }
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    document.body.style.overflow = detail || dialog ? "hidden" : "";
    const key = (e) => {
      if (e.key === "Escape") {
        if (dialog) {
          if (dialog === "compare") pick([]);
          close();
        } else if (detail) dismiss();
        else pick([]);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search();
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [dialog, detail, q]);
  if (!user) return <div className="empty">{error || "Design Studio"}</div>;
  const index = Object.fromEntries(items.map((w) => [w.id, w])),
    w = index[detail];
  const { likes, boards } = user,
    b = boards.find((v) => v.id === chosen) || boards[0];
  function save(diff) {
    if (owner.current !== member?.id) return toast("正在切换账户，请稍后重试");
    const next = { ...user, ...diff };
    remember(next);
    if (!member) {
      localStorage.setItem("studio-guest", JSON.stringify(next));
      return;
    }
    pending = pending
      .then(() =>
        fetch("/api/state", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "X-Studio-User": member.id,
          },
          body: JSON.stringify(next),
          keepalive: JSON.stringify(next).length < 12000,
        }),
      )
      .then((r) => {
        if (!r.ok) throw Error();
      })
      .catch(() => fail("保存失败，请检查登录状态并重试。"));
  }
  const update = (v) =>
    save({ boards: boards.map((t) => (t.id === v.id ? v : t)) });
  const like = (w) => {
    const on = likes.includes(w.id);
    save({ likes: on ? likes.filter((k) => k !== w.id) : [w.id, ...likes] });
    toast(on ? "已取消收藏" : "已加入我的收藏");
  };
  const add = (w) => modal({ add: w });
  const insert = (v, w) => ({
    ...v,
    items: [...v.items, { id: w.id, role: roles[0], note: "" }],
  });
  function create(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    if (dialog === "rename") {
      update({ ...b, name: newName.trim() });
    } else {
      const v = board(newName.trim());
      choose(v.id);
      save({ boards: [...boards, dialog.add ? insert(v, dialog.add) : v] });
      toast("已创建「" + v.name + "」");
    }
    close();
  }
  function compare(w) {
    if (pair.includes(w.id)) {
      pick(pair.filter((k) => k !== w.id));
      return;
    }
    if (!pair.length) {
      pick([w.id]);
      dismiss();
      toast("已选第一件，再选一件进行对比");
    } else {
      pick([pair[0], w.id]);
      modal("compare");
    }
  }
  const ctx = {
    social,
    index,
    likes,
    like,
    add,
    pair,
    compare,
    view,
    copy,
    paused: !!detail || !!dialog || hidden,
    blocked: !auto,
  };
  const sections = {
    projects: "全部项目",
    websites: "品牌官网",
    commercial: "商业网站",
    systems: "业务系统",
  };
  const inProjects = Object.hasOwn(sections, origin);
  const projectList = items.filter(
    (x) => x.project && (origin === "projects" || x.group === origin),
  );
  const list = (
    page === 4 ? likes.map((k) => index[k]).filter(Boolean) : items
  ).filter(
    (x) =>
      (!license || classify(x) === license) &&
      (cat === "全部" ||
        x.category === cat ||
        (cat === "动态设计" && x.period)) &&
      (!origin ||
        (origin === "*"
          ? x.origin
          : origin === "new"
            ? x.vault && !x.project && x.round !== 3
            : inProjects
              ? x.project &&
                (origin === "projects" || x.group === origin) &&
                (!industry || industry === x.industry) &&
                (!provider || provider === x.provider) &&
                (!multi || x.pages > 1)
              : x.origin === origin)) &&
      (kind === "全部" || x.kind === kind) &&
      match(x, q),
  );
  const groups = Object.entries(
    Object.groupBy(
      items.filter((x) => x.origin),
      (x) => x.origin,
    ),
  ).sort(([a], [b]) => a.localeCompare(b));
  function selectOrigin(value) {
    setOrigin(value);
    setIndustry("");
    setProvider("");
    setMulti(false);
    expand(false);
    more(32);
    type("");
    categorize("全部");
    sort("全部");
    if (page === 0) {
      setPage(1);
      window.scrollTo(0, 0);
    }
    history.replaceState(
      null,
      "",
      location.pathname + (value ? "#origin=" + encodeURIComponent(value) : ""),
    );
  }
  const results = items.filter((x) => match(x, draft));
  const lab = (p) => {
    if (section) {
      location.assign("/lab?preset=" + encodeURIComponent(p));
      return;
    }
    go(2);
    tune(p);
  };
  return (
    <>
      <DeskHost />
      <Header
        {...{
          page: page === 5 && studio.startsWith("refs") ? 6 : page,
          go,
          search,
          q,
        }}
        open={() => modal("user")}
      />
      {page === 0 && <Hero ctx={ctx} paused={ctx.paused} />}
      {page === 2 ? (
        <iframe
          key={labKey}
          className="lab"
          src={"/lab/index.html" + (preset != null ? "?preset=" + preset : "")}
          title="Motion Playground 3.0"
        />
      ) : (
        <main key={page === 5 && studio.startsWith("refs") ? 6 : page}>
          {page === 7 ? (
            <Community {...{ ctx, items }} />
          ) : page === 5 ? (
            <StudioFour
              {...{ ctx, items, studio, auto, togglePreview }}
              switchTab={(key) => {
                setStudio(key);
                history.replaceState(
                  null,
                  "",
                  "#studio=" + encodeURIComponent(key),
                );
              }}
            />
          ) : page === 3 ? (
            <Boards
              {...{ ctx, b, update, boards, choose, go }}
              create={() => modal("new")}
              rename={() => {
                modal("rename");
                name(b.name);
              }}
              remove={() => modal("remove")}
              openBrief={() => {
                edit(brief(b, index));
                modal("brief");
              }}
            />
          ) : (
            <>
              <div className="sectionTitle">
                <h2>
                  {tx(
                    page === 0
                      ? "精选作品"
                      : page === 4
                        ? "我的收藏"
                        : q
                          ? "搜索结果"
                          : inProjects
                            ? "整站与系统"
                            : "作品库",
                  )}
                  {page !== 0 && <small>{list.length}</small>}
                </h2>
                {page === 0 ? (
                  <div className="quick6"><a href="/workshop">{tx("设计工坊")} ↗</a>
                    <a href="/rank">
                      <Flame size={16} />
                      {tx("热门排行")}
                    </a>
                    <a href="/community">
                      <UsersRound size={16} />
                      {tx("设计社区")}
                    </a>
                    <button onClick={() => go(1)}>
                      {tx("查看全部")} <ArrowUpRight size={16} />
                    </button>
                  </div>
                ) : (
                  !!repos.length && (
                    <button onClick={() => modal("repos")}>
                      <Archive size={17} />
                      {tx("源码档案")}
                    </button>
                  )
                )}
              </div>
              {page === 1 && groups.length > 0 && (
                <div className="originbar" aria-label="原作筛选">
                  <button
                    aria-pressed={!origin}
                    onClick={() => selectOrigin("")}
                  >
                    {tx("全部作品")}
                  </button>
                  <button
                    aria-pressed={inProjects}
                    onClick={() => selectOrigin("projects")}
                  >
                    {tx("整站与系统")}{" "}
                    <b>{items.filter((x) => x.project).length}</b>
                  </button>
                  <button
                    aria-pressed={origin === "*"}
                    onClick={() => selectOrigin("*")}
                  >
                    {tx("精选来源")}{" "}
                    <b>{items.filter((x) => x.origin).length}</b>
                  </button>
                  <button
                    aria-pressed={origin === "new"}
                    onClick={() => selectOrigin("new")}
                  >
                    {tx("动态实录")}{" "}
                    <b>
                      {
                        items.filter(
                          (x) => x.vault && !x.project && x.round !== 3,
                        ).length
                      }
                    </b>
                  </button>
                  <span />
                  {inProjects ? (
                    <select
                      aria-label="按项目来源筛选"
                      value={provider}
                      onChange={(e) => {
                        setProvider(e.target.value);
                        setIndustry("");
                        more(32);
                      }}
                    >
                      <option value="">全部来源</option>
                      {Object.entries(
                        Object.groupBy(projectList, (x) => x.provider),
                      )
                        .sort((a, b) => b[1].length - a[1].length)
                        .map(([name, v]) => (
                          <option key={name} value={name}>
                            {name} · {v.length}
                          </option>
                        ))}
                    </select>
                  ) : (
                    <button
                      className="source-link"
                      onClick={() => modal("manifest")}
                    >
                      {tx("来源清单")} <b>{manifests.length}</b>
                    </button>
                  )}
                  {inProjects ? (
                    <select
                      aria-label="按行业筛选"
                      value={industry}
                      onChange={(e) => {
                        setIndustry(e.target.value);
                        more(32);
                      }}
                    >
                      <option value="">全部行业</option>
                      {Object.entries(
                        Object.groupBy(
                          projectList.filter(
                            (x) => !provider || x.provider === provider,
                          ),
                          (x) => x.industry,
                        ),
                      )
                        .sort((a, b) => b[1].length - a[1].length)
                        .map(([k, v]) => (
                          <option key={k} value={k}>
                            {tx(k)} · {v.length}
                          </option>
                        ))}
                    </select>
                  ) : (
                    <select
                      aria-label="按来源筛选"
                      value={["*", "new", ""].includes(origin) ? "" : origin}
                      onChange={(e) => selectOrigin(e.target.value)}
                    >
                      <option value="">{tx("按来源浏览")}</option>
                      {groups.map(([name, a]) => (
                        <option key={name} value={name}>
                          {name} · {a.length}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}
              <div
                className={inProjects ? "filters project-filters" : "filters"}
              >
                <div className="chips">
                  {inProjects
                    ? Object.entries(sections).map(([key, label]) => (
                        <button
                          key={key}
                          className={
                            "chip " + (origin === key ? "selected" : "")
                          }
                          onClick={() => selectOrigin(key)}
                        >
                          {tx(label)} ·{" "}
                          {
                            items.filter(
                              (x) =>
                                x.project &&
                                (key === "projects" || x.group === key),
                            ).length
                          }
                        </button>
                      ))
                    : tabs
                        .slice(0, page === 0 && !filter ? 7 : tabs.length)
                        .map((t) => (
                          <button
                            key={t}
                            onClick={() => {
                              categorize(t);
                              more(32);
                            }}
                            className={"chip " + (cat === t ? "selected" : "")}
                          >
                            {tx(t)}
                          </button>
                        ))}
                </div>
                <ReelControl active={auto} onClick={togglePreview} />
                <LicensePicker
                  value={license}
                  set={(x) => {
                    lic(x);
                    more(32);
                  }}
                />
                {inProjects ? (
                  <button
                    aria-pressed={multi}
                    className={multi ? "active" : ""}
                    onClick={() => {
                      setMulti(!multi);
                      more(32);
                    }}
                  >
                    <SlidersHorizontal size={18} />
                    仅多页
                  </button>
                ) : (
                  <button
                    onClick={() => expand(!filter)}
                    className={filter || kind !== "全部" ? "active" : ""}
                  >
                    <SlidersHorizontal size={20} />
                    {tx("筛选")}
                  </button>
                )}
              </div>
              {!inProjects && filter && (
                <div className="refine">
                  <span>{tx("预览方式")}</span>
                  {["全部", ...new Set(items.map((w) => w.kind))].map((n) => (
                    <button
                      key={n}
                      onClick={() => {
                        sort(n);
                        more(32);
                      }}
                      className={kind === n ? "active" : ""}
                    >
                      {tx(n)}
                    </button>
                  ))}
                </div>
              )}
              {(q ||
                kind !== "全部" ||
                (page === 0 && !filter && !tabs.slice(0, 7).includes(cat))) && (
                <button
                  className="clear"
                  onClick={() => {
                    type("");
                    sort("全部");
                    categorize("全部");
                  }}
                >
                  {tx(
                    [q, kind === "全部" ? "" : kind, cat === "全部" ? "" : cat]
                      .filter(Boolean)
                      .join(" · "),
                  )}{" "}
                  <X size={15} />
                </button>
              )}
              {list.length ? (
                <div className="grid">
                  {list.slice(0, max).map((v) => (
                    <Card key={v.id} w={v} ctx={ctx} />
                  ))}
                </div>
              ) : (
                <Empty
                  msg={
                    page === 4 && !likes.length
                      ? "点击作品上的书签，就能在这里找到它。"
                      : "没有符合当前条件的作品。"
                  }
                  go={go}
                />
              )}
              {list.length > max && (
                <div className="load">
                  <button className="chip" onClick={() => more(max + 32)}>
                    {tx("加载更多")} <ChevronDown size={17} />
                  </button>
                </div>
              )}
            </>
          )}
          <footer>
            <span>Design Studio　/　{tx("开源设计分享站")}　9.2</span>
            <a href="/community">{tx("社区")}</a>
            <a href="/skills">{tx("设计师 Skill")}</a>
            <a href="/policy">{tx("隐私与版权")}</a>
            <a href="/report">{tx("版权反馈")}</a>
            <button onClick={() => modal("about")}>{tx("关于与版权")}</button>
            {!!repos.length && (
              <button onClick={() => modal("repos")}>{tx("源码档案")}</button>
            )}
            {!window.studioConfig?.portable && (
              <a
                href="/reference.html#library"
                target="_blank"
                rel="noreferrer"
              >
                {tx("共享参考库")} ↗
              </a>
            )}
          </footer>
        </main>
      )}
      {pair.length > 0 && !dialog && !w && (
        <div className="tray">
          <Columns2 size={18} />
          {index[pair[0]]?.title}
          <span>请再选择一件</span>
          <Btn icon={X} name="清除对比" onClick={() => pick([])} />
        </div>
      )}
      {w && <Detail key={w.id} {...{ w, ctx, lab }} close={dismiss} />}
      {detail && !w && (
        <Modal name="未找到该作品" close={dismiss}>
          <button className="chip" onClick={() => go(1)}>
            {tx("浏览作品库")}
          </button>
        </Modal>
      )}
      {dialog === "manifest" && (
        <OriginList {...{ close, selectOrigin, copy }} />
      )}
      {dialog === "search" && (
        <Modal name="搜索作品" close={close}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (section) {
                location.assign(
                  "/library?q=" + encodeURIComponent(draft.trim()),
                );
                return;
              }
              go(1);
              type(draft.trim());
            }}
          >
            <input
              autoFocus
              value={draft}
              onChange={(e) => enter(e.target.value)}
              placeholder="按名称、领域、技术或作者搜索"
            />
            <button className="see" type="submit">
              {tx("查看全部")} {results.length} 项结果 <ArrowRight size={17} />
            </button>
          </form>
          <div className="results">
            {results.slice(0, 8).map((v) => (
              <button key={v.id} onClick={() => view(v)}>
                {v.period ? <Film small w={v} /> : <img src={thumb(v)} />}
                {v.title}
                <small>{v.category}</small>
              </button>
            ))}
          </div>
        </Modal>
      )}
      {dialog === "user" && member && (
        <Modal name="我的账户" close={close}>
          <div className="accountIdentity">
            <b className="memberIcon">
              {member?.name.slice(0, 1).toUpperCase()}
            </b>
            <div>
              <strong>{member?.name}</strong>
              <small>
                {tx(
                  { local: "站内账号", github: "GitHub", google: "Google" }[
                    member?.provider
                  ],
                )}{" "}
                {tx("· 收藏和灵感板已关联此账号")}
              </small>
            </div>
          </div>
          <div className="options">
            {[
              ["我的主页", "", () => location.assign("/profile")],
              [
                "我的投稿",
                social.mine.length,
                () => location.assign("/submit"),
              ],
              ["账户设置", "", () => location.assign("/settings")],
              ...(social.admin
                ? [["审核中心", "", () => location.assign("/admin")]]
                : []),
              ["作品库", items.length, () => go(1)],

              ["我的收藏", likes.length, () => go(4)],
              ["灵感板", boards.length, () => go(3)],
              ...(repos.length
                ? [["源码档案", repos.length, () => modal("repos")]]
                : []),
              [
                "导出个人数据",
                "JSON",
                () =>
                  api6("export")
                    .then((extra) =>
                      download(
                        "design-studio.json",
                        JSON.stringify({ ...user, community: extra }, null, 2),
                      ),
                    )
                    .catch((e) => toast(e.message)),
              ],
              ["退出登录", "", logout],
            ].map(([k, v, fn]) => (
              <button key={k} onClick={fn}>
                {tx(k)}
                <span>{tx(v)} ↗</span>
              </button>
            ))}
          </div>
        </Modal>
      )}
      {dialog === "about" && (
        <Modal name="关于与版权" close={close}>
          <p className="public-note">
            在这里探索真实的界面、网站与动效。点击作品查看原作者、参考页面、源站与许可依据。
          </p>
          <p className="public-note">
            开源项目遵循各自的许可。品牌、截图、视频和字体的权利归各自权利人。登录不会改变使用范围。待核实的内容仅供查找出处。
          </p>
          <p className="public-note">
            游客的收藏保存在当前浏览器。登录后使用独立的账户空间。第三方登录只用于识别账号并显示名称。
          </p>
          <button
            className="chip"
            hidden={!repos.length}
            onClick={() => modal("repos")}
          >
            浏览项目仓库 ↗
          </button>
        </Modal>
      )}
      {dialog === "repos" && (
        <Sources
          {...{ repos, ctx, close, items }}
          inspect={(name) => {
            go(1);
            type("仓库 · " + name);
          }}
        />
      )}
      {(dialog?.add || dialog === "new" || dialog === "rename") && (
        <Modal
          name={
            dialog.add
              ? "加入灵感板"
              : dialog === "new"
                ? "新建灵感板"
                : "重命名"
          }
          close={close}
        >
          {dialog.add && (
            <div className="options">
              {boards.map((v) => {
                const has = v.items.some((item) => item.id === dialog.add.id);
                return (
                  <button
                    disabled={has}
                    key={v.id}
                    onClick={() => {
                      update(insert(v, dialog.add));
                      choose(v.id);
                      close();
                      toast("已加入「" + v.name + "」");
                    }}
                  >
                    {v.name}
                    {has ? <Check size={17} /> : <Plus size={17} />}
                  </button>
                );
              })}
            </div>
          )}
          <form className="line" onSubmit={create}>
            <input
              autoFocus
              maxLength={40}
              placeholder="灵感板名称"
              value={newName}
              onChange={(e) => name(e.target.value)}
            />
            <button className="primary" disabled={!newName.trim()}>
              {tx(
                dialog.add ? "新建并加入" : dialog === "new" ? "创建" : "保存",
              )}
            </button>
          </form>
        </Modal>
      )}
      {dialog === "remove" && (
        <Modal name="删除灵感板" close={close}>
          <p>删除「{b.name}」和其中的笔记？作品与收藏会保留。</p>
          <button
            className="chip"
            onClick={() => {
              save({ boards: boards.filter((v) => v.id !== b.id) });
              choose("");
              close();
            }}
          >
            确认删除
          </button>
        </Modal>
      )}
      {(dialog === "brief" || dialog === "copy") && (
        <Modal
          big
          name={dialog === "brief" ? "设计简报" : "手动复制"}
          close={close}
        >
          <textarea
            className="brief"
            value={copyText}
            onChange={(e) => edit(e.target.value)}
          />
          <div className="line">
            <button className="chip" onClick={() => copy(copyText)}>
              <Copy size={17} />
              复制
            </button>
            <button
              className="primary"
              onClick={async () => {
                if (await requireLogin("登录后下载设计简报"))
                  download(b.name + ".md", copyText);
              }}
            >
              <Download size={17} />
              下载 Markdown
            </button>
          </div>
        </Modal>
      )}
      {dialog === "compare" && (
        <div className="overlay compare">
          <div className="toolbar">
            <Btn
              icon={X}
              name="结束对比"
              onClick={() => {
                close();
                pick([]);
              }}
            />
            <strong>{tx("作品对比")}</strong>
            <button onClick={() => pick([...pair].reverse())}>
              {tx("交换位置")}
            </button>
          </div>
          <div className="duo">
            {pair
              .filter((id) => index[id])
              .map((id) => (
                <section key={id}>
                  <button
                    onClick={() => {
                      pick([]);
                      view(index[id]);
                    }}
                  >
                    {index[id].title} ↗
                  </button>
                  <Attribution mini author={false} item={index[id]} />
                  <Frame w={index[id]} />
                </section>
              ))}
          </div>
        </div>
      )}
      {(notice || error) && (
        <div className="toast" role="status">
          {error || notice}
        </div>
      )}
    </>
  );
}
