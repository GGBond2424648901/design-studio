import React, { useState, useEffect, useSyncExternalStore } from "react";
import { CircleCheck, CloudOff, Cloud, RefreshCw, LogIn } from "lucide-react";
import { createWorkspace, remoteAdapter } from "./workspace.mjs";
let current;
export function useDeskData(options, key, empty, themes) {
  const uid = options.ctx.cloud?.user?.id;
  const [store] = useState(() => {
    const remote =
      options.client && uid ? remoteAdapter(options.client, uid) : null;
    if (remote && current?.key === key) return current.store;
    const next = createWorkspace({
      key,
      empty,
      themes,
      remote,
      storage: {
        getItem: (k) => localStorage.getItem(k),
        setItem: (k, x) => localStorage.setItem(k, x),
      },
    });
    if (remote) current = { key, store: next };
    return next;
  });
  const state = useSyncExternalStore(store.subscribe, store.getSnapshot);
  useEffect(() => store.start(window), [store]);
  return { store, state };
}
const words = {
  synced: ["已同步", "Synced"],
  sending: ["正在同步", "Syncing"],
  queued: ["等待同步", "Pending"],
  reading: ["读取云端", "Loading"],
  offline: ["离线 · 等待联网", "Offline · pending"],
  retry: ["同步失败 · 重试", "Sync failed · retry"],
  large: ["空间不足", "Limit reached"],
  invalid: ["需要检查", "Check data"],
};
export function Sync({ store, state, l, online, login, configured }) {
  const p = state.phase;
  if (p === "local")
    return online && configured ? (
      <a
        href="#workshop"
        onClick={(e) => {
          e.preventDefault();
          login();
        }}
        className="cloud91"
      >
        <LogIn size={15} />
        {l("登录同步", "Sign in to sync")}
      </a>
    ) : (
      <small>{l("仅此浏览器", "This browser only")}</small>
    );
  const waiting = ["sending", "reading", "queued"].includes(p);
  const Icon =
    p === "synced"
      ? CircleCheck
      : waiting
        ? RefreshCw
        : p === "offline"
          ? CloudOff
          : Cloud;
  return (
    <button
      type="button"
      className={"cloud91 " + p}
      data-sync={p}
      title={
        l("立即同步", "Sync now") +
        (state.last ? " · " + new Date(state.last).toLocaleString() : "")
      }
      onClick={() => store.sync(true)}
      disabled={waiting && p !== "queued"}
    >
      <Icon size={16} />
      <span role="status">{l(...words[p])}</span>
    </button>
  );
}
export function SyncNote({ state, store, l }) {
  const msgs = {
    invalid: l(
      "云端数据格式异常，已暂停写入。请保留本机导出。",
      "Cloud data is unavailable or invalid. Writes paused. Keep a local export.",
    ),
    large: l(
      "工坊超过同步容量，请导出 JSON 并精简历史。",
      "Export JSON and trim older versions to fit the cloud limit.",
    ),
    retry: l(
      "无法连接云端，已保留本机更改。点击同步状态可重试。",
      "Could not sync. Edits retained on this device. Click the status to retry.",
    ),
  };
  return (
    <>
      {msgs[state.phase] && <p role="alert">{msgs[state.phase]}</p>}
      {state.conflict && (
        <div className="aRow merge91" role="status">
          <span>
            {l(
              "两端同时编辑，已保留当前草稿，另一版存入设计历史。",
              "Concurrent edits detected. Your draft is open, the other version is in history.",
            )}
          </span>
          <a href="#workshop/history" onClick={store.ack}>
            {l("查看历史", "View history")} ↗
          </a>
          <button onClick={store.ack}>{l("知道了", "Dismiss")}</button>
        </div>
      )}
    </>
  );
}
