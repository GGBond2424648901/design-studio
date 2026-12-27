import React, {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { useEnglish } from "./locale";
const LiquidGlass = lazy(() => import("./glass/LiquidGlass"));
const locationHash = () => location.hash;
function watch(fn) {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
}
export default function Lab({ online = false, preset, gate, paused }) {
  const en = useEnglish(),
    frame = useRef(null);
  const hash = useSyncExternalStore(watch, locationHash);
  const glass = /^#lab\/glass(?:\/(center|color|merge|forest))?$/.exec(hash);
  const base = online ? "./lab/index.html" : "/lab/index.html";
  useEffect(() => {
    const open = (e) => {
      if (
        e.origin !== location.origin ||
        !frame.current ||
        e.source !== frame.current.contentWindow ||
        e.data?.type !== "studio-glass"
      )
        return;
      if (!online && location.pathname !== "/lab")
        location.assign("/lab#lab/glass/center");
      else location.hash = "lab/glass/center";
    };
    window.addEventListener("message", open);
    return () => window.removeEventListener("message", open);
  }, [online]);
  if (glass)
    return (
      <Suspense
        fallback={
          <p role="status" style={{ padding: 32 }}>
            {en ? "Loading Liquid Glass…" : "正在加载液态玻璃…"}
          </p>
        }
      >
        <LiquidGlass
          active={glass[1] || "center"}
          gate={gate}
          paused={paused}
        />
      </Suspense>
    );
  return (
    <iframe
      ref={frame}
      className="lab"
      title="Motion Playground 3.0"
      src={
        base +
        (preset == null ? "" : "?preset=" + encodeURIComponent(preset)) +
        (hash === "#lab/library" ? "#library" : "")
      }
    />
  );
}
