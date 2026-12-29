# 项目风格试穿与品牌融合

三个 Skill 在自己的目录调用同一个命令。先锁定用户、核心任务、现有品牌约束、设备和语言，再用任务或品牌名缩小范围。保留不同构图的候选，记录取舍。

~~~sh
node scripts/brand.mjs --stats
node scripts/brand.mjs "AI"
node scripts/brand.mjs --id linear.app
node scripts/brand.mjs --id linear.app --format html --out example.html
node scripts/brand.mjs --id stripe --color linear.app --typeface anthropic --shape apple --motion airbnb --name Orbit --type system --brief "Review releases" --cta Approve --en --format html --out try.html
node scripts/brand.mjs --id stripe --format json
node scripts/brand.mjs --id stripe --section Typography --root /path/to/awesome-design-md
~~~

- 以 --id 选择基础场景，--name 开启项目试穿，--type 支持 brand、system、shop、ai、ios。仅向浏览器传入用于展示的字段。--format 可选 html、react、css、js、json、md，--out 只创建新文件。无网络也可渲染。完整原文读取需要本地固定版本，并核验 SHA-256。
- 保持内容、任务和状态一致，分别比较布局、色彩、字体、间距、动作的影响。每个维度只设一个来源。检查窄屏、键盘、焦点、可读性、低动态与空状态。图形、转场和模拟交互由 Design Studio 独立设计。字体回退为系统字体。
- 全领域设计师可用 node scripts/propose.mjs --name Orbit --type system --select task --brand stripe --color linear.app --tempo airbnb --out DESIGN.md。动效设计师审查触发、时长和静态终态，前端开发经验核对控件、输入、嵌入与浏览器测试。
- 本地只读接口 GET /v1/brands?q=keyword 和 /v1/brands/stripe?color=apple。MCP 使用 search_brand_studies 和 get_brand_study。公开站使用 [品牌试穿](https://ggbond2424648901.github.io/design-studio/#workshop/themes/docs)。
- 研究作者 VoltAgent，[仓库](https://github.com/VoltAgent/awesome-design-md)，[许可](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/LICENSE)。逐项记录原作者、原文、源站、许可和证据。导出附带两份 MIT 声明。示例为非官方独立演绎。不要暗示品牌背书或复制商标、付费素材及未授权字体。遵守目标项目自身的许可与署名规则。

## 12 个旗舰项目与 122 个轻量预览

先运行 node scripts/brand.mjs flagship。根据任务匹配项目，再按原始 DESIGN.md 检查证据。journey.intent 是设计取舍，flow 是本站设计的体验路径。所有操作在页面内模拟。不能将其称作品牌官方源码或真实业务。每次生成前检查来源和许可，保留作者、参考原文、源站和声明。

~~~sh
node scripts/brand.mjs --id airbnb --compare pinterest
node scripts/brand.mjs --id stripe --name Orbit --brief "Review your payments" --angle task --color linear.app --motion apple --export orbit-demo
~~~

导出目录必须尚未创建。旗舰项目可直接打开 index.html，也可以修改 src/site.js、src/project.json 和 style.css 后构建 React 入口 app.html。轻量预览可离线运行及嵌入。story、scene、task 分别选首页、产品场景与任务入口。融合时只让一方控制页面结构。字重、控制形状与动效各自验证。避免让新文案掩盖原有任务与当前项目不相符的情况。

对比数据取自默认首屏的 1024 × 680、375 × 700 两张实测视图。55% 为灰度边缘能量相似度，45% 为标题、正文、交互控件和媒体的轮廓重叠，两个视口取平均。平均 78 分或任意宽度 88 分触发人工复查。分数仅用于筛查，无法衡量创意归属，也不包含更改后的文案及配色。核对实际流程，不要自动删除案例。修改结构后，在装有 Edge 的环境中先用 npm install --no-save playwright 安装可选检测工具，再在项目根目录运行 node tools/check-flagships.mjs 测试桌面和手机的 12 条业务路径。运行 node tools/measure-brands.mjs 更新基准 并同步 3 份 visual13.json。
