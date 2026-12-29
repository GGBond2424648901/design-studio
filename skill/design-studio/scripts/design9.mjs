import {brandTheme,brandNotes} from "./brands.mjs";
import { plan, draftRisks } from "./advisor.mjs";
// The web workbench and the offline Skill run these same reproducible checks.
export const layouts = {
  spread: ["杂志跨页", "Editorial spread"],
  grid: ["均衡网格", "Balanced grid"],
  stack: ["纵向叙事", "Vertical story"],
  split: ["左右对照", "Split comparison"],
};
export const types = {
  brand: ["品牌官网", "Brand site"],
  shop: ["商业网站", "Commerce"],
  system: ["业务系统", "Dashboard"],
  ai: ["AI 产品", "AI product"],
  ios: ["iOS 应用", "iOS app"],
};
export const axes = [
  ["辨识度", "Identity"],
  ["记忆点", "Recall"],
  ["素材质量", "Imagery"],
  ["字形节奏", "Type & rhythm"],
  ["状态完整", "Coverage"],
  ["操作反馈", "Feedback"],
];
const prompts = [
  [
    "direction",
    "方向",
    "Intent",
    "用一句话说清用户来这里做什么，以及完成时能看到什么。",
    "Name the user's task and the visible sign of success.",
  ],
  [
    "taste",
    "记忆点",
    "Identity",
    "去掉标志后，首屏哪个真实内容或构图仍能让人认出品牌？",
    "Hide the logo. Which content or composition still signals the brand?",
  ],
  [
    "frontend",
    "构图",
    "Composition",
    "用相同内容对比两种布局，说明哪种更清楚地引向主操作。",
    "Compare two arrangements of the same content. Which leads to the main action?",
  ],
  [
    "structure",
    "结构",
    "Structure",
    "隐藏配色和装饰，标题、证据和行动的阅读顺序是否仍然成立？",
    "Remove ornament and color. Does the reading order still work?",
  ],
  [
    "hallmark",
    "品牌",
    "Brand",
    "检查明暗背景下的主色、字体回退和长标题，确认旧入口仍可达。",
    "Check contrast, fallback fonts, long titles and existing actions in both modes.",
  ],
  [
    "ui-taste",
    "细节",
    "Craft",
    "检查相邻控件的视觉对齐、点击区域、焦点环和文本截断。",
    "Inspect optical alignment, tap areas, focus rings and truncation.",
  ],
  [
    "impeccable",
    "容错",
    "Resilience",
    "在窄屏、慢网、空数据和失败时，能否看懂现状并继续操作？",
    "Try narrow screens, slow loading, empty data and errors. Can users recover?",
  ],
  [
    "emil",
    "动效",
    "Motion",
    "连续操作能否中途反向？减少动态时，最终状态和焦点是否正确？",
    "Reverse an action mid-transition. Check reduced motion and final focus.",
  ],
  [
    "vercel",
    "键盘",
    "Keyboard",
    "只用键盘完成核心流程，退出弹窗后焦点应回到触发控件。",
    "Complete the main task by keyboard. Return focus on dialog close.",
  ],
  [
    "promax",
    "可用性",
    "Usability",
    "逐项核对选定平台的高风险规范，写下实际验证结果。",
    "Check high-risk rules for the target platform and record evidence.",
  ],
  [
    "operational",
    "数据操作",
    "Operations",
    "用真实列宽、批量选择和部分失败，检查下一步行动及撤回路径。",
    "Test real column widths, bulk selection, partial failure and undo.",
    "system",
  ],
  [
    "ios-design",
    "原生交互",
    "Native UI",
    "验证返回手势、安全区、键盘遮挡和动态字体下的布局。",
    "Check back gestures, safe areas, soft keyboard and Dynamic Type.",
    "ios",
  ],
  [
    "affect",
    "代理状态",
    "Agent states",
    "执行中显示进度与停止入口，敏感动作前请人确认，失败保留输入。",
    "Show progress and cancel, confirm sensitive steps, preserve drafts on failure.",
    "ai",
  ],
  [
    "precision",
    "交易",
    "Purchase",
    "付款前总价和退出路径是否清楚？返回后能否保留已选项？",
    "Check final price, exit and retained selections before purchase.",
    "shop",
  ],
];
function nativeQuestion(x) {
  return (
    {
      9: [
        "开启减少动态效果，确认页面依旧可用。",
        "Enable Reduce Motion and verify the final state.",
      ],
      40: [
        "为图标提供 VoiceOver 可识别的本地化标签。",
        "Check localized accessibility labels with VoiceOver.",
      ],
      42: [
        "用 VoiceOver 检查焦点顺序和状态播报。",
        "Verify VoiceOver reading order and updates.",
      ],
      63: [
        "在 iOS 上检查各字段的键盘类型和完成按钮。",
        "Check iOS keyboard type and return key for each input.",
      ],
    }[x.id] || [
      "在 iOS 上验证目标，按原生交互调整。" + x.zh,
      "Verify the intent with native iOS controls. " + x.name,
    ]
  );
}
export function checks(d, rules) {
  const rows = prompts
    .filter((x) => !x[5] || x[5] === d.type)
    .map(([key, zh, en, why, action]) => ({
      id: key,
      key,
      title: [zh, en],
      question: [why, action],
    }));
  return rows.concat(
    (d.rules || [])
      .map((id) => rules.find((x) => x.id === id))
      .filter(Boolean)
      .map((x) => ({
        id: "ux" + x.id,
        key: "promax",
        title: ["UX " + x.id + " · " + x.zh, "UX " + x.id + " · " + x.name],
        question: d.type === "ios" ? nativeQuestion(x) : [x.zh, x.do],
      })),
  );
}
export function matches(row, query) {
  const haystack = JSON.stringify(row).toLocaleLowerCase();
  return query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .every((word) => {
      if (haystack.includes(word)) return true;
      if (!row.platform) return false;
      return [
        ["减少动态", "低动态", "reduced motion", "reduced-motion"],
        ["键盘", "焦点", "keyboard", "focus"],
        ["读屏", "屏幕阅读器", "screen reader", "voiceover"],
      ].some(
        (group) =>
          group.includes(word) && group.some((term) => haystack.includes(term)),
      );
    });
}
export const themeLink = (source, t) =>
  source.reference.replace("SKILL.md", "references/themes/" + t.slug + ".md");
export function tokens(t, notice, url) {
  return (
    "/* " +
    t.name +
    " · " +
    url +
    "\n" +
    notice +
    " */\n:root {\n" +
    Object.entries(t.vars)
      .map(([name, value]) => "  --" + name + ": " + value + ";")
      .join("\n") +
    "\n}\n"
  );
}
export function canonical(value) {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(
          Object.entries(v).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
        )
      : v,
  );
}
export function compare(a, b, themes) {
  const x = brandTheme(a.brands?.[a.concept],themes.find((t) => t.slug === a.theme)),
    y = brandTheme(b.brands?.[b.concept],themes.find((t) => t.slug === b.theme));
  const together = [...new Set(a.refs)].filter((id) => b.refs.includes(id));
  const union = new Set([...a.refs, ...b.refs]).size;
  const parts = {
    references: union ? Math.round((40 * together.length) / union) : 0,
    layout: Object.hasOwn(layouts, a.layout) && a.layout === b.layout ? 20 : 0,
    theme: x && y ? (canonical(x.brand||x.slug) === canonical(y.brand||y.slug) ? 25 : x.genre === y.genre ? 10 : 0) : 0,
    display: x && y && x.display.face === y.display.face ? 10 : 0,
    tone: x && y && x.dark === y.dark ? 5 : 0,
  };
  return {
    score: Object.values(parts).reduce((n, v) => n + v, 0),
    parts,
    together,
    identical: canonical(a) === canonical(b),
  };
}
export function archive(history, d, now = Date.now()) {
  const key = canonical(d);
  if (history.some((h) => canonical(h.d) === key)) return history;
  while (history.some((h) => h.time === now)) now++;
  return [{ time: now, d }, ...history];
}
export function evaluate(d, rules) {
  const rows = checks(d, rules),
    by = (status) => rows.filter((r) => d.answers?.[r.id]?.status === status);
  const failed = by("issue"),
    passed = by("pass"),
    skipped = by("skip");
  return {
    rows,
    failed,
    passed,
    skipped,
    remaining: rows.length - passed.length - failed.length - skipped.length,
  };
}
export function report(d, k, guides, works, en = false) {
  const f = (a) => a[+en],
    t = brandTheme(d.brands?.[d.concept],k.themes.find((x) => x.slug === d.theme)),
    { rows, failed, remaining } = evaluate(d, k.rules);
  const links = (g) =>
    [g.name, g.author, g.reference, g.site, g.license, g.licenseURL, g.notice]
      .filter(Boolean)
      .join(" · ");
  const lines = [
    "# " + d.name,
    f(types[d.type]) + " / " + f(layouts[d.layout]),
    d.brief,
    d.direction,
    "",
    "## " + f(["参考作品", "References"]),
  ];
  for (const id of d.refs) {
    const w = works.find((x) => x.id === id);
    lines.push(
      "- " + (w ? links(w) : id + " · " + f(["当前不可用", "Unavailable"])),
      d.notes[id] || "",
    );
  }
  lines.push(
    "",
    "## " + t.name,
    t.brand?brandNotes(t.brand):themeLink(
      guides.find((g) => g.key === "hallmark"),
      t,
    ),
    ...Object.entries(t.vars).map(
      ([key, value]) => "- --" + key + " = " + value,
    ),
    "",
    "## " + f(["设计评审", "Review"]) + " · " + d.target,
    failed.length +
      " " +
      f(["待改", "issues"]) +
      " / " +
      remaining +
      " " +
      f(["未检查", "unchecked"]),
  );
  for (const r of rows) {
    const a = d.answers[r.id];
    lines.push(
      "- [" +
        (a?.status || "…") +
        "] " +
        f(r.title) +
        " · " +
        f(r.question) +
        " · " +
        (a?.note || ""),
    );
  }
  const advice = plan(d);
  lines.push(
    "",
    "## " + f(["推荐方法", "Recommended methods"]),
    ...advice.methods.map(
      (m) =>
        "- " +
        (guides.find((g) => g.key === m.key)?.name || m.key) +
        " · " +
        f(m.action) +
        " · UX " +
        m.rules.join(", "),
    ),
    ...draftRisks(d).map((x) => "- " + f(x.title) + " · " + f(x.fix)),
  );
  lines.push(
    "",
    "## " + f(["设计经验", "Lessons"]),
    ...(d.lessons || []).map(
      (x) =>
        "- " +
        x.problem +
        " → " +
        x.fix +
        " · " +
        f(["复测", "Retest"]) +
        " " +
        (x.result || "—"),
    ),
    "",
    "## " + f(["评审笔记", "Review notes"]),
  );
  lines.push(
    "",
    ...axes.map(
      (axis, i) => "- " + f(axis) + "  " + (d.ratings[i] || "—") + "/5",
    ),
    d.memo,
    "",
    "## " + f(["来源与许可", "Sources and licenses"]),
    ...guides.map((g) => "- " + links(g)),
    "",
    ...k.notices,
  );
  return lines.join("\n");
}
