import { tx } from "./locale";
import { useAccount } from "./Account";
import { Attribution } from "./Attribution";
import React, { useEffect, useRef, useState } from "react";
import { X, Copy, Code2, Download, FileCode2, ScanText } from "lucide-react";
import "./workbench.css";
export const api = location.origin + "/v1";
export const openCode = (id) =>
  window.dispatchEvent(new CustomEvent("studio-source", { detail: id }));
export async function read(url, signal) {
  const r = await fetch(url, { signal });
  const data = await r.json();
  if (!r.ok) throw Error(data.error || "读取失败");
  return data;
}
export function Layer({ children, label, close, kind = "" }) {
  const dlg = useRef();
  useEffect(() => {
    const d = dlg.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={label}
      className={"wb " + kind}
      ref={dlg}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        if (
          e.target === dlg.current &&
          (() => {
            const r = dlg.current.getBoundingClientRect();
            return (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            );
          })()
        )
          close();
      }}
    >
      {children}
    </dialog>
  );
}
export function DeskHost() {
  const [id, set] = useState("");
  useEffect(() => {
    const hash = () => {
      if (location.hash.startsWith("#code=")) {
        try {
          set(decodeURIComponent(location.hash.slice(6)));
        } catch {}
      }
    };
    const show = (e) => set(e.detail);
    const receive = (e) => {
      if (
        e.origin === location.origin &&
        e.source === document.querySelector("iframe.lab")?.contentWindow &&
        e.data?.type === "lab-source" &&
        /^motion-\d+$/.test(e.data.id)
      )
        set(e.data.id);
    };
    addEventListener("message", receive);
    addEventListener("studio-source", show);
    addEventListener("hashchange", hash);
    hash();
    return () => {
      removeEventListener("message", receive);
      removeEventListener("studio-source", show);
      removeEventListener("hashchange", hash);
    };
  }, []);
  return id ? (
    <Workbench
      key={id}
      id={id}
      close={() => {
        set("");
        if (location.hash.startsWith("#code="))
          location.pathname.startsWith("/works/")
            ? location.assign("/")
            : history.replaceState(null, "", location.pathname);
      }}
    />
  ) : null;
}
const labels = {
  metadata: "参考资料",
  brand: "关联项目",
  source: "源码",
  fragment: "页面片段",
  license: "许可",
  community: "社区实现",
  demo: "演示",
  assets: "素材",
  reference: "参考",
};
const size = (n) =>
  n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.ceil(n / 1024) + " KB";
function Workbench({ id, close }) {
  const { user: member, requireLogin, refresh } = useAccount();
  const stem = api + "/items/" + encodeURIComponent(id);
  const [data, set] = useState(null),
    [file, pick] = useState(""),
    [filter, query] = useState(""),
    [part, show] = useState(null),
    [start, offset] = useState(0),
    [err, error] = useState(""),
    [msg, hint] = useState(""),
    [manual, paste] = useState(""),
    [cap, more] = useState(150);
  const f = data?.files.find((x) => x.name === file);
  const list =
    data?.files.filter((x) =>
      x.name.toLowerCase().includes(filter.toLowerCase()),
    ) || [];
  const param = "?file=" + encodeURIComponent(file);
  function choose(name) {
    pick(name);
    show(null);
    offset(0);
    paste("");
    hint("");
    error("");
  }
  useEffect(() => {
    const c = new AbortController();
    read(stem, c.signal)
      .then((d) => {
        set(d);
        choose(d.first);
      })
      .catch((e) => {
        if (!c.signal.aborted) error(e.message + " · 请刷新后重试");
      });
    return () => c.abort();
  }, [stem]);
  useEffect(() => {
    if (!f?.text || !member || !data.canExport) {
      show(null);
      return;
    }
    const c = new AbortController();
    read(
      stem + "/file" + param + "&highlight=1&limit=60000&offset=" + start,
      c.signal,
    )
      .then(show)
      .catch((e) => {
        if (!c.signal.aborted) error(e.message);
      });
    return () => c.abort();
  }, [f, start, member?.id]);
  const info = data?.files.every((x) =>
    ["metadata", "community", "license"].includes(x.role),
  );
  async function copy(mode) {
    if (mode !== "api" && !(await requireLogin("登录后复制源码"))) return;
    hint("正在准备…");
    try {
      let text = "";
      if (mode === "ai") text = (await read(stem + "/ai" + param)).text;
      else if (mode === "api") text = stem;
      else {
        let cursor = 0;
        do {
          let r = await read(
            stem + "/file" + param + "&limit=500000&offset=" + cursor,
          );
          text += r.text;
          cursor = r.next;
        } while (cursor != null);
      }
      try {
        await navigator.clipboard.writeText(text);
        hint("已复制 · " + text.length.toLocaleString() + " 字符");
      } catch {
        paste(text);
        hint("浏览器禁止自动复制，请按 Ctrl+C");
      }
    } catch (e) {
      hint(e.message);
    }
  }
  async function download(e) {
    e.preventDefault();
    const url = e.currentTarget.href;
    if (await requireLogin("登录后下载文件")) {
      const a = document.createElement("a");
      a.href = url;
      document.body.append(a);
      a.click();
      a.remove();
    }
  }
  return (
    <Layer label={tx("源码工作台")} close={close} kind="workbench">
      <div className="wb-top">
        <Code2 size={22} />
        <b>{tx("源码工作台")}</b>
        <span>{data?.title || id}</span>
        <button aria-label="关闭工作台" onClick={close}>
          <X size={19} />
        </button>
      </div>
      {data ? (
        <>
          {data.canExport && (
            <div className="wb-bar">
              <button className="wb-cta" onClick={() => copy("ai")}>
                <ScanText size={16} />
                {tx("复制给 AI")}
              </button>
              <button
                onClick={() => copy("file")}
                disabled={!f?.text || f.size > 16000000}
              >
                <Copy size={14} />
                {tx("复制文件")}
              </button>
              <a onClick={download} href={stem + "/download" + param}>
                <Download size={14} />
                {tx("下载文件")}
              </a>
              <a onClick={download} href={stem + "/zip"}>
                {tx(info ? "资料 ZIP" : "下载 ZIP")}
              </a>
              <a onClick={download} href={stem + "/md" + param}>
                {tx("下载 MD")}
              </a>
              <button onClick={() => copy("api")}>复制 API</button>
              <small role="status">{tx(msg)}</small>
            </div>
          )}
          {manual && (
            <textarea
              className="wb-manual"
              ref={(el) => el?.select()}
              value={manual}
              readOnly
              onBlur={() => paste("")}
            />
          )}
          <Attribution item={data} />
          <div className="wb-info">
            <span>
              {tx(
                data.brand
                  ? "关联项目" + (data.code === "页面片段" ? " + 页面片段" : "")
                  : data.code,
              )}{" "}
              · {data.files.length} 个文件 · {size(data.bytes)}
            </span>

            {data.brand && (
              <a href={data.brand.url} target="_blank" rel="noreferrer">
                关联仓库 {data.brand.commit.slice(0, 7)}
              </a>
            )}
            <details>
              <summary>许可与依赖</summary>
              <div>
                {data.license || "许可未核实"} {data.note} {data.commit}
                <pre>{JSON.stringify(data.dependencies || {}, null, 2)}</pre>
              </div>
            </details>
            {info
              ? "仅含参考资料，未取得作品源码"
              : data.collection === "reference"
                ? "片段取自公开页面，关联仓库不能保证与截图版本一致。"
                : ""}
          </div>
          {!data.canExport ? (
            <div className="codeGate">
              <b>请前往原作查看</b>
              <p>本版本未确认站内分发授权，已保留作品出处和许可说明。</p>
              <a href={data.credits.reference} target="_blank" rel="noreferrer">
                访问原始出处 ↗
              </a>
            </div>
          ) : (
            <div className="wb-split">
              <div className="wb-tree">
                <input
                  aria-label="查找文件"
                  placeholder="查找文件…"
                  value={filter}
                  onChange={(e) => {
                    query(e.target.value);
                    more(150);
                  }}
                />
                <div>
                  {list.slice(0, cap).map((x) => (
                    <button
                      key={x.name}
                      title={x.name}
                      aria-pressed={file === x.name}
                      onClick={() => choose(x.name)}
                    >
                      <FileCode2 size={14} />
                      <span>{x.name}</span>
                    </button>
                  ))}
                  {list.length > cap && (
                    <button onClick={() => more(cap + 200)}>继续显示</button>
                  )}
                  {!list.length && "无匹配文件"}
                </div>
              </div>
              <div className="wb-source">
                <div>
                  <span title={file}>{file}</span>
                  <small>
                    {labels[f?.role] || f?.role} · {size(f?.size)}
                  </small>
                  {start > 0 && (
                    <button
                      onClick={() => {
                        offset(start - 60000);
                        show(null);
                      }}
                    >
                      上一段
                    </button>
                  )}
                  {part?.next != null && (
                    <button
                      onClick={() => {
                        offset(part.next);
                        show(null);
                      }}
                    >
                      下一段
                    </button>
                  )}
                </div>
                {!member ? (
                  <div className="codeGate">
                    <Code2 size={32} />
                    <b>{tx("登录后查看与获取文件")}</b>
                    <p>
                      可先浏览文件清单和许可信息。下载或使用时请保留原作者署名。
                    </p>
                    <button onClick={() => requireLogin("登录后获取文件")}>
                      {tx("登录 / 注册")}
                    </button>
                  </div>
                ) : err ? (
                  <p>{err}</p>
                ) : !f?.text ? (
                  <p>二进制资源，请下载文件查看。</p>
                ) : part ? (
                  <pre key={file + start}>
                    {part.html ? (
                      <code dangerouslySetInnerHTML={{ __html: part.html }} />
                    ) : (
                      <code>{part.text}</code>
                    )}
                  </pre>
                ) : (
                  <p>正在读取…</p>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <p>{err || "正在索引本地文件…"}</p>
      )}
    </Layer>
  );
}
