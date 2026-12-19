import { classify, licenseGroups } from "./license.mjs";
import { tx } from "./locale";
import { useAccount } from "./Account";
import { Attribution, creditText } from "./Attribution";
import Originals, { OriginalFilter } from "./Originals";
import { openCode, api, read } from "./Workbench";
import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Copy,
  Download,
  Search,
  ChevronDown,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";
import { Card } from "./Preview";
import { ReelControl, PreviewReel, vaultMedia } from "./Motion";
import "./four.css";
const groups = {
  all: "精选",
  scroll: "滚动官网",
  nav: "导航交互",
  cta: "商业转化",
  bg: "动态背景",
  gl: "着色器转场",
  components: "界面动效",
  styles: "设计风格",
  refs: "原作馆",
};
const scope = {
  scroll: "整站动效",
  nav: "导航",
  cta: "转化区块",
  bg: "动态背景",
  gl: "转场",
  components: "组件",
  styles: "设计风格",
  systems: "系统界面",
};
const match = (a, q) =>
  q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((t) => a.join(" ").toLowerCase().includes(t));
const contrast = (c) => {
  let [r, g, b] = c
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((v) =>
      v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4),
    );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
function tokens(s) {
  const cs = s.colors.filter((c) => /^#[0-9a-f]{6}$/i.test(c)),
    sort = [...cs].sort((a, b) => contrast(a) - contrast(b)),
    bg =
      s.bg ||
      (/dark|black|night|midnight|obsidian|navy|charcoal|noir/i.test(s.category)
        ? sort[0]
        : sort.at(-1)),
    dark = contrast(bg) < 0.35;
  let ink = dark ? sort.at(-1) : sort[0];
  if (
    (Math.max(contrast(ink), contrast(bg)) + 0.05) /
      (Math.min(contrast(ink), contrast(bg)) + 0.05) <
    4.5
  )
    ink = dark ? "#ffffff" : "#111111";
  const accent = s.accent || cs[0],
    radius = s.shape?.cards || "12px";
  return {
    ink,
    bg,
    accent,
    radius,
    action: contrast(accent) > 0.18 ? "#111111" : "#ffffff",
  };
}
function download(name, content) {
  let a = document.createElement("a");
  let url = URL.createObjectURL(
    new Blob([content], { type: "text/plain;charset=utf-8" }),
  );
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function Styles({ list, limit, ctx, id, pick, paused, original }) {
  const { requireLogin } = useAccount();
  const s = list.find((x) => x.ref === id) || list[0],
    [layout, setLayout] = useState(0),
    [count, inc] = useState(0);
  if (!s) return <div className="empty">没有符合条件的风格</div>;
  const t = tokens(s),
    values = { ...s.shape, ...s.type },
    fields = Object.entries(values).slice(0, 14),
    mode = ["品牌官网", "商业产品", "任务系统"][layout];
  const vars = Object.entries(t)
    .map(([k, v]) => "  --" + k + ": " + v + ";")
    .join("\n");
  const doc = [
    "# " + s.title + " · " + mode + " 设计草案",
    "",
    ...creditText(s).map((t) => "- " + t),
    "- 许可　" + s.license,
    s.rights?.licenseURL || "",
    "以下为风格样板的色彩角色与布局建议。需要根据品牌、字体授权和对比度复核。",
    "",
    "## 样板变量",
    "",
    ":root {",
    vars,
    "}",
    "",
    "## 来源参数",
    ...fields.map(([k, v]) => "- " + k + " " + v),
    s.font ? "字体参考 " + s.font : "",
    "",
    "## 页面结构",
    [
      "主标题、价值主张、作品证据、联系入口",
      "商品视觉、价格、规格、加入购物车和反馈",
      "侧栏、任务列表、筛选、详情和撤销",
    ][layout],
    "移动端收起次级导航。关键任务可键盘访问，低动效模式停用装饰动画。",
  ].join("\n");
  const style = Object.fromEntries(
    Object.entries(t).map(([k, v]) => ["--" + k, v]),
  );
  style["--display"] =
    Math.min(92, Math.max(38, Number(s.type?.display) || 72)) + "px";
  style["--pace"] = s.shape?.["Element gap"] || "14px";
  return (
    <>
      <div className="ds-sheet">
        <section
          className={"ds-mock layout" + layout + (paused ? " still" : "")}
          style={style}
          key={s.ref + "-" + layout}
        >
          <div className="mock-bar">
            <b>◈　Orbit</b>
            <span>
              {
                [
                  "Studio　 Work　 Journal",
                  "Objects　 Series 04",
                  "Projects　 /　 Workspace",
                ][layout]
              }
            </span>
            <span>↗</span>
          </div>
          {layout !== 2 ? (
            <>
              <div className="ds-sculpture">
                {Array.from({ length: 23 }, (_, i) => (
                  <i key={i} style={{ "--i": i }} />
                ))}
              </div>
              <div className="mock-type">
                <small>{layout ? "OBJECT 04 / 12" : "ORBIT®　—　STUDIO"}</small>
                <strong>
                  {layout ? "Loop 04" : "Form in"}
                  <br />
                  {layout ? "Edition" : "motion."}
                </strong>
                <button
                  onClick={() => (layout ? inc((x) => x + 1) : setLayout(1))}
                >
                  {layout
                    ? count
                      ? "In bag · " + count
                      : "Add to bag"
                    : "View collection"}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </>
          ) : (
            <div className="mock-list">
              <strong>Workspace</strong>
              {["Design review", "Prototype", "Usability test", "Handoff"].map(
                (n, i) => (
                  <button onClick={() => inc((c) => c ^ (1 << i))} key={n}>
                    <span>{count & (1 << i) ? "✓" : "○"}</span>
                    {tx(n)}
                    <em>{count & (1 << i) ? "Done" : "Open"}</em>
                  </button>
                ),
              )}
            </div>
          )}
        </section>
        <div className="ds-tokens">
          <div className="ds-row">
            <span>{s.site} · 本地样板</span>
          </div>
          <h3>{s.title}</h3>
          <Attribution item={s} author={false} />
          <div className="ds-switch">
            {["品牌官网", "商业产品", "任务系统"].map((n, i) => (
              <button
                key={i}
                aria-pressed={layout === i}
                onClick={() => {
                  setLayout(i);
                  inc(0);
                }}
              >
                {tx(n)}
              </button>
            ))}
          </div>
          <div className="ds-swatches">
            {s.colors.slice(0, 9).map((c) => (
              <button
                aria-label={"复制 " + c}
                title={c}
                onClick={() => ctx.copy(c)}
                key={c}
                style={{ background: c }}
              />
            ))}
          </div>
          <div className="ds-metrics">
            <span>画布 {t.bg}</span>
            <span>强调 {t.accent}</span>
            <span>圆角 {t.radius}</span>
            <span>标题 {style["--display"]}</span>
          </div>
          <div className="ds-row">
            <button
              className="ds-primary"
              onClick={async () => {
                if (await requireLogin("登录后下载设计说明"))
                  download("DESIGN.md", doc);
              }}
            >
              <Download size={15} />
              生成 DESIGN.md
            </button>
            <button
              onClick={async () => {
                if (await requireLogin("登录后复制 CSS"))
                  ctx.copy(":root {\n" + vars + "\n}");
              }}
            >
              <Copy size={15} />
              CSS
            </button>
            {s.site === "Refero Styles" && (
              <button onClick={() => original(s.ref)}>查看原作</button>
            )}
            <button onClick={() => openCode("style-" + s.ref)}>
              查看文件与下载
            </button>
          </div>
          <p>
            原作参数用于配色和排版。页面为原创交互样板，缺失参数使用默认值。
          </p>
        </div>
      </div>
      <div className="ds-palettes">
        {list.slice(0, limit).map((o) => (
          <button
            key={o.ref}
            aria-pressed={o.ref === s.ref}
            onClick={() => {
              pick(o.ref);
              document
                .querySelector(".ds-sheet")
                ?.scrollIntoView({ block: "start" });
            }}
          >
            <div>
              {o.colors.slice(0, 7).map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </div>
            <strong>{o.title}</strong>
            <small>{o.site}</small>
          </button>
        ))}
      </div>
    </>
  );
}
export default function StudioFour({
  items,
  ctx,
  studio,
  switchTab,
  auto,
  togglePreview,
}) {
  const [key, ref] = studio.split(":"),
    tab = Object.hasOwn(groups, key) ? key : "all";
  const [data, setData] = useState(null),
    [err, error] = useState(""),
    [q, query] = useState(""),
    [source, choose] = useState(""),
    [license, chooseLicense] = useState(""),
    [limit, more] = useState(24),
    [mode, filter] = useState(""),
    [group, select] = useState(""),
    [slide, change] = useState(0);
  useEffect(() => {
    fetch("/api/styles")
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(async (styles) => {
        const d = { styles };
        try {
          d.references = await read(api + "/references");
        } catch {
          d.references = [];
          error("原作目录暂不可用");
        }
        setData(d);
      })
      .catch(() => error("风格资料暂不可用"));
  }, []);
  const work = useMemo(() => items.filter((w) => w.round === 3), [items]);
  const hero = [
    "orb",
    "prism",
    "aurora",
    "liquidchrome",
    "balatro",
    "lightpillar",
  ]
    .map((n) => work.find((w) => w.id === "ds4-bg-" + n))
    .filter(Boolean);
  const focus = hero[slide % hero.length] || work[0];
  const special = tab === "styles" || tab === "refs";
  const base =
    tab === "styles"
      ? data?.styles || []
      : tab === "refs"
        ? data?.references || []
        : tab === "all"
          ? work
          : work.filter((x) => x.group === tab);
  let filtered = base.filter(
    (x) =>
      (!license || classify(x) === license) &&
      (tab !== "refs" ||
        ((!mode || (mode === "video" ? x.medium === "video" : x[mode])) &&
          (!group || (x.site === "Scrolltide" && x.group === group)))) &&
      (!source || source === (x.site || x.provider)) &&
      match(
        [
          x.title,
          x.tags,
          x.website,
          x.site,
          x.provider,
          x.category,
          x.kind,
          x.topic,
          x.access,
          x.catalog,
          x.url,
          scope[x.group],
        ],
        q,
      ),
  );
  if (tab === "all" && !q && !source && !license) {
    const pools = Object.values(Object.groupBy(work, (x) => x.group));
    filtered = [];
    for (let i = 0; filtered.length < work.length; i++)
      for (let row of pools) if (row[i]) filtered.push(row[i]);
  }
  const switchTo = (k) => {
    filter("");
    select("");
    switchTab(k);
    query("");
    choose("");
    more(24);
  };
  return (
    <div className="ds-four">
      {tab === "all" && focus && (
        <div className="ds-show">
          <PreviewReel
            key={focus.id}
            w={focus}
            paused={ctx.paused}
            blocked={ctx.blocked}
            hover={false}
          />
          <div>
            <h1>动态设计馆</h1>
            <p>从网站叙事到实时着色器，探索 {work.length} 个本地动态案例。</p>
            <button className="ds-primary" onClick={() => ctx.view(focus)}>
              {tx("体验")} {focus.title}
              <ArrowUpRight size={17} />
            </button>
          </div>
          <section>
            <button
              aria-label="上一件精选"
              onClick={() => change((x) => x + hero.length - 1)}
            >
              <ArrowLeft size={17} />
            </button>
            {(slide % hero.length) + 1} / {hero.length}
            <button
              aria-label="下一件精选"
              onClick={() => change((x) => x + 1)}
            >
              <ArrowRight size={17} />
            </button>
          </section>
        </div>
      )}
      <div className="ds-cats">
        {Object.entries(groups).map(([k, label]) => (
          <button key={k} aria-pressed={tab === k} onClick={() => switchTo(k)}>
            {tx(label)}
          </button>
        ))}
      </div>
      <div className="ds-rail">
        <h2>
          {tx(tab === "all" ? "全部动态案例" : groups[tab])}{" "}
          <small>{filtered.length}</small>
        </h2>
        <div className="ds-row">
          <label>
            <Search size={15} />
            <input
              type="search"
              aria-label="馆内搜索"
              placeholder={tx("搜索作品、作者或品牌")}
              value={q}
              onChange={(e) => {
                query(e.target.value);
                more(24);
              }}
            />
          </label>
          <select
            aria-label="设计馆来源"
            value={source}
            onChange={(e) => {
              select("");
              choose(e.target.value);
              more(24);
            }}
          >
            <option value="">全部来源</option>
            {[...new Set(base.map((x) => x.site || x.provider))].map((n) => (
              <option key={n} value={n}>
                {tx(n)}
              </option>
            ))}
          </select>
          <select
            aria-label={tx("开源许可")}
            value={license}
            onChange={(e) => {
              chooseLicense(e.target.value);
              more(24);
            }}
          >
            <option value="">{tx("全部许可")}</option>
            {Object.entries(licenseGroups).map(([k, v]) => (
              <option key={k} value={k}>
                {tx(v)}
              </option>
            ))}
          </select>
          {<ReelControl active={auto} onClick={togglePreview} />}
        </div>
      </div>
      {tab === "refs" && (
        <OriginalFilter
          mode={mode}
          group={group}
          source={source}
          filter={(k) => {
            filter(k);
            more(24);
          }}
          select={(k) => {
            select(k);
            more(24);
          }}
        />
      )}
      {special && (!data || (tab === "refs" && err)) ? (
        <p>{err || "正在载入资料…"}</p>
      ) : !filtered.length ? (
        <div className="empty">没有符合条件的记录</div>
      ) : tab === "refs" ? (
        <Originals
          rows={filtered.slice(0, limit)}
          all={data.references}
          selected={ref}
          pick={(id) => switchTab(id ? "refs:" + id : "refs")}
          style={(id) => switchTo("styles:" + id)}
          paused={!auto}
        />
      ) : tab === "styles" ? (
        <Styles
          list={filtered}
          ctx={ctx}
          limit={limit}
          id={ref}
          paused={ctx.blocked || ctx.paused}
          original={(id) => switchTo("refs:" + id)}
          pick={(id) => switchTab("styles:" + id)}
        />
      ) : (
        <div className="grid">
          {filtered.slice(0, limit).map((w) => (
            <Card key={w.id} w={w} ctx={ctx} />
          ))}
        </div>
      )}
      {limit < filtered.length && (
        <div className="more">
          <button className="chip" onClick={() => more((x) => x + 32)}>
            {tx("加载更多")} <ChevronDown size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
