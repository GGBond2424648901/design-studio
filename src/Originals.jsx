import {tx} from "./locale";
import { Attribution } from "./Attribution";
import React, { useState, useEffect, useRef } from "react";
import { Code2, X, Play, Images } from "lucide-react";
import { Layer, openCode } from "./Workbench";
const groups = {
  scroll: "网站模板",
  components: "组件",
  bg: "着色器",
  cta: "页面区块",
  systems: "产品界面",
};
const medium = (x) => !x.media ? "原作出处" : (x.medium === "video" ? "原站视频" : "原站图片");
const access = (x) =>
  x.brand
    ? "关联仓库"
    : x.markup
      ? "HTML 片段"
      : x.design
        ? "社区资料"
        : "参考资料";
export function OriginalFilter({ mode, filter, group, select, source }) {
  return (
    <div className="og-filter">
      {Object.entries({
        "": "全部原作",
        video: "原站视频",
        embed: "可尝试交互",
        markup: "HTML 片段",
        brand: "关联仓库",
        mobile: "有移动版",
      }).map(([k, v]) => (
        <button key={k} aria-pressed={mode === k} onClick={() => filter(k)}>
          {tx(v)}
        </button>
      ))}
      {(!source || source === "Scrolltide") && (
        <select
          aria-label="Scrolltide 分类"
          value={group}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">Scrolltide 分类</option>
          {Object.entries(groups).map(([k, v]) => (
            <option value={k} key={k}>
              {tx(v)}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
function Media({ x, large = false, mobile = false, paused = false }) {
  const root = useRef(null),
    [on, set] = useState(large),
    [fail, error] = useState(false);
  useEffect(() => {
    if (large) return;
    const obs = new IntersectionObserver(
      (entries) => set(entries[0].isIntersecting),
      { threshold: 0.15 },
    );
    obs.observe(root.current);
    return () => obs.disconnect();
  }, [large]);
  const url = mobile ? x.mobile : x.media;
  return (
    <div ref={root} className="og-media">
      {!url ? <span>预览未开放 · 请查看原始出处</span> : fail ? (
        <span>原站媒体暂不可用 · 请查看来源</span>
      ) : (
        on &&
        (x.medium === "video" ? (
          <video
            src={url + (paused && !large ? "#t=0.1" : "")}
            muted
            loop
            playsInline
            autoPlay={large || !paused}
            controls={large}
            preload={paused && !large ? "metadata" : "auto"}
            onError={() => error(true)}
          />
        ) : (
          <img
            alt={x.title}
            referrerPolicy="no-referrer"
            src={url}
            onError={() => error(true)}
          />
        ))
      )}
    </div>
  );
}
function Focus({ x, pick, style }) {
  const [view, change] = useState("media"),
    [started, set] = useState(false);
  const site = x.pageURL || x.website;
  return (
    <Layer label={tx("原作预览")} close={() => pick("")} kind="og-focus">
      <div className="wb-top">
        <b>{x.title}</b>
        <span>
          {x.site}　/　{x.category}
        </span>
        <button aria-label="关闭原作" onClick={() => pick("")}>
          <X size={18} />
        </button>
      </div>
      <div className="wb-bar">
        <button aria-pressed={view === "media"} onClick={() => change("media")}>
          {tx(medium(x))}
        </button>
        {x.mobile && (
          <button
            aria-pressed={view === "mobile"}
            onClick={() => change("mobile")}
          >
            {tx("移动版")}
          </button>
        )}
        {x.embed && site && (
          <button aria-pressed={view === "live"} onClick={() => change("live")}>
            {tx("体验官网")}
          </button>
        )}
        {x.group === "styles" && (
          <button onClick={() => style(x.ref)}>风格参数</button>
        )}
        <button className="wb-cta" onClick={() => openCode("ref-" + x.ref)}>
          <Code2 size={16} />
          {tx(x.brand || x.markup ? "查看源码" : "查看资料")}与下载
        </button>
      </div>
      <Attribution item={x} author={false} />
      <div className="og-canvas">
        {view === "live" ? (
          <>
            {!started && <span>正在连接原站…</span>}
            <iframe
              sandbox="allow-scripts"
              referrerPolicy="no-referrer"
              title={x.title}
              src={site}
              onLoad={() => set(true)}
            />
          </>
        ) : (
          <Media x={x} key={view} large mobile={view === "mobile"} />
        )}
      </div>
      <div className="wb-info">
        {x.site === "Scrolltide" && <span>{x.access}</span>}
        {view === "live"
          ? "官网为实时页面，可能与采集版本不同。如遇白屏、登录或功能受限，请切回原图或打开官网。"
          : !x.media ? "可通过参考链接访问原始作品。" : x.medium === "video"
            ? "播放原站影片，需联网。未获得模板工程或付费提示词。"
            : "图片来自原作目录，需联网。" +
              (x.embed ? "可尝试在站内体验当前官网。" : "未确认官网支持嵌入。")}
        　{access(x)}
      </div>
    </Layer>
  );
}
export default function Originals({
  rows,
  all,
  selected,
  pick,
  style,
  paused,
}) {
  const x = all.find((r) => r.ref === selected);
  return (
    <>
      <div className="og-grid">
        {rows.map((r) => (
          <article key={r.ref}>
            <button
              className="og-open"
              onClick={() => pick(r.ref)}
              aria-label={"预览 " + r.title}
            >
              {!x ? (
                <Media x={r} paused={paused} key={paused ? "still" : "play"} />
              ) : null}
              <span>
                {r.medium === "video" ? (
                  <Play size={12} />
                ) : (
                  <Images size={12} />
                )}
                {medium(r)}
              </span>
            </button>
            <div className="og-meta">
              <button onClick={() => pick(r.ref)}>
                <strong>{r.title}</strong>
                <small>
                  {r.site}　/　
                  {r.site === "Scrolltide" ? groups[r.group] : r.category}
                </small>
              </button>
              <button
                aria-label={access(r) + " · " + r.title}
                onClick={() => openCode("ref-" + r.ref)}
              >
                <Code2 size={15} />
                {access(r)}
              </button>
            </div>
          </article>
        ))}
      </div>
      {x && <Focus key={x.ref} {...{ x, pick, style }} />}
    </>
  );
}
