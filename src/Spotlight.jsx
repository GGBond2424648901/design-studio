import React, {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useMemo,
} from "react";
import { Search, ArrowUpRight, ArrowRight, X } from "lucide-react";
import { useEnglish, tx } from "./locale";

const routes = [
  ["lab/interactions/nav", "官网交互 · 导航滑块", "Site UI · Navigation"],
  ["lab/interactions/filter", "作品筛选", "Gallery filters"],
  ["lab/interactions/shine", "按钮流光", "Button sheen"],
  ["lab/interactions/save", "收藏反馈", "Save feedback"],
  ["lab/interactions/float", "悬浮工具", "Floating tools"],
  ["lab/interactions/search", "搜索聚焦", "Search focus"],
  ["lab/interactions/theme", "日夜扩散", "Theme reveal"],
  ["lab/glass/center", "液态玻璃 · 控制中心", "Liquid Glass · Controls"],
  ["lab/glass/color", "液态玻璃 · 取色器", "Liquid Glass · Picker"],
  ["lab/glass/merge", "液态玻璃 · 融合", "Liquid Glass · Fusion"],
  ["lab/glass/forest", "液态玻璃 · 森林菜单", "Liquid Glass · Forest"],
  ["lab/library", "动态参考库", "Motion library"],
  ["workshop/proposals", "设计提案", "Design concepts"],
  ["workshop/themes", "品牌主题", "Brand themes"],
  ["workshop/ux", "UX 规范", "UX guidelines"],
  ["workshop/review", "设计评审", "Design review"],
  ["workshop/history", "设计历史", "Design history"],
  ["skills", "设计师 Skill", "Designer skills"],
];
export default function Spotlight({
  items,
  view,
  close,
  all,
  initial = "",
  online = false,
  match,
  title,
}) {
  const en = useEnglish(),
    t = (a, b) => (en ? b : a),
    root = useRef(),
    [query, set] = useState(initial),
    [refs, load] = useState([]),
    [selected, choose] = useState(0);
  useLayoutEffect(() => {
    const d = root.current;
    d.showModal();
    d.querySelector("input").focus();
    return () => d.close();
  }, []);
  const needle = query.trim().toLowerCase();
  useEffect(() => {
    if (!needle || refs.length) return;
    let live = true;
    const timer = setTimeout(
      () =>
        import("./library93.json")
          .then((m) => {
            if (live) load(m.default);
          })
          .catch(() => {}),
      150,
    );
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [!!needle]);
  const list = useMemo(() => {
    const words = needle.split(/\s+/),
      contains = (a) => words.every((w) => a.toLowerCase().includes(w));
    const commands = routes
      .filter((r) => contains(r.join(" ")))
      .slice(0, needle ? 5 : 1)
      .map(([route, zh, eng]) => ({
        title: t(zh, eng),
        detail: route.startsWith("lab") ? "Motion Playground" : "Design Studio",
        href: (online ? "" : "/" + route.split("/")[0]) + "#" + route,
      }));
    const works = items.filter((w) =>
      match
        ? match(w, query)
        : contains(
            [
              title(w),
              w.title,
              w.author,
              w.origin,
              w.category,
              tx(w.category),
              w.kind,
              w.license,
            ].join(" "),
          ),
    );
    const hits = works.slice(0, 6).map((w) => ({
      title: title(w),
      detail: tx(w.category),
      action: () => view(w),
    }));
    const links = needle
      ? refs
          .filter(([, name, url, site, tags]) =>
            contains([name, site, tags, url].join(" ")),
          )
          .slice(0, 4)
          .map(([, name, url, site]) => ({
            title: name,
            detail: t("参考 · ", "Reference · ") + new URL(url).hostname,
            href: url,
            external: true,
          }))
      : [];
    const showAll = {
      title: t("查看全部作品", "All works"),
      detail: works.length.toLocaleString("en-US"),
      action: () => all(query.trim()),
    };
    return [
      ...(needle ? commands : hits),
      ...(needle ? hits : commands),
      ...links,
      ...(works.length ? [showAll] : []),
    ];
  }, [query, refs, items, en]);
  const change = (i) => {
    choose(i);
    root.current
      .querySelector("#hit10-" + i)
      ?.scrollIntoView({ block: "nearest" });
  };
  function key(e) {
    if (e.nativeEvent.isComposing || !list.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      change(
        (selected + (e.key === "ArrowDown" ? 1 : -1) + list.length) %
          list.length,
      );
    }
    if (e.key === "Enter") {
      e.preventDefault();
      root.current.querySelector("#hit10-" + selected)?.click();
    }
  }
  return (
    <dialog
      ref={root}
      className="spot10"
      aria-label={tx("搜索作品")}
      onCancel={close}
      onClick={(e) => {
        if (e.target === root.current) close();
      }}
    >
      <div>
        <div data-ds="search" className="field10">
          <Search size={19} />
          <input
            type="text"
            inputMode="search"
            value={query}
            onChange={(e) => {
              set(e.target.value);
              choose(0);
              root.current.querySelector(".results").scrollTop = 0;
            }}
            placeholder={t(
              "搜索作品、交互和设计参考",
              "Search works, interactions and references",
            )}
            role="combobox"
            aria-label={tx("搜索作品")}
            aria-activedescendant={
              list[selected] ? "hit10-" + selected : undefined
            }
            aria-expanded="true"
            aria-controls="results10"
            onKeyDown={key}
          />
          <button aria-label={t("关闭", "Close")} onClick={close}>
            <X size={18} />
          </button>
        </div>
        <div className="results" id="results10" role="listbox">
          {list.map((r, i) => {
            const Tag = r.href ? "a" : "button";
            return (
              <Tag
                key={i}
                id={"hit10-" + i}
                role="option"
                tabIndex={-1}
                aria-selected={selected === i}
                href={r.href}
                target={r.external ? "_blank" : undefined}
                rel={r.external ? "noreferrer" : undefined}
                onClick={() => {
                  close();
                  r.action?.();
                }}
                onPointerMove={() => choose(i)}
              >
                <b>{r.title}</b>
                <small>{r.detail}</small>
                {r.external ? (
                  <ArrowUpRight size={16} />
                ) : (
                  <ArrowRight size={16} />
                )}
              </Tag>
            );
          })}
          {!list.length && (
            <p>
              {t(
                "没有匹配项，换个关键词试试。",
                "No matches. Try another keyword.",
              )}
            </p>
          )}
        </div>
        <div className="hint10">
          {t("↑ ↓ 选择　↵ 打开　Esc 关闭", "↑ ↓ Select　↵ Open　Esc Close")}
        </div>
      </div>
    </dialog>
  );
}
