import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Cloud,
  CloudOff,
  RefreshCw,
  SlidersHorizontal,
  Layers,
  Sun,
  Download,
  Upload,
  Pencil,
  Trash2,
  ArrowUpRight,
  Check,
  X,
  FolderOpen,
} from "lucide-react";
import { useEnglish } from "./locale";
import {
  presetStore,
  legacy,
  kinds,
  packPresets,
  destination,
  cleanRecord,
  effects,
  signature,
} from "./presets.mjs";
import "./presets.css";

const empty = { items: [], pending: 0 },
  noop = () => () => {},
  initial = () => empty;
const storage = {
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
};
export function usePresets(db, userId) {
  const store = useMemo(
    () => (db && userId ? presetStore(db, userId, storage) : null),
    [db, userId],
  );
  const state = useSyncExternalStore(
    store?.subscribe || noop,
    store?.getSnapshot || initial,
  );
  const selected = useMemo(() => ({ current: null }), [store]);
  useEffect(() => {
    if (!store) return;
    const refresh = () => {
      if (!document.hidden) store.sync();
    };
    const listener = (e) => store.refreshCache(e.key);
    store.start();
    const enter = () => {
      if (location.hash === "#account" || location.hash === "#lab") refresh();
    };
    addEventListener("hashchange", enter);
    addEventListener("focus", refresh);
    addEventListener("online", refresh);
    addEventListener("storage", listener);
    document.addEventListener("visibilitychange", refresh);
    const timer = setInterval(() => {
      if (
        store.getSnapshot().pending ||
        /^#(?:account|lab)/.test(location.hash)
      )
        refresh();
    }, 45000);
    return () => {
      store.stop();
      removeEventListener("hashchange", enter);
      clearInterval(timer);
      removeEventListener("focus", refresh);
      removeEventListener("online", refresh);
      removeEventListener("storage", listener);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [store]);
  return {
    store,
    ...state,
    selected,
    owner: userId,
    open(item) {
      selected.current = item;
      location.hash = destination(item);
    },
  };
}
export function syncLabel(s, en) {
  const t = (a, b) => (en ? b : a);
  if (!s.store) return t("本机预设", "Device presets");
  if (s.volatile) return t("本地存储空间不足", "Device storage unavailable");
  if (s.failed)
    return s.pending
      ? t(s.pending + " 项待同步", s.pending + " pending")
      : t("同步失败", "Sync unavailable");
  if (s.pending || s.working) return t("同步中", "Syncing");
  return t("已同步", "Synced");
}
const icons = { studio: SlidersHorizontal, fx: Sun, glass: Layers };
function describe({ kind, payload: p }, en) {
  if (kind === "fx") return effects[p.key][+en] + " · " + p.values.time + " ms";
  if (kind === "studio")
    return (
      (p.css ? "CSS" : "JS") +
      " · " +
      (p.i === 0 ? "K " + p.p.k + " / C " + p.p.c : p.p.ms + " ms")
    );
  return (
    {
      color: ["取色器", "Color"],
      center: ["控制中心", "Center"],
      forest: ["森林菜单", "Forest"],
      merge: ["液态融合", "Merge"],
    }[p.scene][+en] +
    " · " +
    p.color
  );
}
function download(rows) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(packPresets(rows), null, 2)], {
      type: "application/json",
    }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "studio-presets.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}
export function PresetCenter({ shelf, standalone = false }) {
  const en = useEnglish(),
    t = (a, b) => (en ? b : a);
  const { store, items, working, failed } = shelf;
  const [kind, filter] = useState(""),
    [q, search] = useState(""),
    [device, view] = useState(!store),
    [action, edit] = useState(null),
    [note, message] = useState(""),
    [limit, more] = useState(8);
  const [old, refresh] = useState(() => legacy(storage));
  const file = useRef(null);
  useEffect(() => message(""), [en]);
  useEffect(() => {
    const update = () => refresh(legacy(storage));
    addEventListener("storage", update);
    addEventListener("focus", update);
    return () => {
      removeEventListener("storage", update);
      removeEventListener("focus", update);
    };
  }, []);
  useEffect(() => {
    more(8);
    edit(null);
  }, [kind, q, device]);
  const local = device || !store,
    rows = local ? old : items;
  const unmerged = useMemo(() => {
    const seen = new Set(items.map(signature));
    return old.some((item) => !seen.has(signature(item)));
  }, [old, items]);
  const visible = rows.filter(
    (r) =>
      (!kind || r.kind === kind) &&
      [r.title, ...kinds[r.kind], describe(r, en)]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  const error = t(
    "保存失败，请检查本机存储空间。",
    "Unable to save. Check device storage.",
  );
  function merge(list) {
    const count = store.importItems(list);
    if (count < 0) return message(error);
    message(
      count
        ? t(
            "已合并 " + count + " 项，原件已保留。",
            count + " added. Originals kept.",
          )
        : t(
            "没有新预设，重复项已跳过。",
            "No new presets. Duplicates skipped.",
          ),
    );
    view(false);
    filter("");
    search("");
  }
  async function upload(e) {
    const item = e.target.files[0];
    e.target.value = "";
    if (!item) return;
    try {
      if (item.size > 4 * 1024 * 1024) throw Error();
      const data = JSON.parse(await item.text());
      if (
        data?.format !== "design-studio-presets/1" ||
        !Array.isArray(data.items) ||
        !data.items.length ||
        !data.items.every(cleanRecord)
      )
        throw Error();
      merge(data.items);
    } catch {
      message(
        t(
          "请选择有效的 Design Studio 预设备份（最多 4 MB）。",
          "Choose a valid Design Studio preset backup (4 MB max).",
        ),
      );
    }
  }
  function change(row, remove, title) {
    if (!store.change(row.id, title, remove, action?.original))
      return message(error);
    edit(null);
    message(
      remove
        ? t("已从账号移除。", "Removed from account.")
        : t("已重命名。", "Renamed."),
    );
  }
  return (
    <section
      className={"presetCenter" + (standalone ? " standalonePC" : "")}
      aria-label={t("我的动效预设", "My motion presets")}
    >
      <div className="pcHead">
        <h2>
          {t("我的预设", "My presets")} <small>{rows.length}</small>
        </h2>
        <span className={failed ? "pcWarn" : ""} role="status">
          {store ? failed ? <CloudOff /> : <Cloud /> : <FolderOpen />}
          {syncLabel(shelf, en)}
        </span>
        {store && (
          <button
            title={t("立即同步", "Sync now")}
            aria-label={t("立即同步", "Sync now")}
            disabled={working}
            onClick={() => store.sync()}
          >
            <RefreshCw />
          </button>
        )}
      </div>
      {store && (
        <div className="pcSwitch">
          <button
            aria-pressed={!device}
            onClick={() => {
              view(false);
              message("");
            }}
          >
            {t("账号预设", "Account")} · {items.length}
          </button>
          <button
            aria-pressed={device}
            onClick={() => {
              view(true);
              message("");
            }}
          >
            {t("本机原件", "On device")} · {old.length}
          </button>
        </div>
      )}
      {store && old.length > 0 && (device || unmerged) && (
        <div className="pcMerge">
          <span>
            {t(
              "本机有 " +
                old.length +
                " 份预设。合并后保留原件，重复项会跳过。",
              old.length +
                " device presets. Originals stay here. Duplicates are skipped.",
            )}
          </span>
          <button disabled={working || failed} onClick={() => merge(old)}>
            {t("合并到此账号", "Merge into account")}
          </button>
        </div>
      )}
      {!store && (
        <p>
          {t(
            "当前显示此浏览器的本机预设。可导出备份，再到线上用户中心导入。",
            "Presets from this browser. Export a backup and import it into your online account.",
          )}
        </p>
      )}
      {shelf.notice && (
        <div className="pcMerge">
          {shelf.notice === "copy"
            ? t(
                "检测到另一端的修改，已另存副本。",
                "Another device edited this preset. Kept both versions.",
              )
            : t(
                "其他设备已更新，保留最新版本。",
                "Kept the newer version from another device.",
              )}
          <button aria-label={t("知道了", "Dismiss")} onClick={store.dismiss}>
            <X />
          </button>
        </div>
      )}
      {failed && (
        <p role="alert">
          {t(
            "暂时无法同步。请检查网络后重试，本机待同步的修改会保留。",
            "Sync unavailable. Pending edits will stay on this device. Retry when connected.",
          )}
        </p>
      )}
      <div className="pcFilters">
        {["", ...Object.keys(kinds)].map((k) => (
          <button key={k} onClick={() => filter(k)} aria-pressed={k === kind}>
            {k ? kinds[k][+en] : t("全部", "All")}
          </button>
        ))}
        <input
          type="search"
          aria-label={t("搜索预设", "Search presets")}
          placeholder={t("搜索预设", "Search presets")}
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      <div className="pcList">
        {visible.slice(0, limit).map((row) => {
          const Icon = icons[row.kind],
            active = action?.id === row.id;
          const label = row.title;
          return (
            <div key={row.id} className="pcRow">
              <span className="pcIcon">
                <Icon />
              </span>
              {active && action.remove ? (
                <>
                  <strong>
                    {t(
                      "从所有同步设备删除「" + label + "」？",
                      "Delete “" + label + "” on all synced devices?",
                    )}
                  </strong>
                  <button
                    className="pcDanger"
                    onClick={() => change(row, true)}
                  >
                    {t("确认删除", "Delete")}
                  </button>
                </>
              ) : active ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const value =
                      e.currentTarget.elements.titleInput.value.trim();
                    if (value) change(row, false, value);
                  }}
                >
                  <input
                    required
                    autoFocus
                    maxLength={64}
                    aria-label={t("预设名称", "Preset name")}
                    name="titleInput"
                    defaultValue={label}
                  />
                  <button aria-label={t("确认重命名", "Confirm rename")}>
                    <Check />
                  </button>
                </form>
              ) : (
                <>
                  <button
                    className="pcOpen"
                    onClick={() => shelf.open(row)}
                    title={t("在实验室打开", "Open in Playground")}
                  >
                    <b>{label}</b>
                    <small>
                      {kinds[row.kind][+en]} · {describe(row, en)}
                      {row.pending ? t(" · 待同步", " · Pending") : ""}
                    </small>
                  </button>
                  {!local && (
                    <>
                      <button
                        aria-label={t("重命名 ", "Rename ") + label}
                        onClick={() => edit({ original: row, id: row.id })}
                      >
                        <Pencil />
                      </button>
                      <button
                        aria-label={t("删除 ", "Delete ") + label}
                        onClick={() =>
                          edit({ original: row, id: row.id, remove: true })
                        }
                      >
                        <Trash2 />
                      </button>
                    </>
                  )}
                  <button
                    aria-label={t("打开 ", "Open ") + label}
                    onClick={() => shelf.open(row)}
                  >
                    <ArrowUpRight />
                  </button>
                </>
              )}
              {active && (
                <button
                  aria-label={t("取消", "Cancel")}
                  onClick={() => edit(null)}
                >
                  <X />
                </button>
              )}
            </div>
          );
        })}
        {!visible.length && (
          <p>
            {working
              ? t("正在载入预设…", "Loading presets…")
              : q || kind
                ? t("没有匹配的预设。", "No matching presets.")
                : t(
                    "在动效实验室保存预设后，会显示在这里。",
                    "Save a preset in Motion Playground to see it here.",
                  )}
          </p>
        )}
        {visible.length > limit && (
          <button onClick={() => more(limit + 20)}>
            {t("显示更多", "Show more")}
          </button>
        )}
      </div>
      <div className="pcFoot">
        <button disabled={!rows.length} onClick={() => download(rows)}>
          <Download />
          {t("导出预设", "Export presets")}
        </button>
        {store && (
          <>
            <input
              hidden
              type="file"
              accept="application/json,.json"
              ref={file}
              onChange={upload}
            />
            <button
              disabled={working || failed}
              onClick={() => file.current.click()}
            >
              <Upload />
              {t("导入到账号", "Import to account")}
            </button>
          </>
        )}
        <a href="#lab">{t("动效实验室", "Playground")} ↗</a>
      </div>
      {note && <p role="status">{note}</p>}
    </section>
  );
}
