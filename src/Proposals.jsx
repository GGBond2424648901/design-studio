import {AppliedStudy} from "./BrandStudio";
import React, { useState, useMemo, useDeferredValue } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Download,
  Copy,
  Search,
  Plus,
  Pause,
  Play,
  X,
  BookOpen,
} from "lucide-react";
import {
  motion,
  motionFor,
  glassSceneFor,
  channels,
  rights,
  generate,
  catalog,
  search,
  designFile,
  recommend,
} from "./concepts.mjs";
import { types } from "./design9.mjs";
import knowledge from "./knowledge9.json";
import guides from "./guides.json";
import raw from "./library93.json";
import "./proposals.css";
const pool = catalog(raw);
const origin = (id) => channels[id][0];
const scopes = Object.entries(channels);
const variable = (t) =>
  Object.fromEntries(
    Object.entries(t.vars).map(([key, value]) => ["--" + key, value]),
  );
function Sketch({ p, a, work, Preview, paused }) {
  const { d, l, en } = a;
  const title = d.name.trim() || l("新项目", "New project");
  const h = title.length > 26 ? title.slice(0, 24) + "…" : title;
  const caption = p.flow.split(" → ");
  return (
    <span
      aria-hidden="true"
      style={{
        ...variable(p.theme),
        "--sz":
          Math.min(
            11,
            85 /
              Math.max(
                5,
                Array.from(h).reduce(
                  (n, c) => n + (c.codePointAt(0) > 255 ? 1 : 0.57),
                  0,
                ),
              ),
          ) + "cqw",
      }}
      className={"draft93 " + p.id + (paused ? " held" : "")}
    >
      <span className="strip93">
        <b>◩　{p.letter} / 03</b>
        <span>{types[d.type][+en]}</span>
        <i>☰</i>
      </span>
      {p.id === "story" ? (
        <>
          <span className="art93">
            {work ? (
              <Preview online={a.online} w={work} paused={paused} />
            ) : (
              <i />
            )}
          </span>
          <span className="issue93">N° 01　 /　 {caption[0]}</span>
          <strong>{h}</strong>
          <span className="go93">{p.cta} ↗</span>
        </>
      ) : p.id === "scene" ? (
        <>
          <span className="planet93">
            {Array.from({ length: 20 }, (_, n) => (
              <i key={n} style={{ "--ring": n }} />
            ))}
          </span>
          <strong>{h}</strong>
          <span className="go93">{p.cta} ↗</span>
        </>
      ) : (
        <>
          <strong>{h}</strong>
          <span className="desk93">
            <span>
              {caption.slice(0, 3).map((x, i) => (
                <b key={i}>
                  {String(i + 1).padStart(2, "0")}　{x}
                </b>
              ))}
            </span>
            <span className="chart93">
              {[35, 49, 40, 62, 52, 81, 66, 90, 99].map((n, i) => (
                <i
                  key={i}
                  style={{ height: n + "%", animationDelay: i * 90 + "ms" }}
                />
              ))}
            </span>
          </span>
          <span className="go93">{p.cta} →</span>
        </>
      )}
    </span>
  );
}
function Credit({ x, a }) {
  const { l, en } = a,
    r = rights(x, en);
  return (
    <div className="pBy">
      <span>{r.author}</span>
      <a href={x.url} target="_blank" rel="noreferrer">
        {l("参考", "Reference")} ↗
      </a>
      {x.site ? (
        <a href={x.site} target="_blank" rel="noreferrer">
          {l("源站", "Origin")} ↗
        </a>
      ) : (
        <span>{l("源站待核实", "Site unverified")}</span>
      )}
      {r.source && (
        <a href={r.source} target="_blank" rel="noreferrer">
          {l("网站仓库", "Site repo")} ↗
        </a>
      )}
      {r.proof ? (
        <a href={r.proof} target="_blank" rel="noreferrer">
          {r.license} ↗
        </a>
      ) : (
        <span>{r.license}</span>
      )}
    </div>
  );
}
function Matches({ a, p }) {
  const { l, en, set, d, flash } = a;
  const [site, choose] = useState(""),
    [q, Q] = useState(""),
    [limit, N] = useState(8);
  const query = useDeferredValue(q);
  const list = useMemo(
    () => search(pool, d, p.id, site, query),
    [d, p.id, site, query],
  );
  const selected = d.picks?.[p.id] || [];
  function toggle(x) {
    const included = selected.includes(x.url);
    if (!included && selected.length >= 4)
      return flash(
        l(
          "每套最多固定四个来源。请先取消一项。",
          "Unpin an item first. Each proposal holds four pins.",
        ),
      );
    set({
      picks: {
        ...d.picks,
        [p.id]: included
          ? selected.filter((y) => y !== x.url)
          : [x.url, ...selected],
      },
    });
  }
  const link = (r, pinned = false) => {
    const { x, hits } = r,
      included = selected.includes(x.url);
    return (
      <article className="match93" key={x.url}>
        <div className="top93">
          <div>
            <small>
              {origin(x.key)}　/　{channels[x.key][en ? 3 : 2]}
            </small>
            <h3>{x.name}</h3>
          </div>
          <button
            className="pin93"
            aria-label={
              (included ? l("取消固定", "Unpin") : l("固定", "Pin")) +
              " " +
              x.name
            }
            aria-pressed={included}
            onClick={() => toggle(x)}
          >
            {included ? <Check size={15} /> : <Plus size={15} />}
          </button>
        </div>
        {x.colors.length > 0 && (
          <div className="palette93">
            {x.colors.map((c, i) => (
              <i key={i} title={c} style={{ backgroundColor: c }} />
            ))}
          </div>
        )}
        <p>
          {included
            ? l("手动固定", "Pinned")
            : hits.length
              ? l("匹配", "Matched") + " · " + hits.join(" / ")
              : x.tags || l("同类参考", "Related")}
        </p>
        <Credit x={x} a={a} />
      </article>
    );
  };
  return (
    <>
      <div className="aRow matches93">
        <h2>
          {l("匹配参考", "Reference matches")}{" "}
          <small>
            {p.letter} · {l("已固定", "Pinned")} {selected.length}/4
          </small>
        </h2>
        <a className="jump93" href="#workshop">
          {l("调整简报", "Edit brief")} ↗
        </a>
      </div>
      <div className="refs93">{p.refs.map((r) => link(r, true))}</div>
      <details className="pSearch93">
        <summary>
          <Search size={17} />
          {l("搜索七站参考", "Search seven sources")} ·{" "}
          {pool.length.toLocaleString("en-US")}
        </summary>
        <p>
          {l(
            "这里只列出处与匹配依据。点击 + 固定到本方案，未固定的位置会按项目自动匹配。",
            "These are links and matching signals. Pin with + to override automatic matches for this proposal.",
          )}
        </p>
        <div className="pSearchBar">
          <select
            aria-label={l("来源", "Source")}
            value={site}
            onChange={(e) => {
              choose(e.target.value);
              N(8);
            }}
          >
            <option value="">{l("所有来源", "All sources")}</option>
            {scopes.map(([key, info]) => (
              <option key={key} value={key}>
                {info[0]} · {pool.filter((r) => r.key === key).length}
              </option>
            ))}
          </select>
          <input
            type="search"
            aria-label={l("搜索七站参考", "Search seven sources")}
            value={q}
            onChange={(e) => {
              Q(e.target.value);
              N(8);
            }}
            placeholder={l(
              "试试「科技」「注册」或项目名",
              "Try technology, signup or a brand",
            )}
          />
          <span>{list.length}</span>
        </div>
        <div className="refs93">{list.slice(0, limit).map((r) => link(r))}</div>
        {!list.length && (
          <p>
            {l(
              "没有匹配的链接，换个关键词或来源。",
              "No results. Try another phrase or source.",
            )}
          </p>
        )}
        {list.length > limit && (
          <button className="aMore" onClick={() => N(limit + 12)}>
            {l("显示更多", "More")}
          </button>
        )}
      </details>
    </>
  );
}
function matchesFor(d, items, online) {
  const wanted = {
    brand: /品牌|官网|建筑|portfolio|design studio/i,
    shop: /电商|商业|购物|store|product|commerce/i,
    system: /系统|管理|dashboard|admin|分析/i,
    ai: /AI 产品|代理|聊天|agent|chat|AffectUI/i,
    ios: /移动|mobile|ios|交互/i,
  }[d.type];
  const rows = items.filter(
    (w) =>
      w.level !== "reference" &&
      (w.cover || (!online && w.previewReady !== false && !w.period)),
  );
  const seen = new Set(),
    score = (w, i) => {
      const val = [w.title, w.category, w.origin, w.kind].join(" ");
      const word =
        [d.name, d.brief, d.direction]
          .join(" ")
          .toLowerCase()
          .match(/[a-z0-9]{3,}|[\u3400-\u9fff]{2,}/g) || [];
      const types = [
        /建筑|商业|官网|摄影|portfolio|editorial|studio/i,
        /3d|动态|创意|动画|shader|motion/i,
        /分析|系统|AI 产品|表格|操作|dashboard|admin/i,
      ];
      return (
        (wanted.test(val) ? 3 : 0) +
        (types[i].test(val) ? 10 : 0) +
        (word.some((x) => val.toLowerCase().includes(x)) ? 3 : 0) +
        (w.id === d.refs[i] && d.refs.length > 0 ? 3 : 0)
      );
    };
  return [0, 1, 2].map((i) => {
    const ranked = rows
      .map((w) => [w, score(w, i)])
      .sort((a, b) => b[1] - a[1]);
    const result = [];
    for (const [w] of ranked)
      if (
        !seen.has(w.id) &&
        !result.some((v) => v.origin && v.origin === w.origin)
      ) {
        result.push(w);
        seen.add(w.id);
        if (result.length === 2) break;
      }
    return result;
  });
}
export default function Proposals({ a, Preview }) {
  const { d, l, en, set, deliver, flash } = a;
  const [id, select] = useState(d.concept || ""),
    [paused, pause] = useState(false),
    [read, show] = useState(false);
  const draft = useDeferredValue(d);
  const options = useMemo(
    () => generate(draft, knowledge, pool, en),
    [draft, en],
  );
  const boards = useMemo(
    () => matchesFor(draft, a.items, a.online),
    [draft, a.items, a.online],
  );
  const pick = id || d.concept || recommend(draft),
    selected = options.find((x) => x.id === pick),
    busy = d !== draft;
  const md = useMemo(
    () =>
      designFile(
        draft,
        selected,
        knowledge,
        guides,
        a.credits([
          ...new Set([
            ...draft.refs,
            ...boards[options.indexOf(selected)].map((w) => w.id),
          ]),
        ]),
        en,
        a.history,
      ),
    [draft, selected, en, a.history, boards],
  );
  const chosen = motionFor(draft, pick),
    strip = React.useRef(null);
  React.useLayoutEffect(() => {
    const node = strip.current,
      child = node.querySelector(".selected");
    if (node.scrollWidth > node.clientWidth)
      node.scrollTo({
        left:
          child.getBoundingClientRect().left -
          node.getBoundingClientRect().left +
          node.scrollLeft -
          4,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  }, [pick]);
  function adopt() {
    const pins = selected.refs.map(({ x }) => x.url);
    const patch = {
      concept: pick,
      layout: selected.layout,
      theme: selected.theme.slug,
      picks: { ...d.picks, [pick]: pins },
    };
    a.adopt(patch);
  }
  const edit = (key, name, limit) => (
    <label className="aField">
      {name}
      <input
        maxLength={limit}
        value={d[key] || ""}
        onChange={(e) => set({ [key]: e.target.value })}
        placeholder={
          key === "cta"
            ? selected.cta
            : l("简述用户与目标", "Describe the user and goal")
        }
      />
    </label>
  );
  return (
    <section className="proposals93" aria-busy={busy}>
      <div className="aRow">
        <h2>{l("三套设计提案", "Three design directions")}</h2>
        <div className="aBtns">
          <button aria-pressed={paused} onClick={() => pause(!paused)}>
            {paused ? <Play size={15} /> : <Pause size={15} />}
            {paused ? l("播放", "Play") : l("暂停", "Pause")}
          </button>
          <button onClick={() => show(!read)} aria-expanded={read}>
            <BookOpen size={15} />
            DESIGN.md
          </button>
          <button
            className="aPrimary"
            disabled={busy}
            onClick={() => deliver(md, "DESIGN.md")}
          >
            <Download size={15} />
            {l("下载规范", "Download spec")}
          </button>
        </div>
      </div>
      <div className="inputs93">
        {edit("name", l("项目名称", "Project"), 48)}
        <label className="aField">
          {l("项目类型", "Product")}
          <select
            value={d.type}
            onChange={(e) => set({ type: e.target.value })}
          >
            {Object.entries(types).map(([k, v]) => (
              <option key={k} value={k}>
                {v[+en]}
              </option>
            ))}
          </select>
        </label>
        {edit("brief", l("目标用户与任务", "Audience and task"), 480)}
        {edit("cta", l("主行动", "Primary action"), 32)}
      </div>
      {read && (
        <div className="read93">
          <div className="aRow">
            <b>{selected.letter} · DESIGN.md</b>
            <div className="aBtns">
              <button disabled={busy} onClick={() => deliver(md)}>
                <Copy size={14} />
                {l("复制给 AI", "Copy for AI")}
              </button>
              <button
                aria-label={l("关闭", "Close")}
                onClick={() => show(false)}
              >
                <X size={15} />
              </button>
            </div>
          </div>
          <pre>{md}</pre>
        </div>
      )}
      <div className="jumpOptions93">
        {options.map((p) => (
          <button
            key={p.id}
            aria-pressed={pick === p.id}
            onClick={() => select(p.id)}
          >
            {p.letter} · {p.name}
          </button>
        ))}
      </div>
      <div className="compare93" ref={strip}>
        {options.map((p, i) => (
          <article
            key={p.id}
            className={"option93" + (pick === p.id ? " selected" : "")}
          >
            <button
              className="pick93"
              aria-pressed={pick === p.id}
              onClick={() => select(p.id)}
            >
              <Sketch
                p={p}
                a={a}
                work={boards[i][0]}
                Preview={Preview}
                paused={paused || a.ctx.paused}
              />
              <span className="top93">
                <b>
                  {p.letter}　{p.name}
                </b>
                {d.concept === p.id ? (
                  <em>
                    <Check size={12} />
                    {l("已采用", "Applied")}
                  </em>
                ) : p.recommended ? (
                  <em>{l("推荐", "Suggested")}</em>
                ) : (
                  <ArrowRight size={16} />
                )}
              </span>
              <span className="palette93">
                {["paper", "muted", "ink", "accent", "accent-2"].map((key) => (
                  <i
                    key={key}
                    style={{ backgroundColor: p.theme.vars["color-" + key] }}
                  />
                ))}
              </span>
              <span className="font93">
                {p.theme.name}　/　{p.theme.display.face}
              </span>
              <span className="flow93">{p.flow}</span>
            </button>
            {boards[i].length > 0 && (
              <div className="mini93">
                {boards[i].map((w) => (
                  <button
                    key={w.id}
                    onClick={() =>
                      a.online
                        ? a.ctx.view(w)
                        : window.open(
                            "/#work=" + encodeURIComponent(w.id),
                            "_blank",
                            "noopener",
                          )
                    }
                    title={w.title}
                  >
                    <span>
                      <Preview
                        w={w}
                        online={a.online}
                        paused={paused || a.ctx.paused}
                      />
                    </span>
                    <b>{w.title}</b>
                  </button>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      <AppliedStudy p={selected} a={a}/>
      <div className="rationale93">
        <div className="top93">
          <h3>
            {selected.letter}　{selected.name}
          </h3>
          <div className="aBtns">
            <button disabled={busy} onClick={adopt}>
              <Check size={15} />
              {l("采用并存档", "Apply & save")}
            </button>
            {glassSceneFor(draft) && (
              <a
                href={
                  (a.online ? "" : "/lab") +
                  "#lab/glass/" +
                  glassSceneFor(draft)
                }
              >
                {l("调试液态玻璃", "Try Liquid Glass")}{" "}
                <ArrowUpRight size={14} />
              </a>
            )}
            <a href="#workshop/review">
              {l("进入评审", "Review")} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="compare93">
          {[
            [l("设计理由", "Rationale"), selected.why],
            [l("响应式布局", "Responsive layout"), selected.grid],
            [
              l("动效与取舍", "Motion and trade-offs"),
              selected.motion + " " + selected.risk,
            ],
          ].map(([label, info]) => (
            <div key={label}>
              <b>{label}</b>
              <p>{info}</p>
            </div>
          ))}
        </div>
      </div>
      <Matches a={a} p={selected} />
      <MotionPicks a={a} chosen={chosen} />
    </section>
  );
}

function MotionPicks({ a, chosen }) {
  const { en, l } = a;
  return (
    <details className="pSearch93 motionLinks93">
      <summary>
        {l("动效选型", "Motion options")} · {chosen.name}　
        {l("查看全部", "View all")} {motion.length}
      </summary>
      <p>
        {l(
          "根据简报推荐一个动效。优先沿用已有依赖，点击预览本站自制的动作示意，原版请看源站。",
          "One suggestion for this brief. Play an original motion study or open the source site for the actual library.",
        )}
      </p>
      <div className="refs93">
        {[chosen, ...motion.filter((m) => m !== chosen)].map((m) => (
          <article key={m.key} className="match93">
            <small>
              {chosen === m ? l("推荐", "Suggested") : m.rev.slice(0, 7)}
            </small>
            <h3>{m.name}</h3>
            <Sampler m={m} l={l} />
            <p>
              {m.use[+en]} {m.scope[+en]}
            </p>
            <div className="pBy">
              <span>{m.author}</span>
              {[
                [m.ref, l("源码", "Source")],
                [m.site, l("源站", "Site")],
                [m.proof, m.license],
              ].map(([url, label]) => (
                <a key={url} href={url} target="_blank" rel="noreferrer">
                  {label} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </details>
  );
}

function Sampler({ m, l }) {
  const [round, run] = useState(0);
  const key = m.key;
  const mark = {
    interior: "✓",
    icons: "↗",
    meteocons: "☀",
    magicui: "Explore",
    micron: "Tap",
    smoothui: "▤",
    "tailwindcss-motion": "▧",
    "number-flow": round % 2 ? "1,208" : "1,196",
    "react-rewards": "✦",
    SpinKit: "",
  };
  return (
    <button
      type="button"
      aria-label={l("播放动作示意", "Play motion study") + " · " + m.name}
      className="sample93"
      onClick={() => run((n) => n + 1)}
    >
      <span
        key={round}
        aria-hidden="true"
        data-effect={key}
        className={round ? "run93" : ""}
      >
        {mark[key]}
        {(key === "SpinKit" || key === "react-rewards") &&
          Array.from({ length: key === "SpinKit" ? 5 : 12 }, (_, i) => (
            <i key={i} style={{ "--n": i }} />
          ))}
      </span>
      <Play aria-hidden="true" size={14} />
    </button>
  );
}
