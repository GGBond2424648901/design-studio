import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Check,
  RefreshCw,
  ScanLine,
  FileUp,
  BookOpen,
  Plus,
  Network,
} from "lucide-react";
import { plan, phases, draftRisks, lessonsFor } from "./advisor.mjs";
import { inspectPage, patterns, validScan } from "./inspect.mjs";
import { checkSources } from "./monitor.mjs";
import initialPins from "./upstream92.json";
import guides from "./guides.json";
import "./lab92.css";
const guide = (id) => guides.find((x) => x.key === id);
const href =
  "https://github.com/GGBond2424648901/design-studio/actions/workflows/upstream.yml";
const cache = "ds-upstream-92";
function cached() {
  try {
    const r = JSON.parse(localStorage.getItem(cache));
    if (
      Number.isSafeInteger(r.time) &&
      Date.now() >= r.time &&
      r.rows.length === guides.length &&
      guides.every(
        (g, i) =>
          g.rev === r.rows[i].pin &&
          r.rows[i].key === g.key &&
          ["unknown", "manual", "current", "changed"].includes(
            r.rows[i].state,
          ) &&
          (!r.rows[i].head || /^[a-f0-9]{40}$/.test(r.rows[i].head)),
      )
    )
      return r;
  } catch {}
  return initialPins.rows.every((row, i) => guides[i]?.rev === row.pin)
    ? initialPins
    : { time: 0, rows: [] };
}
let pending;
export function Monitor({ a }) {
  const { l, en } = a,
    [report, set] = useState(cached),
    [busy, B] = useState(false);
  const lastKnown =
    report.rows.length > 0 &&
    report.rows.every((r) => r.state === "unknown" || r.state === "manual");
  const current = lastKnown ? initialPins.rows : report.rows,
    changed = current.filter((r) => r.state === "changed").length;
  const [open, O] = useState(false);
  async function refresh() {
    B(true);
    try {
      pending ??= checkSources(guides).finally(() => {
        pending = null;
      });
      const r = await pending;
      set(r);
      try {
        localStorage.setItem(cache, JSON.stringify(r));
      } catch {}
    } finally {
      B(false);
    }
  }
  useEffect(() => {
    if (!report || Date.now() - report.time > 86400000) refresh();
  }, []);
  const status = {
    unknown: l("未核实", "Unavailable"),
    current: l("一致", "Current"),
    manual: l("定时任务核对", "Scheduled check"),
    changed: l("有变更", "Changed"),
  };
  return (
    <section className="lab92 watch92">
      <div className="aRow">
        <div>
          <h2>
            <RefreshCw size={18} /> {l("上游监测", "Upstream monitor")}
          </h2>
          <p role="status">
            {busy
              ? l("正在比对提交…", "Checking revisions…")
              : report
                ? (lastKnown || report === initialPins
                    ? l("发布时检测 · ", "Release snapshot · ")
                    : "") +
                  new Date(
                    lastKnown ? initialPins.time : report.time,
                  ).toLocaleString(en ? "en" : "zh-CN") +
                  " · " +
                  changed +
                  l(" 项变更", " changed") +
                  " · " +
                  current.filter((r) => r.state === "unknown").length +
                  l(" 项未核实", " unknown")
                : ""}
          </p>
        </div>
        <div className="aBtns">
          <a href={href} target="_blank" rel="noreferrer">
            {l("每日检测报告", "Daily checks")} <ArrowUpRight size={14} />
          </a>
          <button disabled={busy} onClick={refresh}>
            {l("重新检测", "Refresh")}
          </button>
          <button onClick={() => O(!open)} aria-expanded={open}>
            {open ? l("收起", "Hide") : l("查看明细", "Details")}
          </button>
        </div>
      </div>
      {open && (
        <>
          <p>
            {l(
              "访问此页时每 24 小时比对一次 14 个公开仓库。另 2 项文件由每日任务核对。变更需人工复核许可后再采纳。",
              "This view checks 14 GitHub pins once a day on visit. The scheduled job also checks two standalone files. Review licensing before updating.",
            )}
          </p>
          {report.rows.some((x) => x.reason === "limit") && (
            <p>
              {l(
                "GitHub 暂时限流，请使用每日检测报告。",
                "GitHub rate limit reached. See daily checks.",
              )}
            </p>
          )}
          {lastKnown && (
            <p role="status">
              {l(
                "实时结果不可用，下方为发布时记录。",
                "Live checks unavailable. Showing the release snapshot.",
              )}
            </p>
          )}
          {current.map((r) => {
            const g = guide(r.key);
            return (
              <div key={g.key} className="revision92">
                <a href={g.reference} target="_blank" rel="noreferrer">
                  {g.name} ↗
                </a>
                <code>
                  {r.pin.slice(0, 8)}
                  {r.head && r.head !== r.pin ? " → " + r.head.slice(0, 8) : ""}
                </code>
                <span>{status[r.state]}</span>
                <a href={g.licenseURL} target="_blank" rel="noreferrer">
                  {g.license.split(" ")[0]}
                </a>
                {r.state === "changed" && (
                  <a
                    href={
                      "https://github.com/" +
                      g.repo +
                      "/compare/" +
                      r.pin +
                      "..." +
                      r.head
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l("查看差异", "Diff")} ↗
                  </a>
                )}
              </div>
            );
          })}
        </>
      )}
    </section>
  );
}
export function Planner({ a }) {
  const { d, l, en, set, flash } = a,
    { methods, phase, rules } = plan(d),
    more = rules.filter((id) => !d.rules.includes(id)),
    prior = lessonsFor(d, a.history);
  const why = {
    brief: l("任务", "Task"),
    phase: l("阶段", "Phase"),
    product: l("项目", "Product"),
  };
  return (
    <section className="lab92 planner92">
      <div className="aRow">
        <h2>
          <Network size={19} />
          {l("推荐设计方法", "Suggested methods")}
        </h2>
        <div className="aBtns">
          {Object.entries(phases).map(([key, name]) => (
            <button
              key={key}
              aria-pressed={key === phase}
              onClick={() => set({ phase: key })}
            >
              {name[+en]}
            </button>
          ))}
        </div>
      </div>
      <ol>
        {methods.map((m, i) => (
          <li key={m.key}>
            <small>
              0{i + 1}　/　{why[m.reason]}
            </small>
            <a href={guide(m.key).reference} rel="noreferrer" target="_blank">
              {guide(m.key).name} <ArrowUpRight size={14} />
            </a>
            <p>{m.action[+en]}</p>
          </li>
        ))}
      </ol>
      <div className="aRow">
        <small>
          {l(
            "随项目类型、任务描述和阶段调整",
            "Based on product, brief and phase",
          )}
        </small>
        <div className="aBtns">
          <button
            disabled={!more.length}
            onClick={() => {
              set({ rules: [...d.rules, ...more] });
              flash(
                l(
                  "已加入评审，已有结论保持不变",
                  "Added without changing past decisions",
                ),
              );
            }}
          >
            {more.length ? (
              <>
                <Plus size={15} />
                {l("加入评审", "Add to review")} · {more.length} UX
              </>
            ) : (
              <>
                <Check size={15} />
                {l("已加入评审", "Added")}
              </>
            )}
          </button>
        </div>
      </div>
      {!!prior.length && (
        <p>
          <a href="#workshop/lessons">{l("同类经验", "Related lesson")} ↗</a>　
          {prior[0].problem}　→　{prior[0].fix}
        </p>
      )}
    </section>
  );
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function scanHome(online, width, signal) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.title = "Design Studio review";
  frame.className = "frame92";
  frame.style.width = width + "px";
  frame.src = online ? new URL("./#home", location.href).href : "/";
  document.body.append(frame);
  try {
    for (let i = 0; i < 120; i++) {
      signal.throwIfAborted();
      if (frame.contentDocument?.querySelector(".hero h1")) {
        await frame.contentDocument.fonts.ready;
        await wait(450);
        signal.throwIfAborted();
        return inspectPage(frame.contentWindow);
      }
      await wait(100);
    }
    throw Error("load");
  } finally {
    frame.remove();
  }
}
const norm = (s) => s.trim().replace(/\s+/g, " ").toLowerCase();
export function record(a, problem, fix = "") {
  const { d, l, flash, set } = a,
    items = d.lessons || [];
  if (items.some((x) => norm(x.problem) === norm(problem)))
    return flash(l("经验已存在", "Already recorded"));
  if (items.length >= 100)
    return flash(
      l(
        "当前版本已记录 100 条，请先存档并新建项目",
        "100 entries saved. Archive and start a new project.",
      ),
    );
  set({
    lessons: [
      {
        id:
          crypto.randomUUID?.() ||
          Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),
        time: Date.now(),
        problem: problem.slice(0, 480),
        fix: fix.slice(0, 480),
        result: "",
      },
      ...items,
    ],
  });
  flash(
    l("已记入设计经验，复测后可复用", "Recorded. Add a retest before reuse."),
  );
}
export function ReviewLab({ a }) {
  const { d, l, en, set, flash } = a,
    issues = draftRisks(d),
    [width, W] = useState(390),
    [busy, B] = useState(false),
    [report, R] = a.audit,
    [index, I] = a.runIndex,
    ref = useRef(),
    upload = useRef();
  const run = report?.runs[index];
  useEffect(() => () => ref.current?.abort(), []);
  async function scan() {
    B(true);
    const controller = (ref.current = new AbortController());
    try {
      const result = await scanHome(a.online, width, controller.signal);
      R({ runs: [result], time: Date.now(), home: true });
      I(0);
    } catch {
      if (!controller.signal.aborted)
        flash(l("首页未加载完成，请重试", "Home did not load. Retry."));
    } finally {
      B(false);
    }
  }
  async function read(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      if (file.size > 500000) throw Error();
      const x = JSON.parse(await file.text());
      if (
        x.schema !== "studio-audit/1" ||
        !Number.isSafeInteger(x.time) ||
        !Array.isArray(x.runs) ||
        !x.runs.length ||
        x.runs.length > 8 ||
        !x.runs.every(validScan)
      )
        throw Error();
      R({ runs: x.runs, time: x.time });
      I(0);
    } catch {
      flash(
        l(
          "请选择 Skill 生成的评审 JSON（500 KB 以内）",
          "Choose a Skill audit JSON under 500 KB",
        ),
      );
    }
  }
  return (
    <section className="lab92 auto92">
      <div className="aRow">
        <h2>
          <ScanLine size={20} />
          {l("自动评审", "Automated review")}
        </h2>
        <div className="aBtns">
          <a href="#workshop/lessons">
            <BookOpen size={15} />
            {l("设计经验", "Lessons")} · {d.lessons?.length || 0}
          </a>
        </div>
      </div>
      <div className="scan92">
        <div>
          <b>{l("渲染检查", "Rendered page")}</b>
          <p>
            {l(
              "检查本站首页的真实布局，或导入 Skill 对本地项目的检查结果。",
              "Inspect the live Studio homepage or import a local project audit from the Skill.",
            )}
          </p>
        </div>
        <div className="aBtns">
          <select
            aria-label={l("首页视口", "Home viewport")}
            value={width}
            disabled={busy}
            onChange={(e) => W(+e.target.value)}
          >
            {[390, 768, 1440].map((w) => (
              <option key={w} value={w}>
                {w} px
              </option>
            ))}
          </select>
          <button className="aPrimary" disabled={busy} onClick={scan}>
            {busy
              ? l("检查中…", "Scanning…")
              : l("检查本站首页", "Scan Studio home")}
          </button>
          <button disabled={busy} onClick={() => upload.current.click()}>
            <FileUp size={15} />
            {l("导入 JSON", "Import JSON")}
          </button>
          <input
            ref={upload}
            type="file"
            hidden
            accept=".json,application/json"
            onChange={read}
          />
        </div>
      </div>
      {run && (
        <div className="scanResults92" role="status">
          <div className="aRow">
            <b>
              {report.home
                ? l("本站首页", "Studio home")
                : l("导入的项目", "Imported project")}
              　{run.width} × {run.height}
            </b>
            <div className="aBtns">
              {report.runs.length > 1 &&
                report.runs.map((x, i) => (
                  <button
                    key={i}
                    aria-pressed={index === i}
                    onClick={() => I(i)}
                  >
                    {x.width}px
                  </button>
                ))}
            </div>
          </div>
          <p>
            {new Date(report.time).toLocaleString(en ? "en" : "zh-CN")}　/　
            {l("控件", "Controls")} {run.controls}　/　
            {l("文字对比度", "Text contrast")} {run.checked}　/　
            {l("需目测", "Manual")} {run.skipped}　/　{l("提示", "Flags")}{" "}
            {Object.values(run.counters).reduce((s, x) => s + x, 0)}
          </p>
          {!run.findings.length && (
            <p>
              {l(
                "本次自动检查没有命中问题，仍需验证交互与复杂背景。",
                "No flags in this scan. Verify interactions and complex backgrounds manually.",
              )}
            </p>
          )}
          {run.findings.map(({ code, value, at }, i) => {
            const p = patterns[code],
              problem =
                p[1 + +en] + " " + value + " · " + run.width + "px · " + at,
              fix = p[3 + +en];
            return (
              <div key={i} className="signal92">
                <div>
                  <small>
                    {p[5] ? l("人工复核", "Review") : l("检测提示", "Flag")} /
                    UX {p[0]}
                  </small>
                  　
                  <b>
                    {p[1 + +en]} {value}
                  </b>
                  <p>{fix}</p>
                  <code>{at}</code>
                </div>
                <div className="aBtns">
                  <button
                    onClick={() =>
                      record(
                        a,
                        (report.home ? "Design Studio / " : "") + problem,
                        fix,
                      )
                    }
                  >
                    {l("记录问题", "Record")}
                  </button>
                  <button
                    disabled={d.rules.includes(p[0])}
                    onClick={() => set({ rules: [...d.rules, p[0]] })}
                  >
                    + UX {p[0]}
                  </button>
                </div>
              </div>
            );
          })}
          <p>
            {l(
              "每类最多列 4 处。报告只在当前工坊查看，记录问题后才进入项目。",
              "Up to four examples per rule. Only recorded issues enter the project.",
            )}
          </p>
        </div>
      )}
      <details className="brief92">
        <summary>
          {l("当前简报与评审证据", "Current brief and evidence")} ·{" "}
          {issues.length} {l("项待核对", "to review")}
        </summary>
        {issues.map((x) => (
          <div className="signal92" key={x.code}>
            <div>
              <b>{x.title[+en]}</b>
              <p>{x.fix[+en]}</p>
            </div>
            <div className="aBtns">
              <button onClick={() => record(a, x.title[+en], x.fix[+en])}>
                {l("记录问题", "Record")}
              </button>
            </div>
          </div>
        ))}
        <p>
          {l(
            "自动提示不计入人工通过。用 Skill 的 audit.mjs 生成评审文件后，可在这里导入。",
            "Flags do not count as manual passes. Import a report from the Skill’s audit.mjs.",
          )}
        </p>
      </details>
    </section>
  );
}

export function Lessons({ a }) {
  const { l, d, set, en, history, deliver } = a,
    items = d.lessons || [],
    [q, Q] = useState(""),
    [draft, D] = useState("");
  const match = (x) =>
    norm([x.problem, x.fix, x.result, x.project].join(" ")).includes(norm(q));
  const prior = lessonsFor(d, history).filter(
    (x) =>
      !items.some(
        (y) => y.id === x.id || norm(y.problem) === norm(x.problem),
      ) && match(x),
  );
  const change = (id, key, value) =>
    set({
      lessons: items.map((x) => (x.id === id ? { ...x, [key]: value } : x)),
    });
  const fields = [
    ["problem", l("现象与场景", "Problem and context")],
    ["fix", l("改动方案", "Correction")],
    ["result", l("复测证据", "Retest evidence")],
  ];
  return (
    <>
      <div className="aRow">
        <h2>
          {l("设计经验", "Lessons")}{" "}
          <small>
            {d.name} / {items.length}
          </small>
        </h2>
        <div className="aBtns">
          <a href="#workshop/review">{l("返回评审", "Review")}</a>
          <button onClick={() => deliver(a.md(), "review.md")}>
            {l("导出报告", "Export MD")}
          </button>
        </div>
      </div>
      <div className="aSplit">
        <div>
          <form
            className="aBtns noteNew92"
            onSubmit={(e) => {
              e.preventDefault();
              if (draft.trim()) {
                record(a, draft.trim());
                D("");
              }
            }}
          >
            <input
              maxLength={480}
              aria-label={fields[0][1]}
              value={draft}
              onChange={(e) => D(e.target.value)}
              placeholder={l(
                "记录一个可复现的问题…",
                "Describe a reproducible issue…",
              )}
            />
            <button className="aPrimary" disabled={!draft.trim()}>
              <Plus size={15} />
              {l("新建记录", "Record")}
            </button>
          </form>
          {!items.filter(match).length && (
            <p>
              {l(
                "暂无匹配记录。可以手动新增，也可在自动评审中记录问题。",
                "No matching lessons. Write one here or record an audit finding.",
              )}
            </p>
          )}
          {items.filter(match).map((x) => (
            <article className="lab92 lesson92" key={x.id}>
              <div className="aRow">
                <b>
                  {x.result.trim() && x.fix.trim() && x.problem.trim()
                    ? l("已记录复测", "Retest recorded")
                    : l("待完善", "In progress")}
                </b>
                <small>
                  {new Date(x.time).toLocaleDateString(en ? "en" : "zh-CN")}
                </small>
              </div>
              {fields.map(([key, label]) => (
                <label className="aField" key={key}>
                  {label}
                  <textarea
                    rows={2}
                    value={x[key]}
                    onChange={(e) => change(x.id, key, e.target.value)}
                    maxLength={480}
                  />
                </label>
              ))}
              <div className="aBtns">
                <button
                  onClick={() => {
                    if (
                      confirm(
                        l(
                          "删除当前项目的这条记录？",
                          "Delete this entry from the draft?",
                        ),
                      )
                    )
                      set({ lessons: items.filter((y) => x.id !== y.id) });
                  }}
                >
                  {l("移除记录", "Remove")}
                </button>
              </div>
            </article>
          ))}
        </div>
        <aside className="aBrief">
          <input
            type="search"
            aria-label={l("搜索经验", "Search lessons")}
            value={q}
            onChange={(e) => Q(e.target.value)}
            placeholder={l("搜索经验", "Search lessons")}
          />
          <b>
            {l("同类历史项目", "Similar past projects")} · {prior.length}
          </b>
          <p>
            {l(
              "保存版本后，包含问题、方案和复测记录的经验会推荐给同类项目。引用后请在新项目重新验证。",
              "Save a version with all three fields to suggest it for similar projects. Verify again in the new context.",
            )}
          </p>
          {prior.map((x) => (
            <div key={x.id}>
              <b>
                {x.project} · {x.problem}
              </b>
              <p>{x.fix}</p>
              <p>
                {fields[2][1]} · {x.result}
              </p>
              <div className="aBtns">
                <button onClick={() => record(a, x.problem, x.fix)}>
                  {l("引用并复测", "Reuse and retest")}
                </button>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
