import React, { useState, useEffect, useRef } from "react";
import { Copy, Download, ArrowUpRight } from "lucide-react";
import db from "../skill/frontend-experience/references/brand-docs.json";
import "./brandDocs.css";
import BrandStudio from "./BrandStudio";
import { study, experience } from "./brands.mjs";

function detailUrl(item) {
  return db.repo + "/blob/" + db.rev + "/design-md/" + item.id + "/DESIGN.md";
}
function Source({ href, children }) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank">
      {children}
      <ArrowUpRight size={14} />
    </a>
  );
}
function Document({ item, l, deliver }) {
  const [status, setStatus] = useState("idle"),
    [body, setBody] = useState("");
  const pending = useRef();
  useEffect(() => () => pending.current?.abort(), []);
  const url = detailUrl(item);
  async function load() {
    const controller = new AbortController();
    pending.current = controller;
    setStatus("loading");
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const raw =
        "https://raw.githubusercontent.com/VoltAgent/awesome-design-md/" +
        db.rev +
        "/design-md/" +
        item.id +
        "/DESIGN.md";
      const reply = await fetch(raw, {
        signal: controller.signal,
        credentials: "omit",
        referrerPolicy: "no-referrer",
      });
      if (!reply.ok) throw Error();
      const text = (await reply.text()).replace(/\r\n/g, "\n");
      const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      if (Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join("") !== item.hash)
        throw Error();
      if (controller.signal.aborted) throw Error();
      setBody(text);
      setStatus("ready");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }
  const content =
    body +
    "\n\n---\n\nIndependent study by VoltAgent · " +
    url +
    "\n" +
    db.repo +
    "\nBrand identities and fonts are excluded.\n\n" +
    db.license;
  return (
    <article className="bdStudy">
      <div className="aRow">
        <div>
          <small>VOLTAGENT　/　DESIGN.md</small>
          <h2>{item.title}</h2>
        </div>
        <div className="bdLinks">
          <Source href={url}>{l("参考原文", "Reference")}</Source>
          <Source href={db.repo}>{l("源站", "Repository")}</Source>
          <Source href={db.repo + "/blob/" + db.rev + "/LICENSE"}>MIT</Source>
        </div>
      </div>
      <p>
        {l(
          "独立设计分析，非品牌官方规范。字体与标识须另行核实使用权。",
          "An independent study. Check rights separately for fonts and brand assets.",
        )}
      </p>
      <div className="bdPalette">
        {item.palette.map((color) => (
          <div key={color}>
            <i style={{ backgroundColor: color }} />
            <code>{color}</code>
          </div>
        ))}
      </div>
      <div className="bdField">
        <strong>{l("字体线索", "Typefaces")}</strong>
        <span>{item.fonts.join(" · ") || l("详见原文排版章节", "See typography in the document")}</span>
      </div>
      <div className="bdField">
        <strong>{l("章节", "Chapters")}</strong>
        <span>{item.topics.map((k) => k.replace(/^\d+\.\s*/, "")).join("  /  ")}</span>
      </div>
      <div className="aBtns">
        {status === "ready" ? (
          <>
            <button className="aPrimary" onClick={() => deliver(content)}>
              <Copy size={16} />
              {l("复制给 AI", "Copy for AI")}
            </button>
            <button onClick={() => deliver(content, item.id + "-DESIGN.md")}>
              <Download size={16} />
              {l("下载 MD", "Download MD")}
            </button>
          </>
        ) : (
          <button className="aPrimary" onClick={load} disabled={status === "loading"}>
            {status === "loading" ? l("正在读取…", "Loading…") : l("站内阅读 DESIGN.md", "Read DESIGN.md")}
          </button>
        )}
        <small>
          {l("按需读取 GitHub 固定版本", "Fetched on demand from GitHub")} · {db.rev.slice(0, 7)}
        </small>
      </div>
      {status === "error" && (
        <p role="alert">
          {l(
            "无法取得已核对的原文，请重试或打开参考原文。",
            "Unable to verify the document. Retry or open the reference.",
          )}
        </p>
      )}
      {body && (
        <pre tabIndex={0} aria-label="DESIGN.md" dir="ltr">
          {body}
        </pre>
      )}
    </article>
  );
}
export default function BrandDocs({ a }) {
  const { en, l, deliver } = a;
  const route = () => location.hash.split("?")[0].split("/")[3] || "linear.app";
  const [q, query] = useState(""),
    [type, select] = useState(""),
    [id, pick] = useState(route);
  useEffect(() => {
    const sync = () => {
      query("");
      select("");
      pick(route());
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const items = db.items
    .filter(
      (item) =>
        (type === "" ||
          (type === "featured" ? experience(item.id).tier === "flagship" : +type === item.group)) &&
        [
          item.id,
          experience(item.id).journey?.flow,
          experience(item.id).tier,
          item.title,
          study(item.id)?.layout,
          study(item.id)?.motion,
          study(item.id)?.task,
          study(item.id)?.head,
          ...item.fonts,
          ...item.palette,
          ...item.topics,
          ...db.groups[item.group],
        ]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort(
      (a, b) => Number(experience(b.id).tier === "flagship") - Number(experience(a.id).tier === "flagship"),
    );
  const active = items.find((x) => x.id === id) || items[0];
  const list = useRef(null);
  React.useLayoutEffect(() => {
    const group = list.current,
      choice = group?.querySelector("button[aria-pressed=true]");
    if (!choice) return;
    const a = choice.getBoundingClientRect(),
      b = group.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right) group.scrollLeft += a.left - b.left - 10;
    if (a.top < b.top || a.bottom > b.bottom) group.scrollTop += a.top - b.top - 16;
  }, [active?.id, q, type]);
  return (
    <section className="brandDocs">
      <div className="aRow">
        <h2>
          {l("品牌试衣间", "Brand playground")}{" "}
          <small aria-live="polite">
            {items.length} / {db.items.length}
          </small>
        </h2>
        <div className="bdSearch">
          <input
            type="search"
            value={q}
            onChange={(e) => query(e.target.value)}
            aria-label={l("搜索品牌", "Find a brand")}
            placeholder={l("品牌、字体、色值", "Brand, type, hex")}
          />
          <select value={type} onChange={(e) => select(e.target.value)} aria-label={l("行业", "Industry")}>
            <option value="">{l("所有行业", "All sectors")}</option>
            <option value="featured">{l("旗舰项目 · 12", "Flagships · 12")}</option>
            {db.groups.map((g, i) => (
              <option key={g[1]} value={i}>
                {g[+en]}
              </option>
            ))}
          </select>
        </div>
      </div>
      {active ? (
        <div className="bdGrid">
          <div className="bdList" ref={list} role="group" aria-label={l("品牌列表", "Brands")}>
            {items.map((x) => (
              <button
                key={x.id}
                onClick={() => {
                  pick(x.id);
                  history.replaceState(history.state, "", "#workshop/themes/docs/" + x.id);
                }}
                data-study={x.id}
                aria-pressed={x === active}
              >
                <span className="brandName">
                  {x.title}
                  {experience(x.id).tier === "flagship" && (
                    <small title={l("旗舰项目", "Flagship")}> ◆</small>
                  )}
                </span>
                <span aria-hidden>
                  {x.palette.slice(0, 4).map((c) => (
                    <i key={c} style={{ backgroundColor: c }} />
                  ))}
                </span>
              </button>
            ))}
          </div>
          <div className="bsColumn">
            <BrandStudio a={a} id={active.id} />
            <Document key={active.id} item={active} l={l} deliver={deliver} />
          </div>
        </div>
      ) : (
        <div className="aBtns">
          <p>{l("没有符合条件的研究", "No matches")}</p>
          <button
            onClick={() => {
              query("");
              select("");
            }}
          >
            {l("清除筛选", "Clear filters")}
          </button>
        </div>
      )}
    </section>
  );
}
