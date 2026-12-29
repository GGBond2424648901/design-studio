# Design Studio 13.0

## 12 个旗舰项目与 122 个轻量预览

先运行 node scripts/brand.mjs flagship。根据任务匹配项目，再按原始 DESIGN.md 检查证据。journey.intent 是设计取舍，flow 是本站设计的体验路径。所有操作在页面内模拟。不能将其称作品牌官方源码或真实业务。每次生成前检查来源和许可，保留作者、参考原文、源站和声明。

~~~sh
node scripts/brand.mjs --id airbnb --compare pinterest
node scripts/brand.mjs --id stripe --name Orbit --brief "Review your payments" --angle task --color linear.app --motion apple --export orbit-demo
~~~

导出目录必须尚未创建。旗舰项目可直接打开 index.html，也可以修改 src/site.js、src/project.json 和 style.css 后构建 React 入口 app.html。轻量预览可离线运行及嵌入。story、scene、task 分别选首页、产品场景与任务入口。融合时只让一方控制页面结构。字重、控制形状与动效各自验证。避免让新文案掩盖原有任务与当前项目不相符的情况。

对比数据取自默认首屏的 1024 × 680、375 × 700 两张实测视图。55% 为灰度边缘能量相似度，45% 为标题、正文、交互控件和媒体的轮廓重叠，两个视口取平均。平均 78 分或任意宽度 88 分触发人工复查。分数仅用于筛查，无法衡量创意归属，也不包含更改后的文案及配色。核对实际流程，不要自动删除案例。修改结构后，在装有 Edge 的环境中先用 npm install --no-save playwright 安装可选检测工具，再在项目根目录运行 node tools/check-flagships.mjs 测试桌面和手机的 12 条业务路径。运行 node tools/measure-brands.mjs 更新基准 并同步 3 份 visual13.json。


[体验品牌试穿](https://ggbond2424648901.github.io/design-studio/#workshop/themes/docs/linear.app) · [三个 Skill 的离线使用方法](skill/design-studio/references/playground.md)

在设计工坊的品牌主题库中体验 12 个旗舰项目和 122 个轻量预览。切换到项目试穿，输入当前项目、任务和主行动。固定一个版本做对比，使用构图、色彩、字体、间距与圆角、动效五个来源组合一个方向。选择 A、B、C 或全部后应用。现有项目的提案、历史和云端同步复用原来的工作区。示例里的提交、支付、发布、AI 和播放均为本地演示。登录后可复制和下载可独立运行的 HTML、React 嵌入、样式、脚本、说明和许可。

本地运行 npm run test:brands 检查研究、许可、导出和三个 Skill 一致性。可选执行 node tools/compile-studies.mjs /path/to/awesome-design-md 重新读取固定版本，逐个核验后按 tools/directions.tsv 的场景编译。完整原文不在构建包中。

- [品牌研究](https://ggbond2424648901.github.io/design-studio/#workshop/themes/docs) 支持按行业、品牌、色值和字体检索。原文从固定版本的 GitHub 按需读取。使用 [前端开发经验 Skill](skill/frontend-experience/SKILL.md) 在本地检索和复用。
- [液态玻璃](https://ggbond2424648901.github.io/design-studio/#lab/glass/center) 的折射对照提供 Glass HQ 实例。首页共用一个 CSS 材质工具栏，保持布局稳定。

## 界面精修

进入[设计评审中心](https://ggbond2424648901.github.io/design-studio/#workshop/review)选择页面和视口。点选 A、B 测量两轴间距或对齐偏差。层级和同组控件差异仅供复核。可通过分割线对照两张本地截图，或在动效实验室场景运行导航稳定性检测。[Skill 使用说明](skill/design-studio/references/refinement.md)包含其他本地项目的采样命令。精修 JSON 含截图和页面文字，导入仅在浏览器处理。手动记入设计经验的文字随工坊同步。

[官网交互 · Motion Playground 4.0](https://ggbond2424648901.github.io/design-studio/#lab/interactions/nav) 提供导航、筛选、按钮、收藏、悬浮工具、搜索和主题切换示例。调整参数后可保存到本机，登录后复制或下载独立 HTML。离线 Skill 包可打开 assets/playground/interactions.html。官网与实验室共用 public/lab/material.js。用 node skill/design-studio/scripts/surfaces.mjs nav 查看参数与验证方法。

开源设计分享站。发现网站和产品界面，调试动效，按作者与许可筛选案例，分享自己的作品。

[打开交互展示版](https://ggbond2424648901.github.io/design-studio/)　·　[动效实验室 4.0](https://ggbond2424648901.github.io/design-studio/#lab)　·　[设计工坊](https://ggbond2424648901.github.io/design-studio/#workshop)

线上版收录 2,090 项，其中 1,233 项可运行、149 项实录、83 项滚动布局、625 项仅列出处。1,183 项提供经复核的入口文件。使用 Google、GitHub 登录，同步收藏与灵感板。管理员可审核发布状态。本仓库自带五个自有示范，完整作品库与个人数据不在源码包中。程序与 Skill 使用 MIT，示范媒体权利[单列说明](NOTICE.md)。[部署与 Supabase 配置](DEPLOYMENT.md)。

## 本地运行

安装 Node.js 24 和 npm 后，在解压目录执行以下命令。

```sh
npm ci
npm run build
npm test
npm start
```

打开 [首页](http://127.0.0.1:4290/)，本机演示和密码注册无需外部服务。默认只监听本机，端口 4290 到 4293 需可用。生产环境见 [部署说明](DEPLOYMENT.md)。默认没有管理员和示例密码。

| 入口 | 用途 |
| --- | --- |
| [/library](http://127.0.0.1:4290/library) | 动态预览、许可筛选、收藏、对比和源码工作台 |
| [/lab](http://127.0.0.1:4290/lab) | Motion Playground 参数调试、参考库和独立 HTML 导出 |
| [/community](http://127.0.0.1:4290/community) · [/rank](http://127.0.0.1:4290/rank) | 公开主页、投稿、点赞、关注、近七天与全部排行 |
| [/settings](http://127.0.0.1:4290/settings) · [/submit](http://127.0.0.1:4290/submit) | 设置公开身份、备份恢复码、投稿和撤稿 |
| [/admin](http://127.0.0.1:4290/admin) · [/report](http://127.0.0.1:4290/report) | 投稿与源码分开审核、版权反馈、下架与恢复 |
| [/skills](http://127.0.0.1:4290/skills) | 下载设计师 Skill，查询公开元数据和 API 地址 |

## 初始管理员

先注册个人账号，再由服务器操作者运行 `npm run admin -- list`。核对用户 ID 和登录方式后，运行 `npm run admin -- grant 用户ID`，刷新网页。撤销用 `npm run admin -- revoke 用户ID`。审核人不能批准自己的投稿。首次注册不会获得管理员权限。

## 分享和复用

访客可以浏览和分享公开页面，例如 [/works/forma](http://127.0.0.1:4290/works/forma)。站内查看源码、复制给 AI、下载单文件、Markdown、ZIP 与 Skill 需要登录。审核通过展示的投稿只有单独获准分发时才提供代码。收藏夹与点赞榜独立。登录限制仅适用于本站接口，公开 Git 仓库与浏览器加载的前端资源对访问者可见。

开源版附带 Forma、Quantix、Sonic、Lumen、Helix 五个示范及动效实验室。不包含历史采集库、第三方仓库快照、真实账户或 OAuth 密钥。第三方授权和媒体范围见 [权利说明](NOTICE.md)。

## 面向设计师与 AI

- 将 `skill/design-studio` 复制到 Codex 的 skills 目录，开启新会话并使用 `$design-studio`。无需把本地数据库一起放进技能目录。
- 在项目根目录运行 `node skill/design-studio/scripts/community.mjs --q 官网 --license MIT --limit 5`。可用 `--creator` 筛选，或用 `--id forma` 查详情。自建站通过 DESIGN_STUDIO_URL 设置 HTTPS 根地址。
- 同源只读 API 提供 `GET /v1/health`、`GET /v1/search?q=forma&limit=5`、`GET /v1/items/forma`。文件接口需要会话与分发权限。离线索引使用 `node skill/design-studio/scripts/search.mjs --stats`。
- 本地 MCP 客户端使用命令 `node`，参数为 `server/mcp.mjs` 的绝对路径，传输方式 stdio。该进程具备操作者本地文件权限，只连接受信任客户端。

[贡献指南](CONTRIBUTING.md) · [安全说明](SECURITY.md) · [MIT](LICENSE)

## 交互展示版

安装依赖后运行 npm run pages，将 pages-dist 目录的全部内容（含 .nojekyll）发布至 gh-pages 分支根目录。静态版没有 OAuth、数据库或服务端 API。实验室导出仅针对本地生成的练习。不要发布工作目录、个人资料、私有采集库或 .env。

## Skill

解压 [全领域设计师](skill/design-studio.zip) 或 [UI 动效设计师](skill/ui-motion-designer.zip) 到 Codex 的 skills 文件夹，开启新会话后使用 $design-studio 或 $ui-motion-designer。动效设计师内含可单独打开的实验室。执行 node skill/design-studio/scripts/guides.mjs 可离线查看上游署名与许可。

## 9.3 设计工坊

在[情绪板](https://ggbond2424648901.github.io/design-studio/#workshop)选择真实作品、写下简报和借鉴点。点选品牌主题后，可从 UX 规范把具体问题加入评审。设计历史保存当前草稿，比较构图、参考、主题、字体和明暗。完全相同的版本只存一份。线上登录后，情绪板、简报、主题、评审及历史按账户同步到 Supabase。打开工坊、切回页面及在线时定期检查更新，点击云朵按钮可以立即同步。离线编辑先留在浏览器，重连后提交。同时修改会把另一份草稿保存在历史中。访客项目仅在主动合并后上传。独立本机服务的账户单独保存。单个工坊的云端上限为 3 MiB，清理站点数据前请先确认已同步或导出。视觉分在本地按封面和动效代表帧计算，不上传图片，缺少预览时仅显示设计要素分。超过阈值只作提醒。

[设计师 Skill 13.0](skill/design-studio/SKILL.md) 内含同一套离线工具。在 Skill 根目录执行 `node scripts/studio.mjs --help`。
## 9.2 自动评审与设计经验

- [设计工坊](https://ggbond2424648901.github.io/design-studio/#workshop)根据项目、任务和阶段推荐最多四种方法。勾选的 UX 规范会保留。自动评审对问题给出证据与复核建议，不会自动给出人工通过结论。
- [评审中心](https://ggbond2424648901.github.io/design-studio/#workshop/review)支持检查本站首页和导入本地 Playwright 报告。使用方法和边界见 [Skill 评审指南](skill/design-studio/references/review92.md)。记录问题后，在[设计经验](https://ggbond2424648901.github.io/design-studio/#workshop/lessons)补充改动与复测结果，保存版本后供同类项目参考。
- 运行 `npm run upstream` 查看公开来源版本。GitHub Actions 每天 UTC 02:23 计划执行只读比对，另可手动运行。报告见 [Design source monitor](https://github.com/GGBond2424648901/design-studio/actions/workflows/upstream.yml)。对比结果只提示变化，不会修改固定版本或再分发第三方源码。

## 9.3 方案对比与 DESIGN.md

打开「设计工坊 → 方案对比」，输入受众、任务和主行动，比较编辑叙事、沉浸场景、任务操作。每套可固定四条出处，采用时保留历史。可先预览 DESIGN.md，登录后复制或下载。Skill 支持离线执行 `node scripts/propose.mjs --help`。

七站共 4,756 条去重参考链接，按项目类型、双语关键词和方案匹配。十个动效项目固定到具体提交，仅作选型参考。本次没有把这些索引计入作品总数，也没有打包第三方动效库、付费提示或原站设计文件。来源和限制见方案卡片与项目规范。

## 液态玻璃

在 Design Studio 官网测试玻璃控件时，从「动效实验室 → 液态玻璃」进入。可直接打开[控制中心](https://ggbond2424648901.github.io/design-studio/#lab/glass/center)、[取色器](https://ggbond2424648901.github.io/design-studio/#lab/glass/color)、[液态融合](https://ggbond2424648901.github.io/design-studio/#lab/glass/merge)或[森林菜单](https://ggbond2424648901.github.io/design-studio/#lab/glass/forest)。本地网站入口为 /lab#lab/glass/center。只用在可操作的前景层，分别检查明暗背景、实色回退、低动态、触控和键盘。登录后调试台、官网交互、液态玻璃的预设随账号同步，自选背景图片只在当前页面使用。用户中心可搜索、打开、改名、删除和导出预设。本机旧预设点「合并到此账号」后仍保留原件。不同域名间可用 JSON 导出与导入。分享链接只包含场景。导出 JSON 或 React 示例时保留作者、来源及许可，遵循站内登录流程。

森林背景由 Canvas 实时绘制。光学渲染用按需加载的 WebGL2 Worker，缺少硬件支持时自动切换至 CSS。许可见「来源与许可」及 src/glass/liquidui/CREDITS.md。
