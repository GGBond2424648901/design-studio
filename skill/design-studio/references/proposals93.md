# 设计提案与项目规范 9.3

1. 先写清项目、目标用户、任务、主行动和限制。不要从组件库反推产品。看已有设计和真实内容，保留有辨识度的资产。项目文件仅按用户指定路径读取。
2. 在 Skill 根目录运行下列命令，或在[设计工坊](https://ggbond2424648901.github.io/design-studio/#workshop/proposals)并排查看方案。可重用设计工坊导出的 design-studio.json。匹配完全在设备上完成，按名称、双语关键词、场景和构图排序，仅把结果视为候选。逐一打开重要链接核实适用性。

~~~sh
node scripts/propose.mjs --name Studio --type brand --brief "设计师搜索案例并比较风格" --cta "查看案例"
node scripts/propose.mjs --search Linear --source r
node scripts/propose.mjs --motion --brief "销售额变化"
node scripts/propose.mjs --project design-studio.json --select task --out DESIGN.md
~~~

3. 比较 A 编辑叙事（story）、B 沉浸场景（scene）、C 任务操作（task）。同一份内容分别改变信息顺序、构图、字阶、交互和窄屏动作。逐项解释用户如何完成任务，比较素材成本、可读性和失败风险。系统项目重视数据层级与撤销，移动项目考虑可达区域。明确用户要求的阶段，只有在用户要求先审方案时停在提案阶段。
4. 七站分别用于页面顺序 Landingfolio (l)、色彩与排版 Refero Styles (r)、导航 Navbar Gallery (n)、行动 CTA Gallery (c)、滚动节奏 Scrolltide (t)、交互 React Bits (b)、状态 AffectUI (a)。不同站收录同一产品时保留不同来源，跨方案默认避免重复域名。手动固定优先。只使用公开索引，禁止摘录付费提示、搬运设计文件或把参考链接当成授权。React Bits 有 Commons Clause，AffectUI 区分 Pro 和免费代码。保留作者、参考页、源站与许可和声明，未知写明待核实。核验具体版本与文件后再复用。
5. 在 scripts/motion93.json 查十个项目固定提交、适用条件、原站、署名和 MIT 证据。优先已有依赖或原生 CSS。一次只解决一个反馈问题。避免同时引入功能相同的库。图标、字体、Pro 和另附资源单独核权。不得自行安装外部 MCP。支持键盘、暂停、低动态、页面不可见时停止耗能。
6. 采用后将方案、固定来源、主行动、令牌和断点转为验收条件。生成命令保护现有文件，可先输出到 DESIGN.next.md 再人工合并。对照实际页面修订生成的令牌、字形、授权、交互状态及文案。逐一复测 320/390/768/1440、亮暗色和低动态。记录实际证据。
