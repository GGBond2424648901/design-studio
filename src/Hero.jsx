import React, { useState as state, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Bookmark,
  Pause,
  Play,
} from "lucide-react";
import { tx,useEnglish } from "./locale";
import Backdrop from "./Backdrop";
import { useVisible, useReduced } from "./Motion";
export function Btn({ name, icon: Icon, active, onClick, children, ...props }) {
  return (
    <button
      data-ds={Icon===Bookmark?"save":"float"} title={tx(name)}
      aria-label={tx(name)}
      className={"icon " + (active ? "active" : "")}
      onClick={onClick}
      {...props}
    >
      <Icon
        size={19}
        strokeWidth={1.7}
        fill={active && Icon === Bookmark ? "currentColor" : "none"}
      />
      {children}
    </button>
  );
}
const slides = [
  [
    "helix",
    "Helix Form",
    "创意交互",
    "3D WebGL",
    "探索参数化几何与流动金属的实时交互。",
  ],
  [
    "forma",
    "Forma.",
    "官网设计",
    "Architecture",
    "从山水之间，走进光影塑造的建筑空间。",
  ],
  [
    "sonic",
    "Sonic",
    "电商零售",
    "Product Design",
    "以高饱和的橙色，衬托声学器件的精密质感。",
  ],
  [
    "lumen",
    "Lumen AI",
    "AI 产品",
    "Creative Assistant",
    "体验从灵感建议到逐字生成的对话过程。",
  ],
  [
    "paper-warp",
    "Warp",
    "创意交互",
    "Paper Shaders",
    "改变纹理尺度，感受光线在流动中的变化。",
  ],
];
export default function Hero({ ctx, paused, studioHref="/workshop#workshop/proposals" }) {
  const en=useEnglish();
  const reduced = useReduced(),
    ref = useRef(null),
    visible = useVisible(ref);
  const [i, slide] = state(0),
    [play, toggle] = state(!reduced);
  useEffect(() => {
    toggle(!reduced);
  }, [reduced]);
  const [focused, setFocused] = state(false);
  const shown = slides.filter(([k]) => ctx.index[k]?.previewReady);
  if (!shown.length) return null;
  const [id, title, cat, t, note] = shown[i % shown.length],
    w = ctx.index[id];
  const active = ctx.likes.includes(id);
  const change = (n) => slide((i) => (i + n + shown.length) % shown.length);
  const running = play && !paused && visible && !focused;
  return (
    <section
      aria-label={tx("精选作品")}
      onFocusCapture={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      ref={ref}
      className={"hero hero-" + i}
    >
      <Backdrop id={id} playing={running} still={reduced && !play} />
      <div className="intro">
        <div className="caption" key={id}>
          <div className="featureTag">
            <i /> STUDIO SELECT <em>/</em> 0{i + 1}
          </div>
          <h1>{title}</h1>
          <div className="genre">
            {tx(cat)}
            <span>/</span>
            {tx(t)}
          </div>
          <p>{tx(note)}</p>
        </div>
        <div className="row">
          <button className="primary" data-ds="shine" onClick={() => ctx.view(w)}>
            {tx("沉浸体验")} <ArrowUpRight size={22} />
          </button>
          <a className="proposeLink93" data-ds="float" href={studioHref}>{en?"Compare concepts":"对比设计方案"} <ArrowRight size={16}/></a>
          <Btn
            icon={Bookmark}
            name={active ? "取消收藏" : "收藏推荐"}
            active={active}
            onClick={() => ctx.like(w)}
          />
        </div>
      </div>
      <div className="runner">
        0{i + 1}
        <div className="progress">
          <div
            key={i}
            onAnimationEnd={() => {
              if (play) change(1);
            }}
            style={{ animationPlayState: running ? "running" : "paused" }}
          />
        </div>
        0{shown.length}
        <Btn icon={ArrowLeft} name="上一件" onClick={() => change(-1)} />
        <Btn icon={ArrowRight} name="下一件" onClick={() => change(1)} />
        <Btn
          icon={play ? Pause : Play}
          name={play ? "暂停轮播" : "继续轮播"}
          onClick={() => {
            toggle(!play);
            setFocused(false);
          }}
        />
      </div>
    </section>
  );
}
