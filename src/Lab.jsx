import React, {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { PresetCenter, usePresets, syncLabel } from "./PresetCenter";
import { destination } from "./presets.mjs";
import { Bookmark, Cloud, CloudOff, FolderOpen, Code2 } from "lucide-react";
import { useEnglish } from "./locale";
const LiquidGlass = lazy(() => import("./glass/LiquidGlass"));
const locationHash = () => location.hash;
function watch(fn) {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
}
export function useRail() {
  const dispose = useRef();
  return React.useCallback((node) => {
    dispose.current?.();
    dispose.current = node ? window.DSMaterial.rail(node) : null;
  }, []);
}
export default function Lab(props) {
  const device = usePresets(null, null);
  const shelf = props.shelf || device;
  const hash = useSyncExternalStore(watch, locationHash);
  if (hash === "#lab/presets")
    return (
      <main>
        <PresetCenter shelf={shelf} key={shelf.owner || "guest"} standalone />
      </main>
    );
  return (
    <LabBody
      {...props}
      shelf={shelf}
      hash={hash}
      key={shelf.owner || "guest"}
    />
  );
}
function LabBody({
  shelf,
  hash,
  online = false,
  preset,
  gate,
  paused,
  onSearch,
}) {
  const en = useEnglish(),
    frame = useRef(null),
    [slot, actions] = useState(null);
  const t = (a, b) => (en ? b : a);
  const [opening] = useState(() => {
    const item = shelf.selected.current;
    return item && destination(item) === hash ? item : null;
  });
  const pending = useRef(opening);
  const [glassOpening, clearGlass] = useState(
    opening?.kind === "glass" ? opening : null,
  );
  useEffect(() => {
    if (!hash.startsWith("#lab/glass")) clearGlass(null);
  }, [hash]);
  useLayoutEffect(() => {
    shelf.selected.current = null;
  }, [shelf.selected]);
  const glass = /^#lab\/glass(?:\/(center|color|merge|forest))?$/.exec(hash);
  const fx = /^#lab\/interactions(?:\/([a-z]+))?$/.exec(hash);
  const mode = glass
    ? "glass"
    : fx
      ? "interactions"
      : hash === "#lab/library"
        ? "library"
        : "studio";
  const folder = online ? "./lab/" : "/lab/";
  const src =
    folder +
    (fx ? "interactions.html" : "index.html") +
    "?embedded=1" +
    (preset == null ? "" : "&preset=" + encodeURIComponent(preset));
  function sync() {
    const win = frame.current?.contentWindow;
    win?.showStudioMode?.(mode, fx?.[1] || "nav", en, paused);
    if (win?.connectPresets) {
      const { store, items } = shelf;
      win.connectPresets(
        store
          ? {
              items,
              add: store.add,
              remove: (id) => store.change(id, null, true),
            }
          : null,
        pending.current,
      );
      pending.current = null;
    }
  }
  useLayoutEffect(sync, [hash, en, paused, shelf.items, shelf.store]);
  useEffect(() => {
    function route(e) {
      if (
        !frame.current ||
        e.source !== frame.current.contentWindow ||
        e.origin !== location.origin
      )
        return;
      if (e.data?.type === "studio-search") onSearch?.();
      if (
        e.data?.type === "studio-mode" &&
        /^(studio|library|interactions\/[a-z]+)$/.test(e.data.mode)
      )
        location.hash = e.data.mode === "studio" ? "lab" : "lab/" + e.data.mode;
    }
    addEventListener("message", route);
    return () => removeEventListener("message", route);
  }, [onSearch]);
  const call = (selector) =>
    frame.current?.contentDocument?.querySelector(selector)?.click();
  return (
    <div className="labShell10">
      <div className="labTop10">
        {!glass && (
          <h1 className="titleLab10">
            Motion Playground 4.0 ·{" "}
            {mode === "interactions"
              ? t("官网交互", "Site UI")
              : mode === "library"
                ? t("参考库", "Library")
                : t("调试台", "Playground")}
          </h1>
        )}
        <strong>
          <i aria-hidden />
          Motion Playground <small>4.0</small>
          <button
            className="labPresets"
            aria-label={t("管理预设", "Manage presets")}
            title={
              t("管理预设", "Manage presets") + " · " + syncLabel(shelf, en)
            }
            onClick={() => (location.hash = online ? "account" : "lab/presets")}
          >
            {!shelf.store ? (
              <FolderOpen size={17} />
            ) : shelf.failed ? (
              <CloudOff size={17} />
            ) : (
              <Cloud size={17} />
            )}
            <span>{shelf.pending || ""}</span>
          </button>
        </strong>
        <div
          ref={useRail()}
          className="rail10"
          role="navigation"
          data-ds="rail"
          aria-label={t("动效工具", "Motion tools")}
        >
          {[
            ["studio", t("调试台", "Playground"), ""],
            ["library", t("参考库", "Library"), "/library"],
            ["interactions", t("官网交互", "Site UI"), "/interactions/nav"],
            ["glass", t("液态玻璃", "Liquid Glass"), "/glass/center"],
          ].map(([id, title, to]) => (
            <a
              key={id}
              href={"#lab" + to}
              id={id}
              aria-current={id === mode ? "page" : undefined}
            >
              {title}
            </a>
          ))}
        </div>
        <div className="toolSlot10" ref={actions}>
          {!glass && mode !== "library" && (
            <>
              <button
                onClick={() => call("#save")}
                aria-label={t("保存预设", "Save preset")}
              >
                <Bookmark size={16} />
                <span>{t("保存预设", "Save preset")}</span>
              </button>
              <button
                className="primary"
                data-ds="shine"
                onClick={() => call(".copy")}
                aria-label={t("复制代码", "Copy code")}
              >
                <Code2 size={17} />
                <span>{t("复制代码", "Copy code")}</span>
              </button>
            </>
          )}
        </div>
      </div>
      {glass ? (
        <div className="glassScroll10">
          <Suspense
            fallback={
              <p role="status" style={{ padding: 32 }}>
                {t("正在加载液态玻璃…", "Loading Liquid Glass…")}
              </p>
            }
          >
            <LiquidGlass
              shelf={shelf}
              opening={glassOpening}
              active={glass[1] || "center"}
              gate={gate}
              paused={paused}
              slot={slot}
            />
          </Suspense>
        </div>
      ) : (
        <iframe
          key={fx ? "fx" : "pg"}
          ref={frame}
          onLoad={sync}
          className="lab"
          title="Motion Playground 4.0"
          src={src}
        />
      )}
    </div>
  );
}
