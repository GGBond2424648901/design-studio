import { tx } from "./locale";
import React, {
  useEffect,
  useState,
  useSyncExternalStore,
  useRef,
} from "react";
import reelData from "./reels.json";

const pref = matchMedia("(prefers-reduced-motion: reduce)");
const listen = (run) => {
  pref.addEventListener("change", run);
  return () => pref.removeEventListener("change", run);
};
export const useReduced = () =>
  useSyncExternalStore(listen, () => pref.matches);
const changes = (run) => {
  document.addEventListener("visibilitychange", run);
  return () => document.removeEventListener("visibilitychange", run);
};
export const usePageHidden = () =>
  useSyncExternalStore(changes, () => document.hidden);
const seen = new WeakMap();
const watch = new IntersectionObserver(
  (entries) => {
    for (const e of entries)
      seen.get(e.target)?.(e.isIntersecting && e.intersectionRatio > 0.025);
  },
  { threshold: [0, 0.03] },
);
export function useVisible(ref) {
  const [visible, show] = useState(false);
  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    seen.set(target, show);
    watch.observe(target);
    return () => {
      seen.delete(target);
      watch.unobserve(target);
    };
  }, [ref]);
  return visible;
}
// Avoid starting decoders mid-fling. Existing playback can continue until
// its card leaves the viewport, without re-rendering the React tree on scroll.
let lastTime = 0,
  lastTop = window.scrollY,
  quietUntil = 0;
window.addEventListener(
  "scroll",
  () => {
    const now = performance.now();
    const speed = Math.abs(scrollY - lastTop) / Math.max(1, now - lastTime);
    if (speed > 0.33) quietUntil = now + 126;
    lastTime = now;
    lastTop = scrollY;
  },
  { passive: true },
);
let nextStart = 0;
function startWhenSettled(handler, delay, video) {
  let timer,
    slot = 0;
  function attempt() {
    const now = performance.now();
    if (now >= quietUntil && video && !slot) {
      slot = Math.max(now, nextStart);
      nextStart = slot + 42;
    }
    const rest = Math.max(quietUntil, slot) - now;
    if (rest > 2) timer = setTimeout(attempt, Math.ceil(rest));
    else handler();
  }
  timer = setTimeout(attempt, delay);
  return () => clearTimeout(timer);
}
// Keep decoding limited to visible cards. A short grace period preserves the
// current frame while scrolling back or temporarily opening a dialog.
export function Clip({
  src,
  playing,
  priority = false,
  rate = 1,
  poster,
  onFailure,
}) {
  const ref = useRef(null);
  const [ready, set] = useState(false);
  useEffect(() => {
    const v = ref.current;
    let stop = false,
      object,
      controller = new AbortController();
    const prepare = async () => {
      try {
        const file = await fetch(src, { signal: controller.signal });
        if (!file.ok) throw Error("Media unavailable");
        const clip = await file.blob();
        if (stop) return;
        object = URL.createObjectURL(clip);
        v.src = object;
        v.playbackRate = rate;
      } catch (err) {
        if (!stop) onFailure?.();
      }
    };
    const t = setTimeout(prepare, priority ? 0 : 65);
    return () => {
      stop = true;
      clearTimeout(t);
      controller.abort();
      v.pause();
      v.removeAttribute("src");
      v.load();
      if (object) URL.revokeObjectURL(object);
    };
  }, [src, rate, priority]);
  useEffect(() => {
    const v = ref.current;
    if (playing && ready) v.play().catch(() => {});
    else v.pause();
  }, [playing, ready]);
  return (
    <video
      ref={ref}
      className={"reel-video " + (ready ? "loaded" : "")}
      onLoadedData={() => set(true)}
      onError={() => {
        if (ref.current?.hasAttribute("src")) onFailure?.();
      }}
      poster={poster}
      loop
      playsInline
      muted
      preload="auto"
      disablePictureInPicture
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
const vaultClip = { type: "video" };
export const vaultMedia =
  window.studioConfig?.vault || "http://127.0.0.1:4292/vault";
export function PreviewReel({ w, paused, blocked, hover }) {
  const ref = useRef(),
    seen = useVisible(ref);
  const [mounted, mount] = useState(false);
  const [failed, fail] = useState(false);
  const [ready, show] = useState(false);
  const config =
    w.previewReady === false ? null : w.vault ? vaultClip : reelData[w.id];
  const gated = !!config && !failed && seen && !paused && !blocked;
  useEffect(() => {
    if (gated && !mounted)
      return startWhenSettled(
        () => mount(true),
        hover ? 0 : 78,
        config.type === "video",
      );
    if (!seen && mounted) {
      const t = setTimeout(() => {
        mount(false);
        show(false);
      }, 1000);
      return () => clearTimeout(t);
    }
  }, [gated, hover, mounted, seen, config]);
  const poster = (w.vault ? vaultMedia : "") + "/gallery/" + w.id + ".webp";
  const playing = gated && mounted;
  const video = config?.type === "video";
  return (
    <div
      ref={ref}
      className={"thumb" + (playing ? " playing" : "")}
      data-motion={config?.type || "poster"}
    >
      <img src={poster} loading="lazy" alt="" decoding="async" />
      {mounted &&
        !failed &&
        (video ? (
          <Clip
            src={(w.vault ? vaultMedia : "") + "/reels/" + w.id + ".mp4"}
            playing={playing}
            onFailure={() => fail(true)}
            rate={w.id === "helix" ? 0.86 : 1}
          />
        ) : (
          <div className={"page-tour " + (ready ? "loaded" : "")}>
            <img
              src={"/reels/" + w.id + ".webp"}
              decoding="async"
              alt=""
              onLoad={() => show(true)}
              onError={() => fail(true)}
              style={{
                "--end": -100 + 48000 / config.height + "%",
                "--duration":
                  8.4 +
                  Math.min(4, (config.height - 480) / 212) +
                  (w.id.length % 7) * 0.32 +
                  "s",
                "--wait":
                  ((w.id.charCodeAt(0) + w.id.length * 3) % 9) * 0.1 + "s",
              }}
            />
          </div>
        ))}
    </div>
  );
}
export function ReelControl({ active, onClick }) {
  return (
    <button
      className="reel-switch"
      aria-pressed={active}
      aria-label={tx(active ? "暂停动态预览" : "播放动态预览")}
      title={tx(active ? "暂停动态预览" : "播放动态预览")}
      onClick={onClick}
    >
      <span className="wavebars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>{tx("动态预览")}</span>
    </button>
  );
}
