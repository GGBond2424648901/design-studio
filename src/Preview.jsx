import { tx } from "./locale";
import { Vote } from "./Community";
import { Attribution } from "./Attribution";
import { useRef, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Columns2,
  FolderPlus,
  Pause,
  Play,
  Monitor,
  Tablet,
  Smartphone,
  Info,
  Copy,
  RotateCcw,
  Maximize,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { PreviewReel, vaultMedia, useVisible, useReduced } from "./Motion";
export const thumb = (w) =>
  w.cover ||
  (w.previewReady === false
    ? "/art/lumen.webp"
    : (w.vault ? vaultMedia : "") + "/gallery/" + w.id + ".webp");
import {Btn} from "./Hero";
export {Btn};
export function Film({ w, small = false, paused = false }) {
  const reduced = useReduced();
  const ref = useRef(null),
    visible = useVisible(ref),
    phase = useRef(0.38),
    [play, toggle] = useState(small || !reduced),
    [rate, set] = useState(1);
  useEffect(() => {
    if (!small) toggle(!reduced);
  }, [reduced, small]);
  useEffect(() => {
    if (!visible) return;
    if (paused) {
      window.paintCase(ref.current, w.g, w.j, phase.current);
      return;
    }
    let id,
      last = performance.now();
    const draw = (now) => {
      if (!ref.current) return;
      if (now - last >= (small ? 30 : 12) || !id) {
        if (play)
          phase.current =
            (phase.current +
              (Math.min(80, now - last) * rate) / (1000 * w.period)) %
            1;
        window.paintCase(ref.current, w.g, w.j, phase.current);
        last = now;
      }
      if (play) id = requestAnimationFrame(draw);
    };
    draw(last);
    return () => cancelAnimationFrame(id);
  }, [visible, w, play, rate, paused]);
  const c = (
    <canvas ref={ref} width={small ? 540 : 1440} height={small ? 297 : 792} />
  );
  if (small) return c;
  return (
    <div className="movie">
      {c}
      <div className="bar">
        <Btn
          icon={play ? Pause : Play}
          name={play ? "暂停" : "播放"}
          onClick={() => toggle(!play)}
        />
        <button
          onClick={() => {
            phase.current = 0;
            toggle(true);
          }}
        >
          重播
        </button>
        {[0.25, 0.5, 1, 2].map((n) => (
          <button
            className={rate === n ? "active" : ""}
            key={n}
            onClick={() => set(n)}
          >
            {tx(n)}×
          </button>
        ))}
      </div>
    </div>
  );
}
export function Frame({ w, mini = false }) {
  const [ready, setReady] = useState(false);
  if (w.community)
    return (
      <div className="postFrame">
        <img src={w.cover} alt={w.title} />
        <div>
          <strong>{w.title}</strong>
          <p>{w.note}</p>
          <a href={"/u/" + w.creator}>@{w.creator}</a>　
          <a href={w.credits.reference} rel="noreferrer" target="_blank">
            {tx("访问原作")} ↗
          </a>
        </div>
      </div>
    );
  if (w.previewReady === false)
    return (
      <div className="empty">该作品仅提供原作链接，请通过上方出处访问。</div>
    );
  return w.period ? (
    <Film w={w} small={mini} />
  ) : (
    <iframe
      className={ready ? "frame-ready" : "frame-wait"}
      onLoad={() => setReady(true)}
      title={w.title}
      src={w.seven==="affect"?w.src+"&theme="+document.documentElement.dataset.theme:mini && w.src.startsWith("/") ? w.src + "&mini=1" : w.src}
      tabIndex={mini ? -1 : 0}
      sandbox={
        w.src.startsWith("http")
          ? "allow-scripts allow-same-origin" +
            (w.group === "gl" ? " allow-downloads" : "")
          : undefined
      }
      referrerPolicy="no-referrer"
    />
  );
}
export function Card({ w, ctx }) {
  const [hover, set] = useState(false);
  const { likes, like, add, compare, pair, view } = ctx;
  return (
    <article
      className="card"
      onMouseEnter={() => set(true)}
      onMouseLeave={() => set(false)}
    >
      <button
        className="entry"
        onClick={() => view(w)}
        aria-label={"体验 " + w.title}
      >
        <div className="cover">
          {w.seven ? (hover && !ctx.blocked && !ctx.paused?<div className="live7"><Frame w={w} mini/></div>:<img className="postCover" src={w.cover} alt="" loading="lazy"/>) : w.community ? (
            <img className="postCover" src={w.cover} alt="" loading="lazy" />
          ) : w.period ? (
            <Film w={w} small paused={ctx.paused || ctx.blocked} />
          ) : (
            <PreviewReel
              w={w}
              hover={hover}
              paused={ctx.paused}
              blocked={ctx.blocked}
            />
          )}
          {w.community && <span className="stamp">社区投稿</span>}
          {(w.round === 3 || w.seven) && <span className="stamp">{w.provider}</span>}
          {w.project && (
            <span className="stamp">
              {tx(w.pages > 1 ? w.pages + " 页" : w.kind)}
            </span>
          )}
          {w.origin && <span className="stamp">{w.origin}</span>}
          <span className="viewmark">
            {tx("体验")} <ArrowUpRight size={15} />
          </span>
        </div>
        <div className="cap">{w.title}</div>
        <div className="meta">
          {[
            ...new Set([
              w.category,
              ...(w.project
                ? [w.industry, w.provider]
                : w.vault
                  ? [
                      w.kind,
                      ...(w.family === "evil" ? [w.tags.split(" ")[1]] : []),
                    ]
                  : w.tags.split(" ").slice(0, 2)),
            ]),
          ].map((t) => (
            <span key={t}>{tx(t)}</span>
          ))}
        </div>
      </button>
      <Vote {...{ ctx, w }} />
      <div className={"tools " + (likes.includes(w.id) ? "saved" : "")}>
        <Btn
          icon={Columns2}
          name="加入对比"
          active={pair.includes(w.id)}
          onClick={() => compare(w)}
        />
        <Btn icon={FolderPlus} name="加入灵感板" onClick={() => add(w)} />
        <Btn
          icon={Bookmark}
          name={likes.includes(w.id) ? "取消收藏" : "收藏作品"}
          active={likes.includes(w.id)}
          onClick={() => like(w)}
        />
      </div>
    </article>
  );
}
export function Detail({ w, ctx, close, lab }) {
  const [size, set] = useState(0),
    [info, toggle] = useState(false),
    [rev, reload] = useState(0);
  const [sub, pickSub] = useState(0);
  const routes = [{ title: "首页", src: w.src }, ...(w.routes || [])];
  const { likes, like, add, compare, pair, copy } = ctx;
  return (
    <div className="detail overlay" role="dialog" aria-label={w.title}>
      <div className="toolbar">
        <Btn icon={X} name="关闭预览" onClick={close} />
        <strong>{w.title}</strong>
        <button className="wb-trigger" onClick={() => openCode(w.id)}>
          {tx(w.community && !w.approvedCode ? "作品资料" : "查看源码")}
        </button>
        <div className="devices">
          {[Monitor, Tablet, Smartphone].map((icon, i) => (
            <Btn
              key={i}
              icon={icon}
              name={["桌面", "平板", "手机"][i]}
              active={size === i}
              onClick={() => set(i)}
            />
          ))}
        </div>
        <div className="actions">
          <Vote {...{ ctx, w }} />
          <Btn
            icon={RotateCcw}
            name="重新载入"
            onClick={() => reload(rev + 1)}
          />
          <Btn
            icon={Maximize}
            name="全屏"
            onClick={() => {
              if (document.fullscreenElement) document.exitFullscreen();
              else document.querySelector(".detail").requestFullscreen?.();
            }}
          />
          <Btn
            icon={Columns2}
            name="加入对比"
            active={pair.includes(w.id)}
            onClick={() => compare(w)}
          />
          <Btn icon={FolderPlus} name="加入灵感板" onClick={() => add(w)} />
          <Btn
            icon={Bookmark}
            name={likes.includes(w.id) ? "取消收藏" : "收藏作品"}
            active={likes.includes(w.id)}
            onClick={() => like(w)}
          />
          <Btn
            icon={Info}
            name="作品资料"
            active={info}
            onClick={() => toggle(!info)}
          >
            <span>资料</span>
          </Btn>
        </div>
      </div>
      <Attribution item={w} />
      {w.project && routes.length > 1 && (
        <div role="navigation" className="project-pages" aria-label="项目页面">
          <strong>{routes.length} 页</strong>
          {routes.map((r, i) => (
            <button
              key={r.src}
              title={r.original || r.title}
              aria-pressed={i === sub}
              onClick={(e) => {
                pickSub(i);
                reload((v) => v + 1);
                e.currentTarget.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                });
              }}
            >
              {r.title}
            </button>
          ))}
        </div>
      )}
      <div className="stage">
        <div
          className="viewport"
          style={{
            maxWidth: ["100%", "800px", "390px"][size],
            backgroundImage: w.src ? "url(" + thumb(w) + ")" : undefined,
          }}
        >
          <Frame
            key={rev + "-" + sub}
            w={sub ? { ...w, src: routes[sub].src } : w}
          />
        </div>
        {info && (
          <aside className="info">
            <small>
              {w.kind}　/　{w.category}
            </small>
            <h2>{w.title}</h2>
            <p>{w.note}</p>
            <div className="tags">
              {w.tags.split(" ").map((s, i) => (
                <span key={i}>{s}</span>
              ))}
            </div>
            <h4>{w.author}</h4>
            <a
              href={"/report?id=" + encodeURIComponent(w.id)}
              className="byline"
            >
              纠错与版权反馈 ↗
            </a>
            {w.vault && (
              <p>
                {w.author} · {w.commit?.slice(0, 9) || w.sha256?.slice(0, 9)}
                <br />
                卡片播放实录，打开后使用本地预览。
              </p>
            )}
            {w.source && (
              <p>
                参考来源　{w.source}
                <br />
                画面为实验室绘制的交互示意。
              </p>
            )}
            <p>{w.license}</p>
            {w.repo && (
              <p>
                本地运行示范。部分字体、图片及依赖已本地化，外站跳转和表单提交受限。
              </p>
            )}
            <Attribution mini author={false} item={w} />
            {w.period && (
              <button className="chip" onClick={() => lab(w.preset)}>
                <SlidersHorizontal size={15} />
                试调相关预设
              </button>
            )}
            <p>
              <button className="primary" onClick={() => copy(location.href)}>
                复制体验链接
              </button>
            </p>
          </aside>
        )}
      </div>
    </div>
  );
}
import { openCode } from "./Workbench";
