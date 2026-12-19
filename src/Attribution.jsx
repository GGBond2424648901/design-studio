import { tx } from "./locale";
import React, { useState, useEffect } from "react";
import { ArrowUpRight, Link2, Globe2, Copy, Check, Share2 } from "lucide-react";
import { creditsFor, creditText } from "./provenance.mjs";
import "./attribution.css";
export { creditsFor, creditText };
const host = (url) => new URL(url).hostname.replace(/^www\./, "");
export function Attribution({ item, mini = false, author = true }) {
  const c = creditsFor(item);
  const [expanded, expand] = useState(false);
  const rights = item.rights;
  const [state, set] = useState("");
  useEffect(() => {
    if (state) {
      const t = setTimeout(() => set(""), 2100);
      return () => clearTimeout(t);
    }
  }, [state]);
  if (!c) return <span className="source-note">来源待核实</span>;
  const local = c.kind === "local";
  const place = local
    ? "Design Studio"
    : c.kind === "repo"
      ? "项目仓库"
      : host(c.site);
  const categoryLink =
    rights?.notes?.includes("独立链接待核实") ||
    /^https:\/\/(?:www\.)?scrolltide\.co\/(components|shaders|sections|ui)\/?$/.test(
      c.reference,
    );
  const credit =
    (item.title ? item.title + "\n" : "") +
    creditText(item).join("\n") +
    (item.license ? "\n许可　" + item.license : "") +
    [rights?.licenseURL, rights?.copyright, rights?.notes]
      .filter(Boolean)
      .map((v) => "\n" + v)
      .join("");
  const target =
    item.collection === "reference"
      ? "studio=refs:" + item.ref
      : item.collection === "style"
        ? "studio=styles:" + item.ref
        : (item.collection === "repo" ? "code=" : "work=") +
          encodeURIComponent(item.id);
  const permalink = item.id
    ? location.origin + "/works/" + encodeURIComponent(item.id)
    : location.origin + "/#" + target;
  async function copy(share = false) {
    const text = share ? permalink : credit;
    const done = share ? "已复制链接" : "已复制出处";
    try {
      await navigator.clipboard.writeText(text);
      set(done);
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      const root =
        document.querySelector("dialog[open]:last-of-type") || document.body;
      root.append(input);
      input.select();
      const success = document.execCommand("copy");
      input.remove();
      set(success ? done : "请右键复制链接");
    }
  }
  return (
    <div
      className={"attribution" + (mini ? " att-mini" : "")}
      role="group"
      aria-label="作品出处"
    >
      {(author || (rights && !mini)) && (
        <span className="att-author" title={c.label + " · " + c.by}>
          <span>{c.label}</span>
          {tx(c.by === "原作者待核实" ? "待核实" : c.by)}
        </span>
      )}
      <a
        className="att-ref"
        href={c.reference}
        title={c.reference}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Link2 size={14} />
        {tx("参考链接")}
        {tx(categoryLink ? " · 栏目" : "")}
        <ArrowUpRight size={12} />
      </a>
      <a
        className="att-site"
        href={c.site}
        title={c.site}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Globe2 size={14} />
        {tx("源站网址")}
        <span>{place}</span>
        <ArrowUpRight size={12} />
      </a>
      {rights && (
        <button
          className={
            "licenseBadge " + (rights.scope === "code" ? "available" : "")
          }
          aria-expanded={expanded}
          title="查看署名与许可依据"
          onClick={() => expand(!expanded)}
        >
          {tx(
            rights.license.includes("未核实") ||
              rights.license.includes("待核实")
              ? "许可未核实"
              : rights.license.split(" · ")[0],
          )}{" "}
          {expanded ? "−" : "+"}
        </button>
      )}
      {!mini && (
        <button
          className="att-copy"
          aria-label={tx("复制出处")}
          title={state || "复制出处、链接与许可"}
          onClick={() => copy()}
        >
          {state === "已复制出处" ? <Check size={14} /> : <Copy size={14} />}
          <span role="status">{tx(state === "已复制链接" ? "" : state)}</span>
        </button>
      )}
      {!mini && item.id && (
        <button
          className="att-copy att-share"
          aria-label="分享作品，复制链接"
          title="复制作品分享链接"
          onClick={() => copy(true)}
        >
          {state === "已复制链接" ? <Check size={14} /> : <Share2 size={14} />}
          <span role="status">
            {tx(state === "已复制链接" ? state : "分享")}
          </span>
        </button>
      )}
      {expanded && rights && (
        <div className="sourceMore">
          <strong>
            {tx("原作者")}　
            {tx(rights.author === "原作者待核实" ? "待核实" : rights.author)}
          </strong>
          <div>{rights.license}</div>
          <div>{rights.copyright}</div>
          <div>{rights.notes}</div>
          {item.id && (
            <a href={"/report?id=" + encodeURIComponent(item.id)}>
              纠错与版权反馈 ↗
            </a>
          )}
          {rights.proof && !rights.proof.startsWith("http") && (
            <div>
              {tx("署名依据")}　{rights.proof}
            </div>
          )}
          {rights.proof?.startsWith("https://") && (
            <a href={rights.proof} target="_blank" rel="noreferrer">
              {tx("署名依据")} ↗
            </a>
          )}
          {rights.licenseURL && (
            <a href={rights.licenseURL} target="_blank" rel="noreferrer">
              {tx("许可依据")} ↗
            </a>
          )}
          {rights.notices
            ?.filter((v) => v !== rights.licenseURL)
            .map((v) => (
              <a href={v} key={v} target="_blank" rel="noreferrer">
                {v.split("/").pop()} ↗
              </a>
            ))}
        </div>
      )}
    </div>
  );
}
