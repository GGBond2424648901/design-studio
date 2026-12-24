import React, { useEffect, useState } from "react";
import { ScanEye, ChevronDown, Check, AlertCircle } from "lucide-react";
import { vaultMedia } from "./Motion";
import {
  W,
  H,
  describe,
  nearPairs,
  similarity,
  frameBoxes,
} from "./visual.mjs";
import k from "./knowledge9.json";
const images = new Map();
function canvas(w, h) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el;
}
function fill(c, source, x, y, w, h) {
  const sw = source.naturalWidth || source.width,
    sh = source.naturalHeight || source.height;
  const scale = Math.max(w / sw, h / sh);
  c.drawImage(
    source,
    (sw - w / scale) / 2,
    (sh - h / scale) / 2,
    w / scale,
    h / scale,
    x,
    y,
    w,
    h,
  );
}
function sample(source) {
  const c = canvas(W, H).getContext("2d", { willReadFrequently: true });
  c.imageSmoothingQuality = "high";
  c.drawImage(source, 0, 0, W, H);
  return describe(c.getImageData(0, 0, W, H).data);
}
async function load(w, online) {
  if (
    !w ||
    w.level === "reference" ||
    (!online && w.previewReady === false && !w.cover)
  )
    return null;
  const key = (online ? "site/" : "local/") + w.id + "@" + (w.cover || "");
  if (images.has(key)) return images.get(key);
  try {
    const tile = canvas(256, 160),
      ctx = tile.getContext("2d");
    if (online && w.params && window.paintCase) {
      const [g, j] = w.params;
      window.paintCase(tile, g, j, 0.42);
    } else {
      const url = online
        ? w.cover
        : w.cover ||
          (!w.period
            ? (w.vault ? vaultMedia : "") + "/gallery/" + w.id + ".webp"
            : null);
      if (!url) return null;
      const origin = new URL(url, location.href).origin;
      if (
        origin !== location.origin &&
        (online || origin !== new URL(vaultMedia, location.href).origin)
      )
        return null;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          img.src = "";
          reject(Error("timeout"));
        }, 8500);
        img.onload = () => {
          clearTimeout(timeout);
          resolve();
        };
        img.onerror = () => {
          clearTimeout(timeout);
          reject(Error("image unavailable"));
        };
        img.src = url;
      });
      fill(ctx, img, 0, 0, 256, 160);
    }
    const item = { id: w.id, tile, vector: sample(tile) };
    if (images.size >= 80) images.delete(images.keys().next().value);
    images.set(key, item);
    return item;
  } catch {
    return null;
  }
}
async function raster(d, index, online, cancelled) {
  const tiles = [];
  for (let i = 0; i < d.refs.length; i += 3) {
    if (cancelled()) return null;
    const group = await Promise.all(
      d.refs.slice(i, i + 3).map((id) => load(index.get(id), online)),
    );
    tiles.push(...group);
  }
  if (cancelled()) return null;
  const available = tiles.filter(Boolean);
  const t = k.themes.find((x) => x.slug === d.theme);
  const tile = canvas(416, 260),
    c = tile.getContext("2d");
  c.fillStyle = "#17181e";
  c.fillRect(0, 0, tile.width, tile.height);
  const boxes = frameBoxes(d.layout, tiles.length);
  boxes.forEach(([x, y, w, h], i) => {
    x = x * tile.width + 2;
    y = y * tile.height + 2;
    w = w * tile.width - 4;
    h = h * tile.height - 4;
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    if (i === tiles.length) {
      c.fillStyle = t.vars["color-paper"];
      c.fillRect(x, y, w, h);
      c.fillStyle = t.vars["color-accent"];
      c.fillRect(x + w * 0.77, y, w * 0.23, h);
      c.fillStyle = t.vars["color-ink"];
      c.font = "bold " + Math.min(h * 0.35, w * 0.19) + "px sans-serif";
      c.fillText(d.name || t.name, x + w * 0.05, y + h * 0.62, w * 0.69);
    } else if (tiles[i]) {
      if (d.layout === "split") {
        c.save();
        c.translate(x + w / 2, y + h / 2);
        c.scale(1 / 1.17, 1);
        fill(c, tiles[i].tile, (-w * 1.17) / 2, -h / 2, w * 1.17, h);
        c.restore();
      } else fill(c, tiles[i].tile, x, y, w, h);
    } else {
      c.fillStyle = "#373842";
      c.fillRect(x, y, w, h);
      c.fillStyle = "#a7a8b4";
      c.font = "16px sans-serif";
      c.fillText("—", x + w * 0.47, y + h * 0.53);
    }
    c.restore();
  });
  return {
    tile: tile.toDataURL("image/webp", 0.86),
    vector:
      available.length && available.length === tiles.length
        ? sample(tile)
        : null,
    count: available.length,
    total: tiles.length,
    pairs: nearPairs(available),
  };
}
function Frame({ tile, label }) {
  return (
    <figure>
      <img src={tile} alt={label} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}
function visualKey(d) {
  return JSON.stringify([d.refs, d.layout, d.theme, d.name]);
}
export function useImages(a, versions = false) {
  const { d, history, index, online } = a;
  const key = visualKey(d),
    rest = versions ? history : [];
  const entries = JSON.stringify(rest.map((h) => [h.time, visualKey(h.d)]));
  const [state, set] = useState({});
  useEffect(() => {
    let cancelled = false;
    async function run() {
      const current = await raster(d, index, online, () => cancelled);
      if (!current || cancelled) return;
      const byTime = new Map(),
        memo = new Map([[key, current]]);
      set({ key, entries, current, byTime: new Map() });
      for (const h of rest) {
        const k = visualKey(h.d);
        const previous =
          memo.get(k) || (await raster(h.d, index, online, () => cancelled));
        if (!previous || cancelled) return;
        if (memo.size >= 64) memo.delete(memo.keys().next().value);
        memo.set(k, previous);
        const match = similarity(current.vector, previous.vector);
        byTime.set(h.time, { previous: { tile: previous.tile }, match });
        if (byTime.size % 6 === 0 || byTime.size === rest.length) {
          set({ key, entries, current, byTime: new Map(byTime) });
          await new Promise((r) => setTimeout(r, 10));
        }
      }
    }
    const id = setTimeout(
      () =>
        run().catch(() => {
          if (!cancelled) set({ key, entries, failed: true });
        }),
      130,
    );
    return () => {
      cancelled = true;
      clearTimeout(id);
    };
  }, [key, entries, index, online]);
  return state.key === key && state.entries === entries ? state : {};
}
export function BoardScan({ a }) {
  const { d, l, index } = a;
  const { current: v, failed } = useImages(a);
  if (d.refs.length < 2) return null;
  const rows = v?.pairs || [];
  return (
    <details className="vBoard91">
      <summary>
        <ScanEye size={16} />
        <b>{l("视觉查重", "Visual check")}</b>
        <span>
          {failed
            ? l("预览不可用", "Preview unavailable")
            : !v
              ? l("分析中…", "Checking…")
              : v.count < 2
                ? l("可比预览不足", "Too few previews")
                : rows.length
                  ? l(
                      rows.length + " 组相似参考",
                      rows.length + " near matches",
                    )
                  : l("未发现相似参考", "No near matches")}
        </span>
        {v && (
          <small>
            {v.count} / {v.total}
          </small>
        )}
        <ChevronDown size={15} />
      </summary>
      <p>
        {l(
          "仅在此设备分析作品封面和动效固定帧。亮暗结构、颜色与边缘达到 90% 时提示相似。缺图条目不参与。",
          "Runs on this device using covers and fixed animation frames. Matches at 90% or higher are flagged. Missing previews are skipped.",
        )}
      </p>
      {rows.map((p) => (
        <div key={p.first + "-" + p.second} className="vPair91">
          <b>{p.score}%</b>
          <span>{index.get(p.first)?.title}</span>
          <span>≈</span>
          <span>{index.get(p.second)?.title}</span>
        </div>
      ))}
    </details>
  );
}
export function VisualHeader({ a, result, order, change }) {
  const { l, history } = a;
  const count = Array.from(result.byTime?.values() || []).filter(
    (r) => r.match?.score >= 90,
  ).length;
  return (
    <div className="vHead91">
      <div className="aRow">
        <b>
          <ScanEye size={17} /> {l("画面对比", "Visual comparison")}
        </b>
        <div className="aBtns">
          {[
            ["visual", "视觉相似度", "Visual"],
            ["design", "设计要素", "Design"],
            ["time", "最新保存", "Newest"],
          ].map(([key, zh, en]) => (
            <button
              key={key}
              onClick={() => change(key)}
              aria-pressed={order === key}
            >
              {l(zh, en)}
            </button>
          ))}
        </div>
      </div>
      <p>
        {l(
          "以封面或固定帧生成统一尺寸的情绪板缩略图，比对明暗结构、颜色和边缘。缺图时只显示设计要素分。仅在本机处理，不上传图像。",
          "Compares normalized boards using cover pixels and fixed frames. Missing previews yield a design score only. Images stay on this device.",
        )}
      </p>
      {history.length > 0 && (
        <small role="status">
          {result.failed
            ? l("视觉分析暂不可用", "Visual analysis unavailable")
            : l("已检查 ", "Checked ") +
              (result.byTime?.size || 0) +
              " / " +
              history.length +
              "　·　" +
              l("视觉相似 ≥ 90%　", "Visual matches ≥ 90%　") +
              count}
        </small>
      )}
    </div>
  );
}
export function VisualRow({ a, result, time }) {
  const { l } = a;
  const row = result.byTime?.get(time);
  if (!row)
    return (
      <span className="vMissing91">
        {result.failed
          ? l("预览不可用", "Unavailable")
          : l("分析画面…", "Analyzing…")}
      </span>
    );
  const { previous, match } = row;
  return (
    <div className="vRow91">
      <div className="vImgs91">
        <Frame tile={result.current.tile} label={l("当前草稿", "Current")} />
        <Frame tile={previous.tile} label={l("历史版本", "Saved")} />
      </div>
      {match ? (
        <>
          <div className="vGrade91">
            <span>
              {match.score >= 90 ? (
                <AlertCircle size={15} />
              ) : (
                <Check size={15} />
              )}
              {match.score >= 90
                ? l("画面高度相似", "Near match")
                : l("视觉相似度", "Visual similarity")}
            </span>
            <b>{match.score}%</b>
          </div>
          <div className="vMetrics91">
            {[
              ["structure", "结构", "Structure"],
              ["color", "色彩", "Color"],
              ["edges", "边缘", "Edges"],
            ].map(([key, z, e]) => (
              <span key={key}>
                {l(z, e)} {match[key]}%
              </span>
            ))}
          </div>
        </>
      ) : (
        <small>
          {l(
            "预览缺失或未选参考，跳过视觉评分。",
            "Insufficient previews. No visual score.",
          )}
        </small>
      )}
    </div>
  );
}
