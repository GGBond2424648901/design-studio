import {brandTheme} from "./brands.mjs";
import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LayoutDashboard,
  Palette,
  ListChecks,
  ScanSearch,
  History,
  Library,
  Plus,
  Check,
  Search,
  ArrowUpRight,
  X,
  ArrowUpLeft,
  Save,
  Shuffle,
  Download,
  Copy,
  ChevronRight,
  Bookmark,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useEnglish, tx } from "./locale";
import { useReduced, useVisible, vaultMedia } from "./Motion";
import {
  layouts,
  types,
  axes,
  evaluate,
  matches,
  archive,
  compare,
  report,
  tokens,
  themeLink,
} from "./design9.mjs";
import guides from "./guides.json";
import k from "./knowledge9.json";
import { Planner, ReviewLab, Lessons, Monitor, record } from "./ReviewLab";
import { BookOpen, PanelsTopLeft } from "lucide-react";
import Workshop from "./Workshop";
import "./atelier.css";
import { BoardScan, useImages, VisualHeader, VisualRow } from "./VisualCompare";
import "./studio91.css";
import { Sync, SyncNote, useDeskData } from "./Sync";
import { validDocument } from "./workspace.mjs";
const { themes, rules, notices } = k;
const source = (id) => guides.find((g) => g.key === id);
const BrandDocs = React.lazy(() => import("./BrandDocs"));
const Refinement = React.lazy(() => import("./Refinement"));
const Proposals = React.lazy(()=>import("./Proposals"));
const tabs = [
  ["", "设计情绪板", "Moodboard", LayoutDashboard],
  ["proposals","方案对比","Proposals",PanelsTopLeft],
  ["themes", "品牌主题库", "Themes", Palette],
  ["ux", "UX 规范中心", "UX library", ListChecks],
  ["review", "设计评审中心", "Review", ScanSearch],
  ["lessons", "设计经验", "Lessons", BookOpen],
  ["history", "设计历史", "History", History],
  ["tools", "来源与工具", "Sources & tools", Library],
];
const path = (id) => "#workshop" + (id ? "/" + id : "");
const active = () => location.hash.startsWith("#workshop/themes/docs") ? "themes" : tabs.find((t) => path(t[0]) === location.hash)?.[0] || "";
const genre = {
  editorial: ["编辑出版", "Editorial"],
  playful: ["活力趣味", "Playful"],
  atmospheric: ["氛围叙事", "Atmospheric"],
  "modern-minimal": ["现代极简", "Minimal"],
};
const severities = {
  Critical: ["严重", "Critical"],
  High: ["高", "High"],
  Medium: ["中", "Medium"],
  Low: ["低", "Low"],
};
const names = {
  references: ["相同作品", "Shared work"],
  theme: ["主题", "Theme"],
  tone: ["明暗", "Tone"],
  display: ["字体", "Typeface"],
  layout: ["构图", "Layout"],
};
const choose = (values, en) =>
  Object.fromEntries(Object.entries(values).map(([key, a]) => [key, a[+en]]));
function Init(ids, en) {
  return {
    name: ids.length ? "Forma" : "",
    type: "brand",
    target: en ? "Home" : "首页",
    brief: "",
    direction: "",
    layout: "spread",
    theme: "editorial",
    refs: ids,
    notes: {},
    rules: [],
    answers: {},
    ratings: {},
    memo: "",
  };
}
function Action({ icon: Icon, label, ...props }) {
  return (
    <button type="button" title={label} aria-label={label} {...props}>
      <Icon size={16} />
    </button>
  );
}
function Field({
  name,
  value,
  set,
  options,
  area = false,
  placeholder,
  max = 120,
}) {
  const Tag = options ? "select" : area ? "textarea" : "input";
  return (
    <label className="aField">
      {name}
      <Tag
        value={value}
        aria-label={name || options?.[""]}
        onChange={(e) => set(e.target.value)}
        maxLength={max}
        placeholder={placeholder}
        rows={3}
      >
        {options
          ? Object.entries(options).map(([val, text]) => (
              <option key={val} value={val}>
                {text}
              </option>
            ))
          : undefined}
      </Tag>
    </label>
  );
}
function Finder({ value, set, placeholder }) {
  return (
    <label className="aFinder">
      <Search size={17} />
      <input
        type="search"
        value={value}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </label>
  );
}
function Link({ url, children }) {
  return /^https?:\/\//.test(url || "") ? (
    <a href={url} target="_blank" rel="noreferrer">
      {children} ↗
    </a>
  ) : (
    <span>{children}</span>
  );
}
function Credit({ g, l, url }) {
  return (
    <div className="aCredit">
      <span>{g.author || l("作者待核实", "Unverified creator")}</span>
      <Link url={url || g.reference}>{l("参考链接", "Reference")}</Link>
      <Link url={g.site}>{l("源站", "Origin")}</Link>
      <Link url={g.licenseURL}>
        {g.license || l("许可待核实", "Unverified license")}
      </Link>
      {g.notice && <Link url={g.notice}>NOTICE</Link>}
    </div>
  );
}
function credit(w) {
  const r = w.rights || {},
    c = w.credits || {};
  return {
    id: w.id,
    name: w.title,
    author: r.author || c.by || w.author || "待核实",
    site: r.site || c.site || w.site || "待核实",
    reference: r.reference || c.reference || w.ref || w.url || "待核实",
    license: r.license || w.license || "待核实",
    licenseURL: r.licenseURL || w.proof,
  };
}
const MotionArt = React.lazy(() =>
  import("./Viewer8").then((m) => ({ default: m.Art })),
);
function Preview({ w, online, paused = false }) {
  const r = useRef(),
    seen = useVisible(r),
    low = useReduced(),
    [failed, F] = useState(false);
  const cover = online
    ? w.cover
    : w.cover ||
      (w.previewReady === false || w.period
        ? null
        : (w.vault ? vaultMedia : "") + "/gallery/" + w.id + ".webp");
  const clip = online
    ? w.clip?.endsWith(".mp4")
      ? w.clip
      : null
    : ["forma", "sonic", "helix", "quantix", "lumen"].includes(w.id)
      ? "/reels/" + w.id + ".mp4"
      : null;
  return (
    <span ref={r} className="aMedia">
      {online && w.params ? (
        <React.Suspense fallback={null}>
          <MotionArt w={w} small paused={paused || low || !seen} />
        </React.Suspense>
      ) : !failed && cover ? (
        <img
          src={
            online &&
            w.level === "scroll" &&
            w.clip?.endsWith(".webp") &&
            seen &&
            !paused &&
            !low
              ? w.clip
              : cover
          }
          className={
            online && w.level === "scroll" && w.clip && seen && !paused && !low
              ? "aScrolling"
              : undefined
          }
          loading="lazy"
          onError={() => F(true)}
          alt=""
        />
      ) : (
        <span>{w.origin || w.title}</span>
      )}
      {clip && seen && !low && !paused && (
        <video src={clip} muted loop autoPlay playsInline preload="none" />
      )}
    </span>
  );
}
function Poster({ t, title }) {
  const style = Object.fromEntries(
    Object.entries(t.vars).map(([n, s]) => ["--" + n, s]),
  );
  return (
    <span className={"aPoster " + t.genre} style={style}>
      <span className="aFolio">
        <span>{t.name}</span>
        <span>{t.dark ? "◐" : "◑"}</span>
      </span>
      <span className="aMotif" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <strong
        title={title || t.name}
        style={{
          "--type-size":
            Math.max(
              7,
              Math.min(
                22,
                150 /
                  Math.max(
                    1,
                    Array.from(title || t.name).reduce(
                      (n, c) => n + (c.codePointAt(0) > 255 ? 1.7 : 1),
                      0,
                    ),
                  ),
              ),
            ) + "cqw",
        }}
      >
        {title || t.name}
      </strong>
      <span className="aFolio">
        <span>{t.display.face}</span>
        <ArrowUpRight size={19} />
      </span>
    </span>
  );
}
function Swatches({ t }) {
  return (
    <span className="aPaint">
      {["paper", "paper-2", "muted", "ink", "accent", "accent-2"].map((n) => (
        <i
          key={n}
          title={t.vars["color-" + n]}
          style={{ background: t.vars["color-" + n] }}
        />
      ))}
    </span>
  );
}
function Mood({ a }) {
  const { d, set, l, en, t, items, index, ctx, online, edit, flash } = a;
  const [q, Q] = useState(""),
    [only, B] = useState(false),
    [page, N] = useState(12),
    [stop, P] = useState(false);
  const likes = new Set(ctx.likes || []);
  const found = items.filter(
    (w) =>
      (!only || likes.has(w.id)) &&
      (!q ||
        matches(
          [w.title, w.id, w.author, w.category, w.origin, tx(w.category)],
          q,
        )),
  );
  const visible = d.refs.map((id) => index.get(id)).filter(Boolean);
  function pin(id) {
    if (d.refs.includes(id)) {
      const notes = { ...d.notes };
      delete notes[id];
      set({ refs: d.refs.filter((r) => r !== id), notes });
      return;
    }
    if (d.refs.length >= 9) {
      flash(
        l(
          "最多选择 9 件，请先移除一件",
          "Remove one reference first (limit 9)",
        ),
      );
      return;
    }
    set({ refs: [...d.refs, id] });
    flash(l("已加入情绪板", "Pinned to moodboard"));
  }
  function suggest() {
    const desired = {
      brand: /官网|品牌|建筑|website/i,
      shop: /商业|电商|餐饮|commerce/i,
      system: /系统|数据|dashboard/i,
      ai: /AI|聊天|代理/i,
      ios: /移动|交互|mobile/i,
    }[d.type];
    const pool = items.filter(
      (w) =>
        !d.refs.includes(w.id) &&
        (online ? w.cover : w.previewReady !== false && !w.period),
    );
    const ordered = pool
      .filter((w) => desired.test([w.title, w.category, w.kind].join(" ")))
      .concat(pool);
    const ids = [...new Set(ordered.map((w) => w.id))];
    const offset =
      ids.length > 9
        ? Math.floor(Math.random() * Math.min(ids.length - 3, 18))
        : 0;
    const picks = ids.slice(offset, offset + 3);
    if (!picks.length) {
      flash(l("没有更多带图作品", "No more illustrated work"));
      return;
    }
    if (
      Object.values(d.notes).some(Boolean) &&
      !confirm(
        l(
          "替换当前参考与笔记？可先保存版本。",
          "Replace references and notes? Save a version first if needed.",
        ),
      )
    )
      return;
    set({
      refs: picks,
      notes: {},
      layout:
        Object.keys(layouts)[(Object.keys(layouts).indexOf(d.layout) + 1) % 4],
    });
  }
  const go = (w) =>
    online
      ? ctx.view(w)
      : window.open("/#work=" + encodeURIComponent(w.id), "_blank", "noopener");
  return (
    <>
      <div className="aRow">
        <div className="aLead">
          <h2>{d.name || l("未命名", "Untitled")}</h2>
          <small>
            {l("参考作品", "References")}　{visible.length} / 9
          </small>
        </div>
        <div className="aBtns">
          {
            <Action
              icon={stop ? Play : Pause}
              label={l("播放或暂停预览", "Play or pause previews")}
              aria-pressed={stop}
              onClick={() => P(!stop)}
            />
          }
          <button onClick={suggest}>
            <Shuffle size={15} />
            {l("换组参考", "New mix")}
          </button>
          <a
            className="aPrimary"
            href="#board-picker"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("board-picker")
                .scrollIntoView({ block: "start" });
              document
                .querySelector("#board-picker input")
                .focus({ preventScroll: true });
            }}
          >
            <Plus size={16} />
            {l("添加作品", "Add work")}
          </a>
        </div>
      </div>
      <div className="aSplit">
        <div>
          <div className={"aCollage " + d.layout}>
            {d.refs.map((id, i) => {
              const w = index.get(id);
              return (
                <article className="aShot" key={id}>
                  {w ? (
                    <button className="aLook" onClick={() => go(w)}>
                      <Preview
                        w={w}
                        online={online}
                        paused={stop || ctx.paused}
                      />
                      <span className="aCaption">
                        <span>{w.title}</span>
                        <ArrowUpRight size={17} />
                      </span>
                    </button>
                  ) : (
                    <span>{l("作品暂不可用", "Unavailable")}</span>
                  )}
                  <div className="aOps">
                    {i > 0 && (
                      <Action
                        label={l("设为主图", "Make primary")}
                        icon={ArrowUpLeft}
                        onClick={() =>
                          set({ refs: [id, ...d.refs.filter((v) => v !== id)] })
                        }
                      />
                    )}
                    <Action
                      label={l("移除参考", "Remove")}
                      icon={X}
                      onClick={() => pin(id)}
                    />
                  </div>
                </article>
              );
            })}
            <a
              href={path("themes")}
              className="aSpecimen"
              title={l("更换主题", "Change theme")}
            >
              <Poster t={t} title={d.name} />
            </a>
            {!visible.length && (
              <button className="aEmpty" onClick={suggest}>
                <Plus size={20} />
                {l("推荐一组参考", "Suggest references")}
              </button>
            )}
          </div>
          <div className="aStrip">
            <Swatches t={t} />
            <span>
              {t.name}　/　{t.display.face}
            </span>
            <a href={path("themes")}>
              {l("更换主题", "Change theme")} <ChevronRight size={15} />
            </a>
          </div>
        </div>
        <div className="aBrief">
          <div className="aRow">
            <b>{l("项目简报", "Project brief")}</b>
            <button className="aBare" onClick={a.reset}>
              <Plus size={15} />
              {l("新项目", "New project")}
            </button>
          </div>
          <Field
            name={l("项目名称", "Project name")}
            max={48}
            {...edit("name")}
          />
          <div className="aPair">
            <Field
              name={l("项目类型", "Product")}
              options={choose(types, en)}
              {...edit("type")}
            />
            <Field
              name={l("构图", "Layout")}
              options={choose(layouts, en)}
              {...edit("layout")}
            />
          </div>
          <Field
            name={l("目标用户与任务", "Audience & task")}
            area
            max={480}
            placeholder={l(
              "谁来使用？希望他们完成什么？",
              "Who is this for? What should they accomplish?",
            )}
            {...edit("brief")}
          />
          <Field
            name={l("视觉方向", "Art direction")}
            max={260}
            placeholder={l(
              "例如，建筑年鉴、自然光、留白",
              "e.g. Monographs, natural light, space",
            )}
            {...edit("direction")}
          />
          <a className="aNext" href={path("proposals")}>{l("对比三套提案","Compare proposals")} <ChevronRight size={16}/></a>
          <a className="aNext" href={path("review")}>
            {l("开始设计评审", "Start review")}
            <ChevronRight size={15} />
          </a>
        </div>
      </div>
      <Planner a={a} />
      <BoardScan a={a} />
      {!!visible.length && (
        <details className="aFold">
          <summary>
            {l("逐件记录灵感与查看出处", "Reference notes & attribution")} ·{" "}
            {visible.length}
          </summary>
          {visible.map((w) => (
            <div key={w.id} className="aNote">
              <div>
                <b>{w.title}</b>
                <Credit l={l} g={credit(w)} />
              </div>
              <Field
                name={l("借鉴点", "What to borrow")}
                max={300}
                value={d.notes[w.id] || ""}
                set={(v) => set({ notes: { ...d.notes, [w.id]: v } })}
                placeholder={l(
                  "记录构图、节奏或交互细节",
                  "Describe a specific design decision",
                )}
              />
            </div>
          ))}
        </details>
      )}
      <div id="board-picker" className="aRow">
        <h2>
          {l("从作品库选取", "Browse references")} <small>{found.length}</small>
        </h2>
        <div className="aBtns">
          <Finder
            value={q}
            set={(v) => {
              Q(v);
              N(12);
            }}
            placeholder={l("搜索作品或作者", "Work or creator")}
          />
          <button aria-pressed={only} onClick={() => B(!only)}>
            <Bookmark size={15} />
            {l("收藏", "Saved")}
          </button>
        </div>
      </div>
      <div className="aChoices">
        {found.slice(0, page).map((w) => (
          <button
            key={w.id}
            onClick={() => pin(w.id)}
            aria-pressed={d.refs.includes(w.id)}
          >
            <Preview w={w} online={online} paused />
            <span>{w.title}</span>
            {d.refs.includes(w.id) ? <Check size={16} /> : <Plus size={16} />}
          </button>
        ))}
      </div>
      {!found.length && (
        <p>
          {l(
            "没有匹配的作品，请更换关键词或关闭收藏筛选。",
            "No matches. Change your query or saved filter.",
          )}
        </p>
      )}
      {page < found.length && (
        <button className="aMore" onClick={() => N(page + 24)}>
          {l("显示更多", "Show more")}
        </button>
      )}
    </>
  );
}
function Themes({a}) {
 const {l}=a
 const [docs,open]=useState(()=>location.hash.startsWith(path('themes/docs')))
 useEffect(()=>{
   const sync=()=>open(location.hash.startsWith(path('themes/docs')))
   window.addEventListener("hashchange",sync)
   return ()=>window.removeEventListener("hashchange",sync)
 },[])
 return <>
   <div className="aBtns" style={{marginBlock:"4px 20px"}}>
     <a className={docs?"":"aPrimary"} aria-current={docs?undefined:'page'} href={path("themes")}><Palette size={15}/>{l("可用主题","Themes")}</a>
     <a className={docs?"aPrimary":""} aria-current={docs?'page':undefined} href={path("themes/docs")}><BookOpen size={15}/>{l("品牌试穿","Brand playground")} · 134</a>
   </div>
   {docs?<React.Suspense fallback={<p role="status">{l("加载品牌研究…","Loading studies…")}</p>}><BrandDocs a={a}/></React.Suspense>:<BrandThemes a={a}/>}
 </>
}

function BrandThemes({ a }) {
  const { d, l, en, t, set, deliver } = a,
    [q, Q] = useState(""),
    [group, G] = useState(""),
    [mode, M] = useState(""),
    [sample, H] = useState(d.name);
  const found = themes.filter(
    (x) =>
      (!group || x.genre === group) &&
      (!mode || x.dark === (mode === "dark")) &&
      matches([x.name, x.keywords, x.display, genre[x.genre]], q),
  );
  const g = source("hallmark"),
    url = themeLink(g, t),
    css = tokens(t, notices[0], url);
  return (
    <>
      <div className="aRow">
        <h2>
          {l("品牌主题", "Brand themes")} <small>{found.length} / 50</small>
        </h2>
        <div className="aBtns">
          <Finder
            value={q}
            set={Q}
            placeholder={l("主题、字体、关键词", "Theme, typeface or keyword")}
          />
          <Field
            name=""
            options={{ "": l("全部风格", "All genres"), ...choose(genre, en) }}
            value={group}
            set={G}
          />
          <Field
            name=""
            options={{
              "": l("全部明暗", "All modes"),
              dark: l("深色", "Dark"),
              light: l("浅色", "Light"),
            }}
            value={mode}
            set={M}
          />
        </div>
      </div>
      <div className="aSplit aThemeSplit">
        <div className="aThemes">
          {found.map((x) => (
            <button
              key={x.slug}
              onClick={() => {
                const brands={...d.brands};delete brands[d.concept];set({ theme: x.slug,brands });
                a.flash(l("已应用至情绪板 · ", "Applied to board · ") + x.name);
              }}
              aria-pressed={x.slug === t.slug}
            >
              <Poster t={x} title={sample} />
              <span className="aThemeName">
                {x.name}
                <small>{genre[x.genre][+en]}</small>
                {x === t && <Check size={16} />}
              </span>
              <Swatches t={x} />
            </button>
          ))}
          {!found.length && (
            <p>{l("请调整筛选条件", "Try different filters")}</p>
          )}
        </div>
        <div className="aBrief aSticky">
          <div className="aRow">
            <h2>{t.name}</h2>
            <a href={path("")}>{l("查看情绪板", "View board")} ↗</a>
          </div>
          <Field
            name={l("预览文字", "Specimen text")}
            value={sample}
            set={H}
            max={40}
          />
          <p>
            {l(
              "点选即应用到当前情绪板。未安装的字型使用系统后备字体。",
              "Selection updates the board. Missing fonts use system fallbacks.",
            )}
          </p>
          <details className="aPalette">
            <summary>{l("查看色值", "Palette values")}</summary>
            <div className="aValues">
              {Object.entries(t.vars)
                .filter(([n]) => n.startsWith("color"))
                .map(([n, v]) => (
                  <div key={n}>
                    <i style={{ background: v }} />
                    {n.slice(6)}
                    <code>{v}</code>
                  </div>
                ))}
            </div>
          </details>
          <Swatches t={t} />
          <div className="aBtns">
            <button className="aPrimary" onClick={() => deliver(css)}>
              <Copy size={15} />
              {l("复制 CSS", "Copy CSS")}
            </button>
            <button onClick={() => deliver(css, t.slug + ".css")}>
              <Download size={15} /> CSS
            </button>
          </div>
          <Credit l={l} g={g} url={url} />
          <details>
            <summary>{l("变量和许可", "Tokens & license")}</summary>
            <pre>{css}</pre>
          </details>
        </div>
      </div>
    </>
  );
}
function UX({ a }) {
  const { d, l, en, set } = a,
    [q, Q] = useState(""),
    [sev, S] = useState(""),
    [p, P] = useState(""),
    [cat, C] = useState(""),
    [chosen, A] = useState(false);
  const found = rules.filter(
    (x) =>
      (!chosen || d.rules.includes(x.id)) &&
      (!sev || sev === x.severity) &&
      (!p || x.platform === "All" || x.platform === p) &&
      (!cat || x.category === cat) &&
      matches(x, q),
  );
  return (
    <>
      <div className="aRow">
        <h2>
          {l("体验规范", "UX guidelines")} <small>{found.length} / 141</small>
        </h2>
        <div className="aBtns">
          <button aria-pressed={chosen} onClick={() => A(!chosen)}>
            {l("已选", "Selected")} · {d.rules.length}
          </button>
          <a className="aPrimary" href={path("review")}>
            {l("前往评审", "Review")} ↗
          </a>
        </div>
      </div>
      <div className="aFilters">
        <Finder
          value={q}
          set={Q}
          placeholder={l("搜索操作、情境或代码", "Action, context or code")}
        />
        <Field
          name=""
          value={sev}
          set={S}
          options={{
            "": l("所有风险", "Any severity"),
            ...choose(severities, en),
          }}
        />
        <Field
          name=""
          value={p}
          set={P}
          options={{
            "": l("所有平台", "All platforms"),
            Web: "Web",
            Mobile: "Mobile",
            VisionOS: "VisionOS",
          }}
        />
        <Field
          name=""
          value={cat}
          set={C}
          options={{
            "": l("所有分类", "All categories"),
            ...Object.fromEntries(
              [...new Set(rules.map((x) => x.category))]
                .sort()
                .map((x) => [x, x]),
            ),
          }}
        />
      </div>
      <Credit l={l} g={source("promax")} />
      {!found.length && (
        <p>
          {l(
            "当前无匹配规则，试试其他筛选条件。",
            "No matches. Adjust the filters.",
          )}
        </p>
      )}
      {found.map((x) => {
        const on = d.rules.includes(x.id);
        return (
          <div className="aRule" key={x.id}>
            <details>
              <summary>
                <span className={"aSeverity " + x.severity}>
                  {severities[x.severity][+en]}
                </span>
                <span>
                  {en ? x.name : x.zh}
                  <small>
                    UX {String(x.id).padStart(3, "0")}　/　{x.category}　/　
                    {x.platform}
                  </small>
                </span>
                <ChevronRight size={16} />
              </summary>
              <p>{x.why}</p>
              <div className="aPair">
                {[
                  ["do", "good", l("建议", "Do")],
                  ["avoid", "bad", l("避免", "Avoid")],
                ].map(([key, k, label]) => (
                  <div key={key}>
                    <b>{label}</b>
                    <p>{x[key]}</p>
                    <pre>{x[k]}</pre>
                  </div>
                ))}
              </div>
            </details>
            <button
              aria-pressed={on}
              onClick={() =>
                set({
                  rules: on
                    ? d.rules.filter((id) => id !== x.id)
                    : [...d.rules, x.id],
                })
              }
            >
              {on ? <Check size={16} /> : <Plus size={16} />}
              {on ? l("已加入", "Added") : l("加入评审", "Review")}
            </button>
          </div>
        );
      })}
    </>
  );
}
function Review({ a }) {
  const { d, l, en, set, edit, deliver, md } = a,
    [filter, F] = useState("");
  const { rows, failed, passed, skipped, remaining } = evaluate(d, rules);
  function mark(id, values) {
    set({ answers: { ...d.answers, [id]: { ...d.answers[id], ...values } } });
  }
  return (
    <>
      <div className="aRow">
        <h2>
          {l("设计评审", "Design review")}{" "}
          <small>
            {d.name} / {types[d.type][+en]}
          </small>
        </h2>
        <div className="aBtns">
          <button onClick={() => deliver(md())}>
            <Copy size={15} />
            {l("复制给 AI", "Copy for AI")}
          </button>
          <button
            className="aPrimary"
            onClick={() => deliver(md(), "review.md")}
          >
            <Download size={15} />
            {l("导出报告", "Export MD")}
          </button>
        </div>
      </div>
      <React.Suspense fallback={<p role="status">{l("正在打开精修工具…","Opening refinement tools…")}</p>}><Refinement a={a} record={record}/></React.Suspense>
      <ReviewLab a={a} />
      <div className="aSplit">
        <div>
          <div className="aBtns aReviewFilters">
            {[
              ["", l("全部", "All"), rows.length],
              ["pending", l("未检查", "Unchecked"), remaining],
              ["issue", l("待改", "Issues"), failed.length],
              ["pass", l("通过", "Passed"), passed.length],
              ["skip", l("不适用", "N/A"), skipped.length],
            ].map(([key, label, n]) => (
              <button
                key={key}
                aria-pressed={filter === key}
                onClick={() => F(key)}
              >
                {label} {n}
              </button>
            ))}
            <a href={path("ux")}>+ UX</a>
          </div>
          {rows
            .filter(
              (r) =>
                !filter || (d.answers[r.id]?.status || "pending") === filter,
            )
            .map((r) => {
              const v = d.answers[r.id] || {},
                g = source(r.key);
              return (
                <article className="aCheck" key={r.id}>
                  <div className="aRow">
                    <b>{r.title[+en]}</b>
                    <div className="aBtns">
                      {[
                        ["pass", "通过", "Pass"],
                        ["issue", "待改", "Issue"],
                        ["skip", "不适用", "N/A"],
                      ].map(([key, zh, eng]) => (
                        <button
                          key={key}
                          aria-pressed={v.status === key}
                          onClick={() =>
                            mark(r.id, { status: v.status === key ? "" : key })
                          }
                        >
                          {l(zh, eng)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p>{r.question[+en]}</p>
                  {v.status === "issue" && (
                    <div className="aBtns">
                      <button
                        onClick={() =>
                          record(
                            a,
                            r.title[+en] +
                              " · " +
                              (v.note?.trim() || r.question[+en]),
                          )
                        }
                      >
                        {l("记录到设计经验", "Record as lesson")}
                      </button>
                    </div>
                  )}
                  <input
                    aria-label={l("验证证据", "Evidence")}
                    value={v.note || ""}
                    maxLength={500}
                    onChange={(e) => mark(r.id, { note: e.target.value })}
                    placeholder={l(
                      "记录实测、问题与修复建议",
                      "Evidence, problem and proposed change",
                    )}
                  />
                  <details>
                    <summary>{g.name}</summary>
                    <Credit g={g} l={l} />
                  </details>
                </article>
              );
            })}
          {!rows.some(
            (r) => !filter || (d.answers[r.id]?.status || "pending") === filter,
          ) && <p>{l("此状态下暂无条目。", "No items in this state.")}</p>}
        </div>
        <div className="aBrief aSticky">
          <Field
            name={l("本次评审对象", "Review target")}
            {...edit("target")}
          />
          <progress max={rows.length} value={rows.length - remaining} />
          <span>
            {rows.length - remaining} / {rows.length}　{l("已检查", "reviewed")}
          </span>
          <b>{l("设计自评", "Self-assessment")}</b>
          {axes.map((x, i) => (
            <div className="aScale" key={i}>
              <span>{x[+en]}</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  aria-label={x[+en] + " " + n}
                  aria-pressed={d.ratings[i] === n}
                  onClick={() =>
                    set({
                      ratings: {
                        ...d.ratings,
                        [i]: d.ratings[i] === n ? 0 : n,
                      },
                    })
                  }
                >
                  {n}
                </button>
              ))}
            </div>
          ))}
          <Field
            name={l("结论与优先修复项", "Priorities & verdict")}
            {...edit("memo")}
            max={1400}
            area
          />
          <button onClick={a.save}>
            <Save size={15} />
            {l("保存评审版本", "Save review")}
          </button>
          <button
            onClick={() => {
              if (
                confirm(
                  l(
                    "先归档当前项目，再清空评审记录？",
                    "Archive this version and reset review?",
                  ),
                ) &&
                a.save()
              )
                set({ answers: {}, memo: "", target: "", ratings: {} });
            }}
          >
            {l("新一轮评审", "Start fresh review")}
          </button>
        </div>
      </div>
    </>
  );
}
function Past({ a }) {
  const {
    history,
    d,
    l,
    en,
    restore,
    save,
    remove,
    deliver,
    exportData,
    index,
  } = a;
  const [order, change] = useState("visual");
  const result = useImages(a, true);
  const visualScore = (h) => result.byTime?.get(h.time)?.match?.score ?? -1;
  const [limit, setLimit] = useState(12);
  const scores = history
    .map((h) => ({ ...h, ...compare(h.d, d, themes) }))
    .sort((a, b) =>
      order === "time"
        ? b.time - a.time
        : (order === "visual" ? visualScore(b) - visualScore(a) : 0) ||
          b.score - a.score ||
          b.time - a.time,
    );
  return (
    <>
      <div className="aRow">
        <h2>
          {l("历史去重", "Compare versions")} <small>{history.length}</small>
        </h2>
        <div className="aBtns">
          <button onClick={() => deliver(exportData(), "design-studio.json")}>
            <Download size={15} /> JSON
          </button>
          <button onClick={save}>
            <Save size={15} />
            {l("保存版本", "Save version")}
          </button>
        </div>
      </div>
      <VisualHeader a={a} result={result} order={order} change={change} />
      <details className="vHow91">
        <summary>
          {l("设计要素分如何计算", "How the design score works")}
        </summary>
        <p>
          {l(
            "作品重合度 40 分、构图 20 分、同主题 25 分（仅同风格 10 分）、字体 10 分、明暗 5 分。视觉分独立计算，只提示相似性。即使画面相同，笔记或评审不同仍可分别保留。",
            "Reference overlap 40, layout 20, theme 25 (same genre 10), typeface 10, tone 5. Visual matching is separate. Versions with distinct notes or reviews are retained.",
          )}
        </p>
      </details>
      {!scores.length && (
        <button className="aEmpty" onClick={save}>
          <Plus size={17} />
          {l(
            "存下第一版，修改后回来对比",
            "Save the first version to compare edits",
          )}
        </button>
      )}
      {scores.slice(0, limit).map((h) => (
        <article className="aHistory" key={h.time}>
          <VisualRow a={a} result={result} time={h.time} />
          <div>
            <div className="aRow">
              <b>
                {h.d.name} · {h.d.target}
              </b>
              <strong>
                {l("要素", "Design")}　{h.score} / 100
              </strong>
            </div>
            <small>
              {new Date(h.time).toLocaleString()}　/　{layouts[h.d.layout][+en]}
              　/　{h.d.theme}
            </small>
            <p>
              {Object.entries(h.parts)
                .map(([id, n]) => names[id][+en] + " +" + n)
                .join("　")}
            </p>
            <p>
              {h.identical
                ? l("与当前版本完全一致", "Identical draft")
                : h.score >= 75
                  ? l(
                      "设计要素重合度较高，可对照预览画面再决定是否保留。",
                      "Several design choices overlap. Compare the images before removing a version.",
                    )
                  : h.d.direction}
            </p>
            <details>
              <summary>
                {l("版本内容与共同参考", "Snapshot & shared work")}
              </summary>
              <p>
                {h.together
                  .map((id) => index.get(id)?.title || id)
                  .join(" / ") || "—"}
              </p>
              <pre>
                {
                  a
                    .md(h.d)
                    .split("## " + l("来源与许可", "Sources and licenses"))[0]
                }
              </pre>
            </details>
            <div className="aBtns">
              <button disabled={h.identical} onClick={() => restore(h.d)}>
                <RotateCcw size={14} />
                {l("恢复", "Restore")}
              </button>
              <button onClick={() => remove(h.time)}>
                {l("删除版本", "Delete")}
              </button>
            </div>
          </div>
        </article>
      ))}
      {scores.length > limit && (
        <button className="aMore" onClick={() => setLimit(limit + 12)}>
          {l("显示更多版本", "Show more versions")}
        </button>
      )}
    </>
  );
}
function Desk({ options, storeKey }) {
  const { ctx, items, offline: online, gate } = options;
  const en = useEnglish(),
    l = (zh, eng) => (en ? eng : zh);
  const index = useMemo(() => new Map(items.map((w) => [w.id, w])), [items]);
  const [tab, T] = useState(active),
    [message, M] = useState(""),
    timer = useRef(),
    [error, E] = useState(false);
  const { store, state } = useDeskData(
    options,
    storeKey,
    {
      d: Init(
        ["forma", "sonic", "helix"].filter((id) => index.has(id)),
        en,
      ),
      history: [],
    },
    themes,
  );
  const data = state.doc,
    { d, history } = data;
  const [resume, promptResume] = useState(() => {
    try {
      return (
        storeKey !== "ds9-studio-guest" &&
        !!localStorage.getItem("ds9-studio-guest")
      );
    } catch {
      return false;
    }
  });
  function importGuest() {
    try {
      const guest = JSON.parse(localStorage.getItem("ds9-studio-guest"));
      if (!validDocument(guest, themes))
        return flash(l("访客项目无法读取", "Invalid guest data"));
      let next = archive(history, d);
      for (const h of [...guest.history].reverse())
        next = archive(next, h.d, h.time);
      if (write({ d: guest.d, history: next })) {
        promptResume(false);
        localStorage.removeItem("ds9-studio-guest");
        flash(
          l(
            "已合并访客项目，保留原版本",
            "Guest project merged. Existing versions preserved.",
          ),
        );
      }
    } catch {
      E(true);
    }
  }
  useEffect(() => {
    try {
      if (state.phase === "reading") return;
      const id = sessionStorage.getItem("ds9-pin");
      if (!id || !index.has(id)) return;
      sessionStorage.removeItem("ds9-pin");
      if (!d.refs.includes(id) && d.refs.length >= 9) {
        flash(l("请先移除一件参考", "Remove a reference first"));
        return;
      }
      set({ refs: [id, ...d.refs.filter((v) => v !== id)] });
      flash(l("已设为主参考", "Pinned as primary reference"));
    } catch {}
  }, [state.phase === "reading"]);
  useEffect(() => {
    function sync() {
      if (location.hash.startsWith("#workshop")) {
        T(active());
        window.scrollTo(0, 0);
      }
    }
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      clearTimeout(timer.current);
    };
  }, []);
  function write(next) {
    return store.write(next);
  }
  function set(patch) {
    const latest = store.getSnapshot().doc;
    write({ ...latest, d: { ...latest.d, ...patch } });
  }
  useEffect(() => {
    M("");
  }, [en, tab]);
  function flash(msg) {
    M(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => M(""), 2800);
  }
  function save() {
    const next = archive(history, d);
    if (next === history) {
      flash(l("该版本已存在，未重复保存", "Version already saved"));
      return true;
    }
    if (write({ d, history: next })) {
      flash(l("版本已保存", "Version saved"));
      return true;
    }
    return false;
  }
  function restore(draft) {
    audit[1](null);
    runIndex[1](0);
    const next = archive(history, d);
    if (write({ d: draft, history: next })) {
      location.hash = path("");
      flash(l("原草稿已保存在历史中", "Previous draft saved to history"));
    }
  }
  async function deliver(content, file) {
    if (
      gate &&
      !(await gate(l("登录后复制或下载", "Sign in to copy or download")))
    )
      return;
    try {
      if (!file) {
        await navigator.clipboard.writeText(content);
        flash(l("已复制，含来源和许可", "Copied with credits"));
        return;
      }
      const url = URL.createObjectURL(
          new Blob([content], { type: file.endsWith('.zip')?'application/zip':'text/plain;charset=utf-8' }),
        ),
        a = document.createElement("a");
      a.href = url;
      a.download = file;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch {
      flash(l("请允许浏览器使用剪贴板", "Allow clipboard access"));
    }
  }
  const refs = (rows) =>
    rows
      .map((id) => index.get(id))
      .filter(Boolean)
      .map(credit);
  const audit = useState(null),
    runIndex = useState(0);
  const a = {
    audit,
    runIndex,
    ctx,
    d,
    set,
    items,
    index,
    online,
    l,
    en,
    flash,
    save,
    deliver,
    restore,
    history,
    t: brandTheme(tab==="themes"?null:d.brands?.[d.concept],themes.find((x) => x.slug === d.theme)),
    edit: (key) => ({ value: d[key], set: (v) => set({ [key]: v }) }),
    reset: () => restore(Init([], en)),
    remove: (time) => {
      if (confirm(l("删除此历史版本？", "Delete this snapshot?")))
        write({ d, history: history.filter((x) => x.time !== time) });
    },
    md: (draft = d) => report(draft, k, guides, refs(draft.refs), en),
    credits:refs,
    adopt(patch){const latest=store.getSnapshot().doc; const applied={...latest.d,...patch};if(write({...latest,d:applied,history:archive(archive(latest.history,latest.d),applied)})){flash(l("已应用方案并保存到设计历史","Applied and saved to history"));return true}return false},
    exportData: () =>
      JSON.stringify(
        {
          schema: 9,
          ...data,
          works: refs([
            ...new Set([...d.refs, ...history.flatMap((h) => h.d.refs)]),
          ]),
          guides,
          notices,
        },
        null,
        2,
      ),
  };
  const Panel =
    { themes: Themes, ux: UX, review: Review, lessons: Lessons, history: Past }[
      tab
    ] || Mood;
  return (
    <div className="aStudio">
      <div className="aRow aHeading">
        <h1>{l("设计工坊", "Design workshop")}</h1>
        <div className="aBtns">
          <a href="#workshop/themes/docs"><Palette size={15}/>{l("品牌试穿","Try styles")}</a><Sync
            store={store}
            state={state}
            l={l}
            online={online}
            login={ctx.login}
            configured={!!options.client}
          />
          <button onClick={save}>
            <Save size={15} />
            {l("保存版本", "Save version")}
          </button>
        </div>
      </div>
      <SyncNote store={store} state={state} l={l} />
      {resume && (
        <div className="aRow">
          <span>
            {l(
              "此浏览器有访客项目，合并后保留双方的历史版本。",
              "Guest work found. Merging keeps both histories.",
            )}
          </span>
          <div className="aBtns">
            <button onClick={importGuest}>
              {l("合并到当前账户", "Merge guest work")}
            </button>
            <button onClick={() => promptResume(false)}>
              {l("暂不合并", "Later")}
            </button>
          </div>
        </div>
      )}
      <div className="aNav">
        {tabs.map(([id, zh, eng, Icon]) => (
          <a
            key={id}
            href={path(id)}
            aria-current={tab === id ? "page" : undefined}
          >
            <Icon size={16} />
            <span className="wide92">{l(zh, eng)}</span>
            <span className="narrow92">
              {
                {
                  "": l("情绪板", "Board"),
                  proposals:l("方案","Ideas"), themes: l("主题", "Themes"),
                  ux: l("UX 规范", "UX"),
                  review: l("评审", "Review"),
                  history: l("历史", "History"),
                  lessons: l("经验", "Lessons"),
                  tools: l("来源与工具", "Sources"),
                }[id]
              }
            </span>
            {id === "history" && history.length > 0 && (
              <small>{history.length}</small>
            )}
          </a>
        ))}
      </div>
      {(error || state.storageError) && (
        <p role="alert">
          {l(
            "浏览器存储不足，当前更改无法保存。请导出后清理旧版本。",
            "Browser storage full. Export and remove older versions to save changes.",
          )}
        </p>
      )}
      {message && (
        <span className="aFlash" role="status">
          {message}
        </span>
      )}
      {tab==="proposals"? <React.Suspense fallback={<p role="status">{l("正在匹配参考…","Matching references…")}</p>}><Proposals a={a} Preview={Preview}/></React.Suspense> :tab === "tools" ? (
        <>
          <Monitor a={a} />
          <Workshop {...options} />
        </>
      ) : (
        <Panel a={a} />
      )}
      <details className="aFold">
        <summary>
          {l("设计方法、数据来源与许可", "Methods, sources & licenses")} ·{" "}
          {guides.length}
        </summary>
        {guides.map((g) => (
          <div className="aNote" key={g.key}>
            <b>{g.name}</b>
            <Credit g={g} l={l} />
          </div>
        ))}
        <pre>{notices.join("\n\n")}</pre>
      </details>
    </div>
  );
}
export default function Atelier(props) {
  const auth = props.ctx.cloud || props.ctx.social,
    user = auth.user;
  if (!props.items.length || !auth.ready) return <p>Design Studio…</p>;
  const key = "ds9-studio-" + (user?.id || user?.slug || "guest");
  return <Desk key={key} storeKey={key} options={props} />;
}
