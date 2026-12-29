import React, { useMemo, useState, useRef, useEffect, useDeferredValue } from "react";
import {
  Tablet,
  Minimize,
  Monitor,
  Smartphone,
  Maximize,
  RotateCcw,
  ArrowUpRight,
  Code2,
  Check,
  Copy,
  Download,
  SlidersHorizontal,
  Columns2,
} from "lucide-react";
import { experience, study, specs, roles, cleanMix, directions12, groups } from "./brands.mjs";
import { renderStudy, studyFiles } from "./stage12.mjs";
import { types } from "./design9.mjs";
import "./brandStudio.css";
import { similarity, closest } from "./visual13.mjs";

const labels = {
  base: ["构图", "Composition"],
  color: ["配色", "Colors"],
  typeface: ["字体", "Type"],
  shape: ["间距与圆角", "Shape & space"],
  motion: ["动效", "Motion"],
};
const fields = ["name", "type", "target", "brief", "direction", "cta"];
const content = (d, en) => Object.fromEntries([...fields.map((k) => [k, d[k] ?? ""]), ["en", en]]);
const link = (id) => "#workshop/themes/docs/" + id;
function Select({ a, role, value, onChange, base }) {
  const { l, en } = a;
  return (
    <label>
      {labels[role][+en]}
      <select data-role={role} value={value || ""} onChange={(e) => onChange(e.target.value)}>
        {base && (
          <option value="">
            {l("跟随", "Use")} {study(base).title}
          </option>
        )}
        {groups.map((g, i) => (
          <optgroup label={g[+en]} key={i}>
            {specs
              .filter((x) => x.group === i && x.id !== base)
              .sort((x, y) => x.title.localeCompare(y.title))
              .map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}
export function StudyFrame({ view, phone = false, replay = 0 }) {
  return (
    <div className={"bsCanvas" + (phone === 2 ? " isTablet" : phone ? " isPhone" : "")}>
      <iframe
        key={replay}
        title={view.profile.name + " · " + view.profile.head}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        srcDoc={view.html}
      />
    </div>
  );
}
function SourceView({ view, a }) {
  const { l, deliver } = a,
    [file, choose] = useState("index.html");
  const files = useMemo(() => studyFiles(view), [view]);
  const stem = "studio-" + view.profile.id;
  async function zip() {
    const { zipSync, strToU8 } = await import("fflate");
    const data = zipSync(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strToU8(v)])));
    await deliver(data, stem + ".zip");
  }
  return (
    <section className="bsSource">
      <div className="aBtns">
        <select
          value={file}
          onChange={(e) => choose(e.target.value)}
          aria-label={l("源码文件", "Source file")}
        >
          {Object.keys(files).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <button onClick={() => deliver(files[file])}>
          <Copy size={14} />
          {l("复制源码", "Copy source")}
        </button>
        <button onClick={() => deliver(files[file], stem + "-" + file.replaceAll("/", "-"))}>
          <Download size={14} />
          {l("下载文件", "Download")}
        </button>
        <button className="aPrimary" onClick={zip}>
          <Download size={14} />
          {l("下载整包", "Download")} ZIP
        </button>
      </div>
      <pre tabIndex={0}>
        {files[file].replace(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g, "data:image/webp;base64,…")}
      </pre>
      <small>
        {l(
          "仅折叠预览中的图片编码。复制与下载保留完整内容。",
          "Image data folded in preview only. Copy or download for full content.",
        )}
      </small>
      <p>
        {l(
          "index.html 双击可运行。源码包包含当前项目文案、样式、交互、React 嵌入组件和许可。",
          "Open index.html offline. The ZIP includes your preview copy, CSS, behavior, React embed and notices.",
        )}
      </p>
    </section>
  );
}
function Stage({ a, view, second }) {
  const { l } = a,
    [phone, mobile] = useState(false),
    [replay, reset] = useState(0),
    [show, toggle] = useState(false),
    [big, expand] = useState(false),
    dialog = useRef();
  useEffect(() => {
    if (!big) return;
    const el = dialog.current,
      prior = document.body.style.overflow;
    el.removeAttribute("open");
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prior;
    };
  }, [big]);
  const render = () => (
    <div className={"bsFrames" + (second ? " dual" : "")}>
      {[view, second].filter(Boolean).map((x, i) => (
        <div key={i}>
          {second && <strong>{x.profile.name}</strong>}
          <StudyFrame view={x} phone={phone} replay={replay} />
        </div>
      ))}
    </div>
  );
  const tool = (Icon, label, click, pressed) => (
    <button aria-label={label} title={label} onClick={click} aria-pressed={pressed}>
      <Icon size={16} />
    </button>
  );
  return (
    <>
      <dialog
        open
        ref={dialog}
        className={big ? "bsDialog" : "bsInline"}
        aria-label={view.profile.name}
        onClose={(e) => {
          e.currentTarget.open = true;
          expand(false);
        }}
      >
        <div className="bsBar">
          <div className="bsIdentity">
            <b>{view.profile.name}</b>
            <span>
              {view.profile.tier === "flagship"
                ? l("旗舰项目", "Flagship")
                : l("轻量预览", "Quick preview")}
              　/　{view.profile.motion} · {view.profile.ms} ms
            </span>
          </div>
          <div className="bsActions">
            {tool(Monitor, l("自适应", "Responsive"), () => mobile(false), !phone)}
            {tool(Tablet, l("平板预览", "Tablet"), () => mobile(2), phone === 2)}
            {tool(Smartphone, l("手机预览", "Phone"), () => mobile(true), phone === true)}
            {tool(RotateCcw, l("重新体验", "Restart"), () => reset(replay + 1))}
            {big
              ? tool(Minimize, l("关闭预览", "Close preview"), () => dialog.current.close())
              : tool(Maximize, l("放大预览", "Expand"), () => expand(true))}
            <button
              aria-expanded={show}
              onClick={() => {
                if (big) dialog.current.close();
                toggle(big || !show);
              }}
            >
              <Code2 size={16} />
              {l("源码", "Source")}
            </button>
          </div>
        </div>
        {render()}
      </dialog>
      {show && <SourceView key={view.profile.id} a={a} view={view} />}
    </>
  );
}
function Foot({ a, view }) {
  const { l, en } = a,
    s = view.profile;
  return (
    <div className="bsFoot">
      {s.flow && (
        <div>
          <b>{l("体验路径", "Journey")}</b>　{s.flow}
        </div>
      )}
      {s.intent && (
        <div>
          <b>{l("设计依据", "Design cues")}</b>　{s.intent}
        </div>
      )}
      <div>
        {l(
          "本站独立演绎，交互和数据均为模拟。参考字体仅在本机可用时启用。",
          "Independent interpretation with simulated actions and data. Fonts use local fallbacks.",
        )}{" "}
        {s.mode === "manual"
          ? l("依据文档正文整理。", "Curated from prose.")
          : l("参考文档设计参数。", "Derived from document tokens.")}
      </div>
      <div>
        {s.face} · {s.fontMetrics.scale}　{Math.round(s.height)} px　/　{l("字重", "Weight")} {s.weight}
        　/　{l("间距", "Gap")} {s.gap} px　/　{l("圆角", "Radius")} {s.radius} px
      </div>
      {s.sources.map((x) => (
        <div key={x.id}>
          <b>{x.roles.map((k) => labels[k][+en]).join(" · ")}</b>　
          <a target="_blank" rel="noopener noreferrer" href={x.reference}>
            {x.title} · VoltAgent ↗
          </a>
          　
          <a target="_blank" rel="noopener noreferrer" href={x.site}>
            {l("源站", "Site")}
          </a>
          　
          <a target="_blank" rel="noopener noreferrer" href={x.licenseUrl}>
            MIT
          </a>
        </div>
      ))}
    </div>
  );
}
export function AppliedStudy({ a, p }) {
  const { d, l, en } = a,
    m = p.theme.brand;
  const view = useMemo(() => m && renderStudy(m, content(d, en)), [d, en, m]);
  if (!m)
    return (
      <div className="aBtns bsEntry">
        <a href="#workshop/themes/docs">
          {l("用 134 套品牌试穿项目", "Try 134 styles on this project")} <ArrowUpRight size={15} />
        </a>
      </div>
    );
  function remove() {
    const brands = { ...d.brands };
    delete brands[p.id];
    a.adopt({ brands });
  }
  return (
    <section className="bs bsApplied">
      <div className="aRow">
        <h3>
          {p.letter} · {l("项目试穿", "Project preview")}
        </h3>
        <div className="aBtns">
          <a href={link(m.base) + "?slot=" + p.id}>{l("编辑融合", "Edit blend")} ↗</a>
          <button onClick={remove}>{l("恢复常规主题", "Restore standard theme")}</button>
        </div>
      </div>
      <Stage view={view} a={a} />
      <Foot a={a} view={view} />
    </section>
  );
}
export default function BrandStudio({ a, id }) {
  const { d, l, en } = a,
    from = location.hash.split("?slot=")[1],
    saved = d.brands?.[from];
  const [slot, setSlot] = useState(directions12.includes(from) ? from : d.concept || "story");
  const [trial, setTrial] = useState(!!saved),
    [mixing, setMixing] = useState(!!saved),
    [donors, setDonors] = useState(() => (saved ? { ...saved } : {}));
  const [entry, setEntry] = useState(saved?.angle || "story");
  const [side, compare] = useState(null);
  const setDonor = (role, value) =>
    setDonors((old) => {
      const next = { ...old };
      if (value) next[role] = value;
      else delete next[role];
      return next;
    });
  const mix = useMemo(() => {
    const { angle, ...fields } = donors;
    return cleanMix({
      ...fields,
      base: id,
      ...(experience(id).tier === "flagship"
        ? { angle: entry }
        : id === saved?.base && angle
          ? { angle }
          : {}),
    });
  }, [id, donors, entry, saved]);
  const project = useMemo(() => (trial ? content(d, en) : null), [trial, d, en]);
  const deferred = useDeferredValue(project);
  const view = useMemo(() => renderStudy(mix, deferred), [mix, deferred]);
  const second = useMemo(() => side && renderStudy(side, deferred), [side, deferred]);
  const scan = useMemo(() => (side ? similarity(id, side.base) : closest(id)), [id, side]);
  function apply() {
    const concept = slot === "all" ? d.concept || "story" : slot;
    const brands = { ...d.brands };
    for (const k of directions12)
      if (slot === "all" || slot === k) brands[k] = slot === "all" ? { ...mix, angle: k } : mix;
    if (a.adopt({ brands, concept, layout: { story: "spread", scene: "stack", task: "split" }[concept] }))
      location.hash = "#workshop/proposals";
  }
  function edit(k, label, max) {
    return (
      <label>
        {label}
        <input
          value={d[k] || ""}
          data-project={k}
          maxLength={max}
          onChange={(e) => a.set({ [k]: e.target.value })}
        />
      </label>
    );
  }
  return (
    <section className="bs">
      <div className="bsBar bsControls">
        <div className="bsActions">
          <button aria-pressed={!trial} onClick={() => setTrial(false)}>
            {l("场景体验", "Scene")}
          </button>
          <button aria-pressed={trial} onClick={() => setTrial(true)}>
            {l("项目试穿", "Try project")}
          </button>
          <button aria-expanded={mixing} onClick={() => setMixing(!mixing)}>
            <SlidersHorizontal size={15} />
            {l("多品牌融合", "Blend")}
            {view.profile.sources.length > 1 && " · " + view.profile.sources.length}
          </button>
          <button
            aria-pressed={!!side}
            onClick={() => compare(side ? null : mix)}
            title={l("固定当前版本，再选择另一品牌", "Pin this version and choose another")}
          >
            <Columns2 size={15} />
            {l("对比", "Compare")}
          </button>
        </div>
        <div className="bsApply">
          {view.profile.tier === "flagship" && (
            <select
              data-entry
              aria-label={l("体验入口", "Start screen")}
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
            >
              <option value="story">{l("首页", "Home")}</option>
              <option value="scene">
                {l("场景", "Scene")} · {view.profile.journey.scene}
              </option>
              <option value="task">
                {l("任务", "Task")} · {view.profile.journey.task}
              </option>
            </select>
          )}
          <select
            aria-label={l("应用范围", "Apply to")}
            data-slot
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
          >
            {[...directions12, "all"].map((k, i) => (
              <option key={k} value={k}>
                {["A", "B", "C", "A+B+C"][i]} ·{" "}
                {l(["叙事", "场景", "任务", "全部"][i], ["Story", "Scene", "Task", "All"][i])}
              </option>
            ))}
          </select>
          <button className="aPrimary" data-apply onClick={apply}>
            <Check size={15} />
            {l("应用到提案", "Apply to proposal")}
          </button>
        </div>
      </div>
      {slot === "all" && (
        <div className="bsHint">
          {l(
            "旗舰项目分别从首页、场景和任务开始。轻量预览切换三种布局。",
            "Flagships open at home, scene and task. Quick previews change layout.",
          )}
        </div>
      )}
      {trial && (
        <div className="bsFields">
          {edit("name", l("当前项目名称", "Current project"), 48)}
          <label>
            {l("项目类型", "Type")}
            <select value={d.type} onChange={(e) => a.set({ type: e.target.value })}>
              {Object.entries(types).map(([k, v]) => (
                <option key={k} value={k}>
                  {v[+en]}
                </option>
              ))}
            </select>
          </label>
          {edit("cta", l("主行动", "CTA"), 32)}
          {edit("brief", l("目标用户与任务", "Audience and task"), 480)}
        </div>
      )}
      {mixing && (
        <div className="bsFields">
          {roles.slice(1).map((k) => (
            <Select a={a} key={k} role={k} base={id} value={mix[k]} onChange={(v) => setDonor(k, v)} />
          ))}
          <div className="bsHint">
            {l(
              "左侧选择构图，分别指定其他品牌提供的样式。",
              "Choose a base from the list and assign style sources.",
            )}
            <button onClick={() => setDonors({})}>{l("清除融合", "Reset blend")}</button>
          </div>
        </div>
      )}
      {side && (
        <div className="bsHint">
          {l(
            "已固定右侧版本，切换左侧品牌即可对比。应用与导出使用第一套。",
            "Right version pinned. Select a new base to compare. Apply and export use the first version.",
          )}
        </div>
      )}
      {scan && (side || scan.review) && (
        <div className="bsHint bsSimilarity" data-score={scan.score}>
          <span>
            {l("原始首屏构图相似度", "Baseline layout similarity")} · {study(scan.other).title}　
            {scan.score}/100　{l("桌面", "Desktop")} {scan.wide}　{l("手机", "Phone")} {scan.phone}
          </span>
          <b>
            {id === scan.other
              ? l("同一构图，建议对比其他品牌", "Same composition. Try another base.")
              : scan.review
                ? l("构图接近，复查层级与任务", "Review hierarchy and task flow")
                : l("基于灰度边缘和元素位置", "Edges and element positions")}
          </b>
        </div>
      )}
      <Stage a={a} view={view} second={second} />
      <Foot a={a} view={view} />
    </section>
  );
}
