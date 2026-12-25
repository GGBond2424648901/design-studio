// Shared by the workbench and the offline Skill. Rules are advice, never a pass mark.
export const phases = {
  discover: ["定方向", "Direction"],
  build: ["做方案", "Build"],
  review: ["做评审", "Review"],
};
const primary = {
  brand: "taste",
  shop: "precision",
  system: "operational",
  ai: "affect",
  ios: "ios-design",
};
const methods = {
  taste: [
    [39, 110],
    "用具体作品建立首屏记忆点，让标题指向唯一主行动。",
    "Lead with real work, a distinctive headline and a clear next step.",
  ],
  precision: [
    [32, 83, 133],
    "核对总价、返回后的选项与付款失败时的输入。",
    "Check totals, selections on return and recovery from a failed payment.",
  ],
  operational: [
    [71, 91, 140],
    "沿用现有组件。保留筛选上下文，验证部分失败与批量撤销。",
    "Keep the existing stack. Test filter continuity, partial failure and bulk undo.",
  ],
  affect: [
    [93, 92, 81],
    "让用户能停止生成、接管任务并看到已保留的结果。",
    "Test stopping, human handoff and retained results.",
  ],
  "ios-design": [
    [24, 63, 42],
    "用大字体、返回手势和软键盘验证主路径。",
    "Check large type, back gestures and the software keyboard.",
  ],
  direction: [
    [77, 87],
    "对照参考和用户目标，保留有依据的差异。",
    "Connect each reference to a task and a distinctive choice.",
  ],
  hallmark: [
    [50, 76],
    "用双语标题和两种主题检验品牌色、字体与回退。",
    "Test both themes, fallback type and bilingual headlines.",
  ],
  impeccable: [
    [36, 39, 69],
    "核对最终渲染的层级、对比度与溢出。复杂底图需要目测。",
    "Inspect computed contrast, hierarchy and overflow. Review image overlays by eye.",
  ],
  emil: [
    [9, 108, 119],
    "验证轮播暂停、过渡中断与减少动态时的最终状态。",
    "Test carousel pause, interrupted transitions and reduced motion.",
  ],
  vercel: [
    [28, 41, 141],
    "全程使用键盘完成操作，退出后检查焦点位置。",
    "Complete the flow by keyboard and check focus on exit.",
  ],
  promax: [
    [79, 90, 4],
    "检查无结果、清空条件、返回列表时的滚动恢复。",
    "Test zero results, reset and restoration of list position.",
  ],
  frontend: [
    [16, 64, 65],
    "保留首屏主次顺序，在断点两侧检查窄屏操作。",
    "Preserve reading order and test mobile actions around breakpoints.",
  ],
  structure: [
    [21, 73],
    "只用标题和正文读一遍，确认栅格和行长有助于阅读。",
    "Read just the headings and copy. Check measure and grid.",
  ],
  think: [
    [107, 137, 80],
    "模拟登录或提交失败，保留输入并给出可执行的下一步。",
    "Simulate sign-in and submission errors. Preserve input and offer recovery.",
  ],
  "ui-taste": [
    [22, 23, 40],
    "核查图标名称、点击尺寸和按钮间隔。",
    "Check icon labels, target size and spacing.",
  ],
  locale: [
    [120, 110, 112],
    "显式简繁体优先于地区。用中文输入法和长译文复测。",
    "Honor explicit scripts before region. Test IME input and longer translations.",
  ],
};
const signals = [
  [/检索|搜索|筛选|作品库|目录|search|filter|catalog/i, "promax"],
  [/键盘|焦点|无障碍|focus|keyboard|accessib/i, "vercel"],
  [/转场|轮播|动画|动效|motion|carousel|animation/i, "emil"],
  [/表格|批量|仪表盘|报表|批处理|table\b|dashboard|bulk/i, "operational"],
  [/代理|智能体|生成中|流式|agent|streaming|chatbot/i, "affect"],
  [/支付|结账|购物|结算|checkout|payment/i, "precision"],
  [/登录|表单|注册|sign.?in|form\b|login/i, "think"],
  [/多语言|中文|简繁|国际化|双语|输入法|i18n|locale|zh-han/i, "locale"],
  [/品牌|主题|配色|brand|theme|palette/i, "hallmark"],
  [/手机|窄屏|移动|适配|mobile|responsive/i, "frontend"],
  [/可读|对比|溢出|contrast|overflow/i, "impeccable"],
  [/排版|结构|栅格|grid|layout/i, "structure"],
  [/按钮|图标|触控|button|icon|touch/i, "ui-taste"],
];
export function plan(d, phase = d.phase || "build") {
  if (!Object.hasOwn(primary, d.type) || !Object.hasOwn(phases, phase))
    throw Error("Unknown design type or phase");
  const keys = [primary[d.type]],
    text = [d.target, d.direction, d.brief].join(" ");
  const scored = signals.filter(([re]) => re.test(text)).map(([, key]) => key);
  const core = {
    discover: ["direction", "hallmark"],
    build: ["frontend", "ui-taste"],
    review: ["impeccable", "vercel"],
  }[phase];
  const sequence =
    phase === "review"
      ? [core[0], ...keys, ...scored, ...core]
      : [
          ...keys,
          ...(phase === "discover" ? [core[0]] : []),
          ...scored,
          ...core,
        ];
  const result = [],
    seen = new Set();
  for (const key of sequence) {
    const source = key === "locale" ? "promax" : key,
      [ids, zh, en] = methods[key];
    const existing = result.find((x) => x.key === source);
    if (existing) {
      if (!seen.has(key)) {
        existing.rules.push(...ids);
        existing.action = [
          existing.action[0] + " " + zh,
          existing.action[1] + " " + en,
        ];
      }
      seen.add(key);
      continue;
    }
    if (result.length === 4) continue;
    seen.add(key);
    result.push({
      key: source,
      action: [zh, en],
      rules: [...ids],
      reason: keys.includes(key)
        ? "product"
        : scored.includes(key)
          ? "brief"
          : "phase",
    });
  }
  return {
    phase,
    methods: result,
    rules: [...new Set(result.flatMap((x) => x.rules))],
  };
}
export function draftRisks(d) {
  const issues = [];
  const add = (code, zh, en, fix, fixEN) =>
    issues.push({ code, title: [zh, en], fix: [fix, fixEN] });
  if (!d.brief?.trim())
    add(
      "task",
      "未写明用户任务",
      "Task missing",
      "补充使用者、行动和成功信号。",
      "Specify audience, action and success signal.",
    );
  if (d.refs?.length > 1 && !d.refs.some((id) => d.notes?.[id]?.trim()))
    add(
      "refs",
      "参考缺少取舍依据",
      "References have no rationale",
      "给主参考写一条借鉴点和一条避用项。",
      "Note one idea to borrow and one to avoid.",
    );
  if (
    Object.values(d.answers || {}).some(
      (x) => ["issue", "pass"].includes(x.status) && !x.note?.trim(),
    )
  )
    add(
      "proof",
      "评审结论缺少证据",
      "Decision without evidence",
      "记录视口、操作与实际结果。",
      "Record viewport, action and observed result.",
    );
  if (
    Object.values(d.ratings || {}).length >= 3 &&
    !d.memo?.trim() &&
    !Object.values(d.answers || {}).some((x) => x.note?.trim())
  )
    add(
      "rating",
      "打分缺少说明",
      "Ratings lack context",
      "补一条具体观察，再确定分数。",
      "Add a specific observation to support ratings.",
    );
  return issues;
}
export function lessonsFor(d, history = []) {
  const out = new Map();
  for (const x of [d, ...history.map((h) => h.d)]) {
    if (x.type !== d.type) continue;
    for (const lesson of x.lessons || []) {
      if (!out.has(lesson.id))
        out.set(lesson.id, { ...lesson, project: x.name });
    }
  }
  return [...out.values()].filter(
    (x) => x.result.trim() && x.fix.trim() && x.problem.trim(),
  );
}
