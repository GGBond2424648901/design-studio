import {brandTheme,brandNotes,recipe} from "./brands.mjs";
import { plan, lessonsFor } from "./advisor.mjs";
import { types, themeLink } from "./design9.mjs";
export const channels = {
  l: ["Landingfolio", "https://www.landingfolio.com/", "页面结构", "Page flow"],
  r: [
    "Refero Styles",
    "https://styles.refero.design/",
    "视觉规范",
    "Visual system",
  ],
  n: [
    "Navbar Gallery",
    "https://www.navbar.gallery/",
    "导航层级",
    "Navigation",
  ],
  c: ["CTA Gallery", "https://www.cta.gallery/", "行动路径", "Conversion"],
  t: [
    "Scrolltide",
    "https://www.scrolltide.co/",
    "滚动叙事",
    "Scroll narrative",
  ],
  b: ["React Bits", "https://reactbits.dev/", "交互节奏", "Interactions"],
  a: ["AffectUI", "https://www.affectui.com/", "产品状态", "Product states"],
};
const direction = {
  story: {
    name: ["编辑叙事", "Editorial"],
    layout: "spread",
    themes: ["studio", "atelier", "editorial", "solstice"],
    why: [
      "让用户先记住项目的独特价值，再用一个真实案例建立信任。",
      "Build recognition with one distinctive claim, then earn trust through a case study.",
    ],
    risk: [
      "首屏需要高质量内容，长文案会挤压主画面。",
      "Needs strong content. Long headlines can crowd the lead image.",
    ],
    grid: [
      "12 栏，标题占 5 栏，主画面占 7 栏。窄屏按标题、主行动、画面排序。",
      "12 columns, 5 for the headline and 7 for imagery. Stack headline, action and imagery on narrow screens.",
    ],
    motion: [
      "翻页式切换 280 ms，段落进入仅淡入一次。",
      "Use a 280 ms page turn with a single fade per section.",
    ],
    spacing: "8 / 16 / 32 / 64 / 112",
    size: "clamp(38px, 6vw, 96px)",
    intent:
      "editorial minimal typography studio portfolio art photography architecture branding light serif editorial-websites",
    sites: "lrnc",
  },
  scene: {
    name: ["沉浸场景", "Immersive"],
    layout: "stack",
    themes: ["midnight", "vantage", "dusk", "blueprint"],
    why: [
      "让用户先体验产品，再展开技术细节。保留一条可跳过演示的路径。",
      "Show the product in action, then reveal the mechanics. Offer a direct path past the demo.",
    ],
    risk: [
      "大画面可能拖慢首屏，在低性能设备上先显示静帧。",
      "Heavy scenes delay first paint. Start with a still on slower devices.",
    ],
    grid: [
      "全宽场景叠加 6 栏短标题。窄屏将说明移到画面下方，禁止劫持滚动。",
      "Overlay a short six-column headline on a full-width scene. Detach the text on mobile and preserve native scrolling.",
    ],
    motion: [
      "主场景 480 ms 渐入，交互响应 160 ms。离屏暂停，可随时跳过。",
      "Reveal the scene in 480 ms. Respond in 160 ms. Pause offscreen and allow skipping.",
    ],
    spacing: "8 / 20 / 40 / 80 / 128",
    size: "clamp(40px, 7vw, 112px)",
    intent:
      "motion scroll 3d animations gradient dark interactive product design tech templates",
    sites: "tbrl",
  },
  task: {
    name: ["任务优先", "Task first"],
    layout: "split",
    themes: ["cobalt", "grid", "refract", "bloom"],
    why: [
      "先呈现用户最常完成的任务，再按需解释细节。",
      "Start with the most common action and reveal detail on demand.",
    ],
    risk: [
      "信息密度较高。把低频操作收进次级入口，保留撤销。",
      "Higher density. Move rare actions into secondary controls and keep undo.",
    ],
    grid: [
      "4 栏说明与 8 栏操作面板并列。窄屏优先显示操作，保留筛选与返回位置。",
      "Place four columns of context beside eight of actions. Put actions first on mobile and restore filters and scroll.",
    ],
    motion: [
      "控件反馈 120 ms，布局过渡 180 ms。失败保留输入并就地重试。",
      "Use 120 ms feedback and 180 ms layout transitions. Retain failed input and retry inline.",
    ],
    spacing: "4 / 8 / 12 / 20 / 32",
    size: "clamp(28px, 4vw, 64px)",
    intent:
      "form button dashboard saas data mega-menu interface application micro navigation pricing signup",
    sites: "cnbl",
  },
};
export const conceptIds = Object.keys(direction);
const flows = {
  brand: [
    [
      "主张 → 代表作 → 制作过程 → 联系",
      "Positioning → Work → Process → Contact",
    ],
    [
      "场景预览 → 交互演示 → 能力 → 咨询",
      "Scene → Interactive demo → Capabilities → Enquiry",
    ],
    ["快速检索 → 分类筛选 → 详情 → 收藏", "Search → Filter → Detail → Save"],
    ["浏览作品", "Explore work"],
  ],
  shop: [
    [
      "品牌故事 → 材质细节 → 真实评价 → 选购",
      "Story → Materials → Reviews → Shop",
    ],
    [
      "商品特写 → 多角度演示 → 规格 → 加购",
      "Feature → Product tour → Options → Cart",
    ],
    [
      "品类 → 比价 → 确认总价 → 结账",
      "Categories → Compare → Total → Checkout",
    ],
    ["选购商品", "Shop now"],
  ],
  system: [
    [
      "今日摘要 → 异常解读 → 处置建议 → 操作记录",
      "Summary → Exceptions → Actions → Audit trail",
    ],
    [
      "运行态势 → 时间轴回放 → 异常定位 → 处置",
      "Status → Replay → Locate → Resolve",
    ],
    [
      "筛选 → 列表 → 详情 → 批量处理与撤销",
      "Filter → Table → Detail → Bulk edit and undo",
    ],
    ["查看任务", "View tasks"],
  ],
  ai: [
    [
      "成果示例 → 输入拆解 → 证据来源 → 试用",
      "Example → Input → Evidence → Try",
    ],
    [
      "任务演示 → 执行轨迹 → 人工接管 → 查看结果",
      "Demo → Trace → Handoff → Inspect output",
    ],
    [
      "输入任务 → 执行与停止 → 审批 → 修正结果",
      "Input → Run or stop → Approve → Revise",
    ],
    ["开始任务", "Start task"],
  ],
  ios: [
    [
      "今日精选 → 内容详情 → 收藏 → 稍后查看",
      "Today → Detail → Save → Revisit",
    ],
    [
      "引导预览 → 触控试用 → 权限说明 → 开启",
      "Preview → Try → Permissions → Enable",
    ],
    [
      "标签导航 → 搜索 → 单手操作 → 手势返回",
      "Tabs → Search → Thumb action → Back",
    ],
    ["打开应用", "Open app"],
  ],
};
const lexicon = [
  [
    /电商|购物|商店|服装|零售|commerce|checkout|shopping/i,
    "shop ecommerce fashion product checkout store pricing",
  ],
  [
    /人工智能|智能体|代理|对话|\bai\b|chat|agent/i,
    "ai artificial-intelligence agent chat automation",
  ],
  [
    /系统|后台|仪表|看板|报表|dashboard|analytics/i,
    "dashboard analytics data saas software interface",
  ],
  [/导航|菜单|navigation|menu/i, "navigation navbar mega-menu"],
  [
    /金融|支付|银行|财务|finance|fintech/i,
    "finance fintech banking payment accounting",
  ],
  [
    /官网|着陆|品牌|网站|landing|brand/i,
    "landing-page branding business portfolio marketing",
  ],
  [
    /建筑|空间|地产|室内|architecture|real estate/i,
    "architecture interior real-estate design studio",
  ],
  [
    /编辑|杂志|摄影|排版|editorial|photo/i,
    "editorial photography serif minimal",
  ],
  [
    /科技|开发|技术|工具|开发者|developer|tech/i,
    "developer technology tools software devtools",
  ],
  [/医疗|健康|医疗|health/i, "health medical fitness"],
  [/教育|课程|学校|learn|education/i, "education course learning"],
  [/餐饮|咖啡|餐厅|food|coffee/i, "food restaurant coffee"],
  [/手机|移动|应用|ios|mobile/i, "ios mobile-app mobile app"],
  [
    /动效|动画|滚动|立体|沉浸|3d|motion|scroll/i,
    "motion scroll 3d animation animations interactive",
  ],
  [/暗黑|深色|暗色|dark/i, "dark black"],
  [/简约|极简|留白|白色|浅色|minimal/i, "minimal white light"],
  [/定价|订阅|购买|pricing/i, "pricing subscription buy"],
  [/登录|注册|login|signup/i, "login signup form"],
  [/搜索|筛选|检索|search|filter/i, "search filter input data"],
  [/按钮|交互|微动|button/i, "micro button interaction"],
  [/作品|画廊|展览|gallery|portfolio/i, "portfolio gallery showcase creative"],
  [/视频|电影|音乐|娱乐|video|film/i, "video media music film"],
];
const normalize = (s) =>
  String(s || "")
    .normalize("NFKC")
    .toLowerCase();
const words = (s) =>
  normalize(s).match(/[a-z0-9]{2,}|[\u3400-\u9fff]{2,}/g) || [];
const expand = (s) => [
  ...new Set([
    ...words(s),
    ...lexicon.filter(([re]) => re.test(s)).flatMap(([, tags]) => words(tags)),
  ]),
];
const hash = (s) =>
  Array.from(s).reduce(
    (h, c) => (Math.imul(31, h) + c.codePointAt(0)) >>> 0,
    17,
  );
export function catalog(rows) {
  return rows.map(([key, name, url, site, tags, extra]) => {
    const data = normalize(
      [name, tags, key === "r" ? site : "", url.split("/").slice(3, 4)].join(
        " ",
      ),
    );
    const colors =
      key === "r"
        ? extra.split(",").filter((x) => /^#[a-f0-9]{6}$/i.test(x))
        : [];
    const free = key === "a" && extra === "Free";
    return {
      key,
      name,
      url,
      site,
      tags,
      colors,
      free,
      data,
      terms: new Set(words(data)),
      host:
        site && !["b", "t", "a"].includes(key)
          ? new URL(site).hostname.replace(/^www\./, "")
          : url,
    };
  });
}
const websites = {
  "nuxt.com": [
    "nuxt/nuxt.com",
    "93265ec1cb284019e50060ca6d942034dc97a341",
    "app",
    "MIT",
  ],
  "supabase.com": [
    "supabase/supabase",
    "dd9aa24556068555582554a3aa6943fd8bf35767",
    "apps/www",
    "Apache-2.0",
  ],
  "midday.ai": [
    "midday-ai/midday",
    "51587319f26a0ffaa9dfccab1920373cb65689b7",
    "apps/website",
    "AGPL-3.0",
  ],
  "astro.build": [
    "withastro/astro.build",
    "93853cbe18dd0988606b9b6be203ec19e56224ca",
    "src",
  ],
  "svelte.dev": [
    "sveltejs/svelte.dev",
    "42b67cfdf56ede7b243ba6d5aa2d65dfd12839b4",
    "apps/svelte.dev/src",
  ],
  "neon.com": [
    "neondatabase/website",
    "670b6fd208c64ed1938c70854ff9613be4c1e43a",
    "src",
  ],
  "twenty.com": [
    "twentyhq/twenty",
    "5c03f9947e5be2f039b4c49d0462be2594e4d144",
    "packages/twenty-website",
    "AGPL-3.0 + exceptions",
  ],
};
export function rights(x, en = false) {
  const host = x.host === "neon.tech" ? "neon.com" : x.host;
  if (Object.hasOwn(websites, host)) {
    const [repo, rev, path, license] = websites[host],
      base = "https://github.com/" + repo;
    const dir =
      host === "supabase.com" && x.site.includes("/docs") ? "apps/docs" : path;
    return {
      author:
        repo.split("/")[0] +
        (en
          ? " contributors · design credit unverified"
          : " 贡献者 · 设计者待核实"),
      source: base + "/tree/" + rev + "/" + dir,
      license: license
        ? (en ? "Code · " : "代码 · ") + license
        : en
          ? "License unverified · reference only"
          : "许可未核实 · 仅参考",
      proof: license ? base + "/blob/" + rev + "/LICENSE" : "",
    };
  }
  const a = x.key === "a",
    b = x.key === "b",
    t = x.key === "t";
  return {
    author: a
      ? "Florian Höller"
      : b
        ? "David Haz"
        : en
          ? "Creator unverified"
          : "原作者待核实",
    license: a
      ? x.free
        ? "MIT"
        : "Pro"
      : b
        ? "MIT + Commons Clause"
        : t
          ? en
            ? "Reference only · Scrolltide"
            : "仅索引 · Scrolltide"
          : en
            ? "License unverified · reference only"
            : "许可未核实 · 仅参考",
    proof: a
      ? x.free
        ? "https://github.com/flohoeller/affectui/blob/6ad98c2ac597a82e90a865d4c2f810e3953787e4/LICENSE"
        : x.url
      : b
        ? "https://github.com/DavidHDev/react-bits/blob/b63089a93961c5466ed1a9eaa6518e51c7586dad/LICENSE.md"
        : t
          ? "https://www.scrolltide.co/ai-policy"
          : "",
  };
}
const topic = {
  brand: "brand",
  shop: "shop commerce",
  system: "dashboard",
  ios: "ios",
  ai: "ai agent",
};
const content = (d) =>
  [d.name, d.brief, d.direction, d.target, d.cta].filter(Boolean).join(" ");
export function search(pool, d, id, site = "", q = "") {
  const intent = direction[id].intent,
    query = normalize(q).trim(),
    fields = expand(query),
    input = expand(content(d)),
    style = words(intent),
    type = expand(topic[d.type]);
  const hit = (a, x) => a.filter((t) => x.terms.has(t));
  const result = [];
  for (const x of pool) {
    if (site && x.key !== site) continue;
    const exact =
      query &&
      (x.data.includes(query) ||
        normalize(x.site).includes(query) ||
        normalize(channels[x.key][0]).includes(query));
    const matching = query ? hit(fields, x) : [];
    if (query && !exact && !matching.length) continue;
    const task = hit(input, x),
      look = hit(style, x),
      domain = hit(type, x);
    const score =
      (query && normalize(x.name) === query ? 160 : 0) +
      (normalize(d.name).trim().length >= 3 &&
      normalize(x.name).includes(normalize(d.name).trim())
        ? 24
        : 0) +
      (exact ? 100 : 0) +
      matching.length * 14 +
      task.length * 5 +
      domain.length * 3 +
      look.length * 3 +
      (x.colors.length ? 1 : 0) +
      (x.free ? 2 : 0) +
      (hash(contentKey(d) + id + x.url) % 811) / 811;
    result.push({
      x,
      score,
      hits: [...new Set([...matching, ...task, ...domain, ...look])].slice(
        0,
        4,
      ),
    });
  }
  return result.sort((a, b) => b.score - a.score);
}
function contentKey(d) {
  return [d.name, d.type, d.target].join("|");
}
export function recommend(d) {
  const s = content(d);
  if (
    /搜索|筛选|管理|审批|控制台|结账|checkout|search|filter|dashboard/i.test(s)
  )
    return "task";
  if (/沉浸|滚动|3d|动画|体验演示|immersive|scroll|motion/i.test(s))
    return "scene";
  if (/故事|杂志|摄影|建筑|编辑|editorial|story|architecture/i.test(s))
    return "story";
  return {
    brand: "story",
    shop: "task",
    system: "task",
    ai: "task",
    ios: "scene",
  }[d.type];
}
export function generate(d, k, pool, en = false) {
  if (!Object.hasOwn(types, d.type)) throw Error("Invalid type");
  const t = (x) => x[+en],
    used = new Set(),
    requested = recommend(d),
    flow = flows[d.type];
  return conceptIds.map((id, i) => {
    const p = direction[id],
      mix=d.brands?.[id], brand=mix?recipe(mix):null,
      theme = brandTheme(mix,k.themes.find(
        (x) =>
          x.slug ===
          (d.concept === id
            ? d.theme
            : p.themes[(hash(contentKey(d)) + i) & 3]),
      ));
    const picks = (d.picks?.[id] || [])
      .map((url) => pool.find((x) => x.url === url))
      .filter(Boolean);
    for (const x of picks) used.add(x.host);
    const ranked = search(pool, d, id);
    const refs = picks.map((x) => ({ x, hits: [], manual: true }));
    const order =
      d.type === "ai"
        ? i === 2
          ? "acnb"
          : i === 1
            ? "tabr"
            : "larn"
        : d.type === "system" && i === 2
          ? "nacb"
          : p.sites;
    for (const key of order) {
      if (refs.length >= 4) break;
      if (refs.some((r) => r.x.key === key)) continue;
      const row = ranked.find(
        ({ x }) =>
          x.key === key &&
          !used.has(x.host) &&
          !refs.some((r) => r.x.host === x.host) &&
          x.site &&
          (key !== "a" || x.free),
      );
      if (row) {
        refs.push(row);
        used.add(row.x.host);
      }
    }
    return {
      id,
      letter: "ABC"[i],
      name: t(p.name),
      theme,
      layout: p.layout,
      why: t(p.why),
      risk: t(p.risk),
      grid: t(p.grid),
      motion: brand ? brand.motion+" · "+brand.ms+" ms / "+t(p.motion) : t(p.motion),
      spacing: brand ? String(brand.gap) : p.spacing,
      size: brand ? brand.vars["study-size"] : p.size,
      flow: t(flow[i]),
      cta: d.cta?.trim() || t(flow[3]),
      recommended: requested === id,
      refs,
    };
  });
}
export function glassSceneFor(d) {
  const input = content(d);
  if (
    !/液态玻璃|玻璃拟态|毛玻璃|液体融合|液态融合|液态取色|liquid[ -]?(glass|ui)|glassmorphism|frosted glass/i.test(
      input,
    )
  )
    return "";
  if (/取色|调色|picker|color wheel/i.test(input)) return "color";
  if (/融合|水滴|粘连|黏附|merge|fusion|droplet/i.test(input)) return "merge";
  if (/暂停|游戏|森林|hud|game|forest|pause menu/i.test(input)) return "forest";
  return "center";
}
export function siteEffectFor(d) {
  const brief = d.brief || "";
  return [
    [/导航|页签|navbar|navigation|tab bar/i, "nav"],
    [/日夜|主题切换|theme switch/i, "theme"],
    [/搜索|search/i, "search"],
    [/收藏|bookmark/i, "save"],
    [/筛选|filter/i, "filter"],
    [/悬浮|toolbar/i, "float"],
    [/主按钮|cta\b/i, "shine"],
  ]
    .filter(([pattern]) => pattern.test(brief))
    .map(([, id]) => id)
    .slice(0, 2);
}
export function designFile(
  d,
  p,
  k,
  guides,
  work = [],
  en = false,
  history = [],
) {
  const l = (a, b) => (en ? b : a);
  const methods = plan(d, "review"),
    t = p.theme,
    rows = k.rules.filter((x) =>
      new Set([...methods.rules, ...d.rules, 9, 36, 41, 69]).has(x.id),
    ),
    missing = l("待确认", "To confirm");
  const lines = [
    "# " + (d.name || l("未命名项目", "Untitled project")) + " · DESIGN.md",
    "",
    types[d.type][+en] + " / " + d.target + " · " + p.letter + " " + p.name,
    d.brief || missing,
    d.direction || "",
    l("主行动", "Primary action") + " · " + p.cta,
    p.why,
    p.risk,
    "",
    "## " + l("任务顺序与响应式布局", "Flow and layout"),
    p.flow,
    p.grid,
    l("间距", "Spacing") + " · " + p.spacing + " px",
    l(
      "窄屏在 768 px 以下切为单列。320、390、768 和 1440 px 分别复核。",
      "Stack below 768 px. Review at 320, 390, 768 and 1440 px.",
    ),
    "",
    "## " + l("设计令牌", "Tokens") + " · " + t.name,
    l("标题字体", "Display") +
      " · " +
      t.display.face +
      " · " +
      l(
        "字体需单独核验。中文回退为系统字体。",
        "Verify font rights separately. Fall back to system CJK fonts.",
      ),
    "~~~css",
    ":root {",
    ...Object.entries(t.vars).map(
      ([key, value]) => "  --" + key + ": " + value + ";",
    ),
    "  --title-size: " + p.size + ";",
    "  --body: system-ui, 'PingFang SC', 'Microsoft YaHei', sans-serif;",
    "}",
    "~~~",
    "",
    "## " + l("交互与状态", "Interaction and states"),
    p.motion,
    l(
      "低动态使用静态终态。保留可见焦点、键盘退出、加载、空态、错误和重试。",
      "Use a still final state for reduced motion. Keep keyboard exit, focus, loading, empty, error and retry states.",
    ),
    "",
    ...siteEffectFor(d).map(
      (id) =>
        l("交互基准", "Motion reference") +
        " · [Design Studio / " +
        id +
        "](https://ggbond2424648901.github.io/design-studio/#lab/interactions/" +
        id +
        ") · MIT",
    ),
    ...(siteEffectFor(d).includes("nav")
      ? [
          l(
            "切换标签时只移动选中背景。固定滚动条占位，核对滚动、键盘与中英文切换前后的导航位置。",
            "Move only the selected background. Reserve the scrollbar gutter and verify stable geometry after scrolling, keyboard use and localization.",
          ),
        ]
      : []),
    "## " + l("借鉴范围与出处", "Reference scope and credits"),
  ];
  const lab = glassSceneFor(d);
  if (lab)
    lines.push(
      "- " +
        l(
          "液态玻璃仅用于可操作的悬浮层。对照实色模式检查可读性与低动态。",
          "Keep glass on floating controls. Compare against solid and reduced motion modes.",
        ) +
        " https://ggbond2424648901.github.io/design-studio/#lab/glass/" +
        lab,
      "- Leo66Gao · LiquidUI · https://liquidui.pages.dev/ · https://github.com/Leo66Gao/Liquid-Glass/tree/01f29ff73e0e64cae9b8481ed23d9cc4cb596c75 · MIT · https://github.com/Leo66Gao/Liquid-Glass/blob/01f29ff73e0e64cae9b8481ed23d9cc4cb596c75/LICENSE",
      "- Duoasa · https://github.com/Duoasa/Liquid-Glass-Design-Spec · https://github.com/Duoasa/Liquid-Glass-Design-Spec/blob/2b92f4880854629a93676e04a8db5723ddf96aee/tokens.json · MIT · https://github.com/Duoasa/Liquid-Glass-Design-Spec/blob/2b92f4880854629a93676e04a8db5723ddf96aee/LICENSE",
    );
  const m = motionFor(d, p.id);
  lines.push(
    "- " +
      [
        l("可选动效", "Optional motion"),
        m.name,
        m.use[+en],
        m.scope[+en],
        m.author,
        m.ref,
        m.site,
        m.license,
        m.proof,
      ].join(" · "),
  );
  for (const { x, hits, manual } of p.refs) {
    const r = rights(x, en);
    lines.push(
      "- " +
        [
          channels[x.key][0],
          channels[x.key][en ? 3 : 2],
          x.name,
          manual ? l("手选", "Pinned") : hits.join(", "),
          r.author,
          x.url,
          x.site || missing,
          r.source,
          r.license,
          r.proof,
        ]
          .filter(Boolean)
          .join(" · "),
    );
  }
  for (const w of work)
    lines.push(
      "- " +
        [
          w.name || w.title,
          w.author || missing,
          w.reference || w.ref || missing,
          w.site || missing,
          w.license || missing,
          w.licenseURL,
          d.notes?.[w.id],
        ]
          .filter(Boolean)
          .join(" · "),
    );
  lines.push(
    l(
      "仅参考布局与交互。未授予媒体、字体、商标或组件再分发权。",
      "Use for layout and interaction research only. No media, font, trademark or component redistribution rights granted.",
    ),
    "",
    "## " + l("验收清单", "Acceptance checks"),
    ...rows.map(
      (x) =>
        "- [ ] UX " +
        x.id +
        " · " +
        (en ? x.do : x.zh) +
        (d.answers?.["ux" + x.id]?.note
          ? " · " + d.answers["ux" + x.id].note
          : ""),
    ),
  );
  for (const x of lessonsFor(d, history).slice(0, 5))
    lines.push(
      "- " +
        l("历史经验，需复测", "Prior lesson, retest") +
        " · " +
        [x.problem, x.fix, x.result].join(" → "),
    );
  lines.push(
    "",
    "## " + l("方法与许可", "Methods and notices"),
    t.brand?brandNotes(t.brand):themeLink(
      guides.find((g) => g.key === "hallmark"),
      t,
    ),
    ...guides
      .filter((g) =>
        [
          "hallmark",
          "promax",
          "precision",
          "think",
          "uizze",
          ...methods.methods.map((m) => m.key),
        ].includes(g.key),
      )
      .map(
        (g) =>
          "- " +
          [
            g.name,
            g.author,
            g.site,
            g.reference,
            g.license,
            g.licenseURL,
            g.notice,
          ]
            .filter(Boolean)
            .join(" · "),
      ),
    "",
    ...k.notices,
  );
  return lines.filter((x) => x != null).join("\n") + "\n";
}

import motion from "./motion93.json" with { type: "json" };
export { motion };
export function motionFor(d, id) {
  const s = content(d);
  const key = [
    [/天气|气象|weather/i, "meteocons"],
    [
      /金额|数字|财务|金融|统计|数据|number|counter|finance|metric/i,
      "number-flow",
    ],
    [/里程碑|庆祝|成就|milestone|celebra/i, "react-rewards"],
    [/加载|等待|loading|spinner/i, "SpinKit"],
    [/图标|icon/i, "icons"],
    [/弹窗|抽屉|modal|dialog|drawer/i, "smoothui"],
    [/tailwind/i, "tailwindcss-motion"],
    [/原生|纯\s*css|vanilla/i, "micron"],
    [/发光|描边|glow|shine/i, "magicui"],
    [/微交互|反馈|react/i, "interior"],
  ].find(([r]) => r.test(s))?.[1];
  return motion.find(
    (m) =>
      m.key ===
      (key || { story: "icons", scene: "magicui", task: "interior" }[id]),
  );
}
