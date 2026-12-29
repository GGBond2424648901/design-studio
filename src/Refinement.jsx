import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Ruler,
  ArrowUp,
  ArrowDown,
  ScanLine,
  AlignStartVertical,
  Type,
  Blocks,
  Columns2,
  Activity,
  RefreshCw,
  Download,
  Plus,
  Upload,
  ArrowLeftRight,
  ChevronDown,
} from "lucide-react";
import {
  capture,
  compareBoxes,
  analyze,
  trackLayout,
  validRun,
} from "./refine.mjs";
import "./refinement.css";

const tools = [
  [Ruler, "间距透视", "Spacing"],
  [AlignStartVertical, "对齐辅助线", "Alignment"],
  [Type, "视觉层级", "Hierarchy"],
  [Blocks, "组件一致性", "Components"],
  [Columns2, "前后对比", "Compare"],
  [Activity, "布局稳定性", "Stability"],
];
const px = (n) => n + " px";
const fields = {
  size: ["字号", "Type size"],
  weight: ["字重", "Weight"],
  h: ["高度", "Height"],
  radius: ["圆角", "Radius"],
  pad: ["左内边距", "Left padding"],
};
const warnings = {
  overflow: ["横向溢出", "Horizontal overflow"],
  titles: ["可见一级标题数量", "Visible H1 count"],
  skip: ["标题级别跳跃", "Heading level skipped"],
  louder: ["其他文字比页面标题更突出", "Text outranks the page title"],
  actions: ["同组有多个主操作", "Primary actions in group"],
};
const reset = [null, null];
function label(b) {
  return b.label.slice(0, 30);
}
function ImageFile({ children, handle, accept = ".json" }) {
  const ref = useRef();
  return (
    <>
      <input
        hidden
        type="file"
        ref={ref}
        accept={accept}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) handle(file);
        }}
      />
      <button onClick={() => ref.current.click()}>
        <Upload />
        {children}
      </button>
    </>
  );
}
function Overlay({ data, ids, mode, pick }) {
  const { width: w, height: h, boxes } = data,
    [a, b] = ids.map((i) => boxes[i]);
  if (!a || !b) return null;
  const gap = compareBoxes(a, b);
  const badgeX = (v) =>
      Math.max(1, Math.min(w - 29, v.x > 31 ? v.x - 30 : v.x)),
    badgeY = (v) => Math.max(1, Math.min(h - 29, v.y));
  const cx = (o) => o.x + o.w / 2,
    cy = (o) => o.y + o.h / 2;
  const bar = (x, y, X, Y, value) => {
    const x0 = Math.max(40, Math.min(w - 40, (x + X) / 2)),
      y0 = Math.max(16, Math.min(h - 16, (y + Y) / 2));
    return (
      <g className="rfMeasure">
        <path d={"M" + x + " " + y + " L" + X + " " + Y} />
        <rect x={x0 - 37} y={y0 - 14} rx={6} width={74} height={28} />
        <text x={x0} y={y0 + 6}>
          {px(value)}
        </text>
      </g>
    );
  };
  const anchorX = Math.max(
    12,
    Math.min(
      w - 12,
      gap.x.overlap ? Math.max(a.x, b.x) + gap.x.overlap / 2 : cx(a),
    ),
  );
  const anchorY = Math.max(
    12,
    Math.min(
      h - 12,
      gap.y.overlap ? Math.max(a.y, b.y) + gap.y.overlap / 2 : cy(a),
    ),
  );
  return (
    <svg
      viewBox={"0 0 " + w + " " + h}
      className="rfLens"
      aria-hidden
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect(),
          x = ((e.clientX - r.left) * w) / r.width,
          y = ((e.clientY - r.top) * h) / r.height;
        const hit = boxes
          .map((v, i) => ({ ...v, i }))
          .filter(
            (v) => x >= v.x && x <= v.x + v.w && y >= v.y && y <= v.y + v.h,
          )
          .sort((a, b) => a.w * a.h - b.w * b.h)[0];
        if (hit) pick(hit.i);
      }}
    >
      {[a, b].slice(0, mode === 2 ? 1 : 2).map((v, i) => (
        <g key={i} className={"rfOutline rf" + i}>
          {mode === 1 ? (
            <>
              <path
                strokeDasharray="5 4"
                d={"M" + cx(v) + " 0 V" + h + " M0 " + cy(v) + " H" + w}
              />
              <path
                d={
                  "M" +
                  v.x +
                  " 0 V" +
                  h +
                  " M" +
                  (v.x + v.w) +
                  " 0 V" +
                  h +
                  " M0 " +
                  v.y +
                  " H" +
                  w +
                  " M0 " +
                  (v.y + v.h) +
                  " H" +
                  w
                }
              />
            </>
          ) : (
            mode === 0 && (
              <path
                strokeDasharray="4 4"
                d={"M0 " + v.y + " H" + w + " M0 " + (v.y + v.h) + " H" + w}
              />
            )
          )}
          <rect x={v.x} y={v.y} width={v.w} height={v.h} />
          <g>
            <rect x={badgeX(v)} y={badgeY(v)} width={26} height={26} rx={5} />
            <text x={badgeX(v) + 13} y={badgeY(v) + 19}>
              {i ? "B" : "A"}
            </text>
          </g>
        </g>
      ))}
      {mode === 0 &&
        gap.y.gap > 0 &&
        bar(
          anchorX,
          Math.min(a.y + a.h, b.y + b.h),
          anchorX,
          Math.max(a.y, b.y),
          gap.y.gap,
        )}
      {mode === 0 &&
        gap.x.gap > 0 &&
        bar(
          Math.min(a.x + a.w, b.x + b.w),
          anchorY,
          Math.max(a.x, b.x),
          anchorY,
          gap.x.gap,
        )}
    </svg>
  );
}
async function loadReport(file) {
  if (file.size > 14500000) throw Error();
  const obj = JSON.parse(await file.text());
  if (obj?.schema !== "studio-refine/1" || !validRun(obj.data)) throw Error();
  const img = new Image();
  img.src = obj.data.image;
  await img.decode();
  if (
    img.naturalWidth !== obj.data.width ||
    img.naturalHeight !== obj.data.height
  )
    throw Error();
  return obj;
}
function Compare({ l, online, files, setFiles }) {
  const [split, slide] = useState(50),
    [warning, error] = useState("");
  const shown = files.map(
    (f, i) =>
      f || {
        url:
          (online ? "./" : "/") +
          "art/refine-" +
          (i ? "after" : "before") +
          ".webp",
        name: i ? "11.0" : "10.0",
        width: 1440,
        height: 510,
      },
  );
  async function upload(file, i) {
    try {
      if (file.size > 14500000) throw Error();
      const url = /\.json$/i.test(file.name)
        ? (await loadReport(file)).data.image
        : await new Promise((yes, no) => {
            if (!["image/png", "image/jpeg", "image/webp"].includes(file.type))
              return no();
            const r = new FileReader();
            r.onload = () => yes(r.result);
            r.onerror = no;
            r.readAsDataURL(file);
          });
      const img = new Image();
      img.src = url;
      await img.decode();
      if (!img.naturalWidth || img.naturalWidth * img.naturalHeight > 32000000)
        throw Error();
      setFiles((f) =>
        f.map((x, j) =>
          i === j
            ? {
                url,
                name: file.name,
                width: img.naturalWidth,
                height: img.naturalHeight,
              }
            : x,
        ),
      );
      error("");
    } catch {
      error(
        l("文件无法读取，请检查格式或大小。", "Check the file type or size."),
      );
    }
  }
  const ratio = (x) => x.width / x.height,
    diff = Math.abs(ratio(shown[0]) - ratio(shown[1])) > 0.001;
  return (
    <div className="rfCompare">
      <div className="rfCanvas">
        <div
          className="rfSplit"
          style={{
            "--percent": split + "%",
            aspectRatio: ratio(shown[0]),
            maxWidth: Math.min(1440, 620 * ratio(shown[0])),
          }}
        >
          {shown.map(({ url }, i) => (
            <img
              key={i}
              alt={i ? l("修改后", "After") : l("修改前", "Before")}
              src={url}
            />
          ))}
          <div className="rfSides">
            <span>{l("修改前", "Before")}</span>
            <span>{l("修改后", "After")}</span>
          </div>
          <div className="rfHandle">
            <ArrowLeftRight />
          </div>
          <input
            type="range"
            aria-label={l("对比分割线", "Comparison divider")}
            value={split}
            onChange={(e) => slide(+e.target.value)}
            min={0}
            max={100}
          />
        </div>
      </div>
      <aside>
        <h3>
          {l("修改前后", "Before & after")} <small>{split}%</small>
        </h3>
        {shown.map((f, i) => (
          <div className="rfFile" key={i}>
            <ImageFile
              accept="image/png,image/jpeg,image/webp,.json"
              handle={(file) => upload(file, i)}
            >
              {i
                ? l("选择修改后", "Load after")
                : l("选择修改前", "Load before")}
            </ImageFile>
            <small>
              {f.name} · {f.width} × {f.height}
            </small>
          </div>
        ))}
        <p>
          {l(
            "拖动或按方向键移动分割线。支持两份精修 JSON 或两张 PNG、JPG、WebP。文件只在此页处理。",
            "Drag or use arrow keys. Open two refinement JSON reports or PNG, JPG or WebP screenshots. Files stay on this page.",
          )}
        </p>
        {diff && (
          <p role="alert">
            {l(
              "宽高比不同，按比例留边显示。请使用同尺寸截图复核。",
              "Different aspect ratios. Use matching screenshots to verify.",
            )}
          </p>
        )}
        {warning && <p role="alert">{warning}</p>}
        <button
          onClick={() => {
            setFiles(reset);
            slide(50);
            error("");
          }}
        >
          <RefreshCw />
          {l("还原官网示例", "Reset site example")}
        </button>
      </aside>
    </div>
  );
}
const timeout = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export default function Refinement({ a, record }) {
  const { en, l, online, deliver } = a;
  const [mode, tab] = useState(0),
    [source, sourceSet] = useState("home"),
    [width, resize] = useState(() => (innerWidth <= 600 ? 390 : 1440)),
    [reload, refresh] = useState(0);
  const [data, set] = useState(null),
    [ids, pair] = useState([0, 1]),
    [next, select] = useState(0);
  const [state, status] = useState("loading"),
    [trace, result] = useState(null),
    [files, setFiles] = useState(reset),
    [error, fail] = useState("");
  const frame = useRef(),
    canvas = useRef(),
    controller = useRef(),
    [scale, zoom] = useState(1);
  const [more, expand] = useState(false);
  const imported = source === "file",
    height = width < 600 ? 844 : 900;
  const src = online
    ? "./?measure=1#" + source
    : source === "lab"
      ? "/lab?measure=1#lab"
      : source === "collection"
        ? "/library?measure=1"
        : "/?measure=1";
  const analysis = useMemo(() => (data ? analyze(data) : null), [data]);
  function shift(direction) {
    const win = frame.current?.contentWindow;
    if (!win) return;
    win.scrollBy({
      top: direction * Math.round(height * 0.72),
      behavior: "instant",
    });
    result(null);
    set(capture(win));
  }
  function cancel() {
    controller.current?.abort();
  }
  function start() {
    cancel();
    set(null);
    result(null);
    status("loading");
    fail("");
    select(0);
  }
  function resetView(value, w = width) {
    start();
    sourceSet(value);
    resize(w);
    refresh((x) => x + 1);
  }
  useEffect(() => () => cancel(), []);
  const language = useRef(en);
  useEffect(() => {
    if (language.current === en) return;
    language.current = en;
    if (frame.current && state === "ready") resetView(source);
  }, [en]);
  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      zoom(Math.min(w / (data?.width || width), h / (data?.height || height)));
    });
    ro.observe(canvas.current);
    return () => ro.disconnect();
  }, [data, width, mode, height]);
  async function ready() {
    const node = frame.current,
      win = node?.contentWindow;
    if (!win) return;
    cancel();
    const task = (controller.current = new AbortController());
    try {
      const target =
        source === "lab"
          ? ".labTop10"
          : source === "home"
            ? ".hero h1"
            : ".pageCard,.entry,.work,.card,.gallery article";
      for (let i = 0; i < 110 && !task.signal.aborted; i++) {
        if (win.document.querySelector(target)) break;
        await timeout(100);
      }
      if (task.signal.aborted) return;
      if (!win.document.querySelector(target)) throw Error();
      await win.document.fonts.ready;
      await timeout(300);
      if (task.signal.aborted) return;
      const view = capture(win);
      if (view.boxes.length < 2) throw Error();
      set(view);
      status("ready");
    } catch {
      if (!task.signal.aborted) status("failed");
    }
  }
  async function importRun(file) {
    try {
      const report = await loadReport(file);
      if (report.data.boxes.length < 2) throw Error();
      const t = report.stability;
      if (
        t &&
        (!Number.isFinite(t.peak) ||
          !Number.isFinite(t.frames) ||
          !Number.isFinite(t.ms) ||
          !Array.isArray(t.rows) ||
          t.rows.length > 32 ||
          !t.rows.every(
            (r) =>
              typeof r?.label === "string" &&
              typeof r.anchor === "string" &&
              [
                r.dx,
                r.dy,
                r.dw,
                r.dh,
                r.peak,
                r.scroll,
                r.frames,
                r.missing,
              ].every(Number.isFinite),
          ))
      )
        throw Error();
      start();
      sourceSet("file");
      set(report.data);
      status("ready");
      result(t || null);
    } catch {
      fail(
        l(
          "请选择 Skill 12.0 生成的有效精修 JSON。",
          "Choose a valid Skill 12.0 refinement JSON.",
        ),
      );
    }
  }
  useEffect(() => {
    if (!data) return;
    const find = (test, fallback) => {
      const i = data.boxes.findIndex(test);
      return i === -1 ? fallback : i;
    };
    const title = find(
      (x) => x.level === 1,
      find(
        (x) => x.role === "heading",
        find(
          (x) => x.family === "nav" && x.zone === "content",
          find((x) => x.role === "control", 0),
        ),
      ),
    );
    const other = find(
      (x, i) => i !== title && (mode === 1 ? x.level === 2 : x.role === "text"),
      find(
        (x, i) =>
          i !== title &&
          x.zone === data.boxes[title].zone &&
          x.role === "control",
        title === 0 ? 1 : 0,
      ),
    );
    pair(
      mode === 3 && analysis.groups.length
        ? analysis.issues.length
          ? [analysis.issues[0].a, analysis.issues[0].b]
          : analysis.groups[0].slice(0, 2)
        : [title, other],
    );
    select(0);
    expand(false);
  }, [data, mode]);
  function pick(id, idx = next) {
    if (mode === 2) idx = 0;
    pair((s) =>
      s[1 - idx] === id ? [s[1], s[0]] : s.map((x, i) => (i === idx ? id : x)),
    );
    select(1 - idx);
  }
  async function run() {
    cancel();
    const task = (controller.current = new AbortController());
    if (frame.current?.contentWindow.scrollY)
      frame.current.contentWindow.scrollTo({ top: 0, behavior: "instant" });
    status("testing");
    result(null);
    fail("");
    try {
      const win = frame.current.contentWindow;
      const sample = await trackLayout(
        {
          scenario:
            source === "lab" ? "lab" : source === "home" ? "hero" : "still",
          wait: 700,
        },
        win,
        task.signal,
      );
      if (!task.signal.aborted) {
        result(sample);
        set(capture(win));
        status("ready");
      }
    } catch {
      if (!task.signal.aborted) {
        status("ready");
        fail(
          l(
            "未测到稳定锚点，请重新载入页面。",
            "No stable anchors. Reload the preview.",
          ),
        );
      }
    }
  }
  const boxes = data?.boxes || [],
    [first, second] = ids.map((i) => boxes[i]);
  const stats = first && second ? compareBoxes(first, second) : null;
  const pending = state === "testing";
  const records = analysis?.issues || [];
  const text = (t) => t[+en];
  const item = (i) => label(boxes[i]);
  const list = mode === 1 ? ["start", "center", "end"] : ["gap", "overlap"];
  const names = {
    start: l("左边 / 顶边", "Left / Top"),
    center: l("中心", "Center"),
    end: l("右边 / 底边", "Right / Bottom"),
    gap: l("边缘距离", "Gap"),
    overlap: l("投影重叠", "Overlap"),
  };
  const evidence = stats
    ? [
        text(tools[mode].slice(1)) + " · " + data.width + " × " + data.height,
        ...[0, 1].slice(0, mode === 2 ? 1 : 2).map((i) => {
          const b = boxes[ids[i]];
          return (
            (i ? "B " : "A ") +
            label(b) +
            " · " +
            b.x +
            ", " +
            b.y +
            " · " +
            b.w +
            " × " +
            b.h +
            " · " +
            b.size +
            "px / " +
            b.weight
          );
        }),
        ...(mode <= 1
          ? list.map(
              (k) =>
                names[k] + " · X " + stats.x[k] + " / Y " + stats.y[k] + " px",
            )
          : []),
        ...(mode === 3
          ? records
              .filter((x) => x.a === ids[0] && x.b === ids[1])
              .map((x) => text(fields[x.field]) + " " + x.from + " → " + x.to)
          : []),
      ].join("\n")
    : "";
  const traceNote = trace
    ? l("最大偏移 ", "Peak shift ") +
      px(trace.peak) +
      " / " +
      trace.frames +
      l(" 帧", " frames") +
      (trace.missing ? l(" · 锚点变化", " · anchors changed") : "")
    : "";
  const note = mode === 5 ? traceNote : evidence;
  const summary = () =>
    [
      "# Design Studio 12.0 · " + l("界面精修", "Refinement"),
      source +
        " / " +
        data.width +
        " × " +
        data.height +
        " · scrollY " +
        (data.scroll || 0),
      evidence,
      ...analysis.warnings.map(
        (x) =>
          text(warnings[x.key]) +
          " " +
          (x.id === undefined ? x.value : item(x.id)),
      ),
      ...records.map(
        (x) =>
          item(x.a) +
          " / " +
          item(x.b) +
          " · " +
          text(fields[x.field]) +
          " " +
          x.from +
          " → " +
          x.to,
      ),
      traceNote,
      ...(trace?.rows || []).map((r) =>
        [
          r.label,
          r.anchor,
          px(r.peak),
          "Δx " + r.dx,
          "Δy " + r.dy,
          "Δw " + r.dw,
          "Δh " + r.dh,
          "scroll " + r.scroll,
        ].join(" · "),
      ),
      l(
        "层级与样式差异供人工复核。",
        "Review hierarchy and style differences manually.",
      ),
    ].join("\n\n");

  return (
    <section
      className="rf"
      aria-label={l("专业界面精修", "Interface refinement")}
    >
      <div className="rfBar">
        <h3>
          <ScanLine />
          {l("界面精修", "Refinement")}
        </h3>
        <div className="rfTabs">
          {tools.map(([Icon, zh, eng], i) => (
            <button
              key={i}
              aria-pressed={mode === i}
              disabled={pending}
              onClick={() => tab(i)}
            >
              <Icon />
              {l(zh, eng)}
            </button>
          ))}
        </div>
      </div>
      <div hidden={mode === 4}>
        <div className="rfTools">
          <select
            aria-label={l("检查页面", "Review page")}
            value={source}
            onChange={(e) => resetView(e.target.value)}
            disabled={pending}
          >
            <option value="home">{l("官网首页", "Home")}</option>
            <option value="collection">{l("作品库", "Gallery")}</option>
            <option value="lab">{l("动效实验室", "Motion Lab")}</option>
            {imported && (
              <option value="file">{l("外部项目", "Imported")}</option>
            )}
          </select>
          {imported ? (
            <small>
              {data?.width} × {data?.height}
            </small>
          ) : (
            <>
              <select
                aria-label={l("视口宽度", "Viewport width")}
                value={width}
                disabled={pending}
                onChange={(e) => resetView(source, +e.target.value)}
              >
                {[1440, 1024, 768, 390, 320].map((w) => (
                  <option key={w} value={w}>
                    {w} px
                  </option>
                ))}
              </select>
              <button
                title={l("重新测量", "Measure again")}
                disabled={pending}
                onClick={() => resetView(source)}
              >
                <RefreshCw />
              </button>
            </>
          )}
          {data && !imported && source !== "lab" && mode !== 5 && (
            <>
              <button
                disabled={!data.scroll}
                title={l("向上翻页", "Previous screen")}
                onClick={() => shift(-1)}
              >
                <ArrowUp />
              </button>
              <button
                disabled={data.scroll >= data.maxScroll}
                title={l("向下翻页", "Next screen")}
                onClick={() => shift(1)}
              >
                <ArrowDown />
              </button>
            </>
          )}
          <div className="rfSpacer" />
          <ImageFile handle={importRun}>
            {l("导入精修 JSON", "Import JSON")}
          </ImageFile>
          <button
            disabled={!stats || pending}
            onClick={() => deliver(summary(), "refinement.md")}
          >
            <Download />
            {l("导出测量", "Export MD")}
          </button>
        </div>
        <div className="rfBody">
          <div className="rfCanvas" ref={canvas}>
            <div
              className={
                "rfStage" + ((data?.width || width) < 600 ? " rfNarrow" : "")
              }
              style={{
                width: (data?.width || width) * scale,
                height: (data?.height || height) * scale,
              }}
            >
              {imported ? (
                <img
                  alt={l("本机报告截图", "Local report screenshot")}
                  src={data.image}
                />
              ) : (
                <iframe
                  ref={frame}
                  key={reload}
                  title={l("测量画布", "Inspection viewport")}
                  tabIndex={-1}
                  aria-hidden
                  style={{ width, height, transform: "scale(" + scale + ")" }}
                  src={src}
                  onLoad={ready}
                />
              )}
              {stats && mode !== 5 && (
                <Overlay data={data} mode={mode} ids={ids} pick={pick} />
              )}
            </div>
            {state === "loading" && (
              <span role="status">{l("正在读取页面…", "Measuring page…")}</span>
            )}
            {state === "failed" && (
              <button onClick={() => resetView(source)}>
                {l("无法测量，点击重试", "Measurement failed. Retry")}
              </button>
            )}
          </div>
          <aside>
            {error && <p role="alert">{error}</p>}
            {stats && mode !== 5 && (
              <>
                <p>
                  {mode === 2
                    ? l(
                        "按字号与字重估算当前视口阅读顺序，点选查看位置。",
                        "Estimated type order by size and weight. Select to locate.",
                      )
                    : l(
                        "在画面中依次点选两个元素，或从列表选择。",
                        "Pick two elements on the canvas or use the lists.",
                      )}
                </p>
                {[first, second].slice(0, mode === 2 ? 1 : 2).map((b, i) => (
                  <div key={i} className={"rfNode rf" + i}>
                    <button
                      aria-pressed={mode === 2 || next === i}
                      onClick={() => select(i)}
                    >
                      {i ? "B" : "A"}
                    </button>
                    <select
                      aria-label={l("元素 ", "Element ") + (i ? "B" : "A")}
                      value={ids[i]}
                      onChange={(e) => pick(+e.target.value, i)}
                    >
                      {boxes.map((b, j) => (
                        <option key={j} value={j}>
                          {j + 1} · {label(b)}
                        </option>
                      ))}
                    </select>
                    <small>
                      {b.w} × {b.h}　X {b.x}　Y {b.y}
                    </small>
                  </div>
                ))}
                {mode < 2 && (
                  <>
                    <div className="rfGrid">
                      <small>CSS px</small>
                      <small>X</small>
                      <small>Y</small>
                      {list.map((k) => (
                        <React.Fragment key={k}>
                          <span>{names[k]}</span>
                          {["x", "y"].map((axis) => (
                            <b
                              key={axis}
                              className={
                                mode === 1 && Math.abs(stats[axis][k]) <= 1
                                  ? "rfGood"
                                  : ""
                              }
                            >
                              {stats[axis][k]}
                            </b>
                          ))}
                        </React.Fragment>
                      ))}
                    </div>
                    <p>
                      {mode === 0
                        ? l(
                            "距离为 0 时，两框在该轴接触或重叠。",
                            "Zero means touching or overlapping along this axis.",
                          )
                        : l(
                            "B 相对 A 的偏移。绿色表示误差在 1 px 内。",
                            "B relative to A. Green means within 1 px.",
                          )}
                    </p>
                  </>
                )}
                {mode === 2 && (
                  <>
                    {analysis.warnings.map((r, i) => (
                      <p key={i} className="rfWarn">
                        {text(warnings[r.key])} ·{" "}
                        {r.id === undefined ? r.value : item(r.id)}
                      </p>
                    ))}
                    {analysis.type.slice(0, more ? 450 : 6).map((i) => (
                      <button
                        className="rfLine"
                        key={i}
                        aria-pressed={ids[0] === i}
                        onClick={() => pick(i)}
                      >
                        <span>{item(i)}</span>
                        <b>
                          {boxes[i].size}px / {boxes[i].weight}
                        </b>
                      </button>
                    ))}
                    {analysis.type.length > 6 && (
                      <button onClick={() => expand(!more)}>
                        {more ? l("收起", "Less") : l("展开全部", "All")}
                        <ChevronDown />
                      </button>
                    )}
                  </>
                )}
                {mode === 3 && (
                  <>
                    <h4>
                      {analysis.groups.length}
                      {l(" 组同类组件", " peer groups")} · {records.length}
                      {l(" 项差异", " variations")}
                    </h4>
                    {records.map((r, i) => (
                      <button
                        className="rfLine"
                        key={i}
                        onClick={() => pair([r.a, r.b])}
                        aria-pressed={ids[0] === r.a && ids[1] === r.b}
                      >
                        <span>
                          {text(fields[r.field])} · {item(r.b)}
                        </span>
                        <b>
                          {r.from} / {r.to}
                        </b>
                      </button>
                    ))}
                    <p>
                      {l(
                        "同组每个属性展示一对代表差异，请核对状态和用途。",
                        "One example per property in each group. Check state and intent.",
                      )}
                    </p>
                    <div className="rfGrid">
                      <small>{l("属性", "Style")}</small>
                      <small>A</small>
                      <small>B</small>
                      {Object.entries(fields).map(([k, v]) => (
                        <React.Fragment key={k}>
                          <span>{text(v)}</span>
                          <b>{first[k]}</b>
                          <b>{second[k]}</b>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
            {mode === 5 && (
              <>
                <h3>{l("持久控件位移", "Anchor drift")}</h3>
                {!imported && (
                  <>
                    <p>
                      {source === "lab"
                        ? l(
                            "依次切换实验室四个分区，逐帧跟踪两层导航。",
                            "Cycle through all lab tabs and track both navigation bars.",
                          )
                        : source === "home"
                          ? l(
                              "前进一项再返回，跟踪主导航、轮播控制区和页面滚动。",
                              "Advance and return. Track navigation, carousel controls and scroll.",
                            )
                          : l(
                              "连续采样作品库顶部导航。",
                              "Sample the gallery navigation at rest.",
                            )}
                    </p>
                    <button
                      className="rfRun"
                      disabled={!data || pending}
                      onClick={run}
                    >
                      <Activity />
                      {pending
                        ? l("检测中…", "Measuring…")
                        : l("开始检测", "Run test")}
                    </button>
                  </>
                )}
                {trace ? (
                  <div aria-live="polite">
                    <h4
                      className={
                        trace.peak > 1 || trace.missing ? "rfWarn" : "rfGood"
                      }
                    >
                      {traceNote}
                    </h4>
                    {trace.rows.map((r, i) => (
                      <div className="rfStep" key={i}>
                        <b>
                          {r.label} · {px(Math.max(r.peak, r.scroll))}
                        </b>
                        <small>
                          {r.anchor}　ΔX {r.dx}　ΔY {r.dy}　ΔW {r.dw}　ΔH {r.dh}
                          　↕ {r.scroll}
                        </small>
                      </div>
                    ))}
                  </div>
                ) : (
                  imported && (
                    <p>
                      {l(
                        "此报告没有位移记录。",
                        "No stability trace in this report.",
                      )}
                    </p>
                  )
                )}
                <p>
                  {l(
                    "比较位置、尺寸和滚动相对起点的最大变化，超过 1 CSS px 或锚点变化需要复核。此项独立于 CLS。",
                    "Review changes above 1 CSS px or a change in anchors. Measures peak position, size and scroll drift separately from CLS.",
                  )}
                </p>
              </>
            )}
            {note && (
              <button
                className="rfLog"
                onClick={() =>
                  record(
                    a,
                    mode === 5
                      ? source + " " + data.width + " · " + note
                      : note,
                  )
                }
              >
                <Plus />
                {l("记入设计经验", "Record finding")}
              </button>
            )}
          </aside>
        </div>
      </div>
      {mode === 4 && (
        <Compare l={l} online={online} files={files} setFiles={setFiles} />
      )}
    </section>
  );
}
