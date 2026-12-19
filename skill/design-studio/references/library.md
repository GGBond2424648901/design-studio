# 本地资源说明

- 作品索引在 data/works.json，仓库快照在 data/repos.json，原有共享参考在 data/catalog.json。缩略图在 public/gallery，实际页面由 src、public 与 sources 共同提供。
- 原创项目由本站前端实现，内置示例数据。Helix 的封面是视觉主图，体验页使用实时三维着色器。
- 源码预览在本地另一端口运行选中的页面。直接检查 local 文件及邻近样式、脚本和许可文件。站内为了本地运行可能使用替代字体、依赖及图片，仓库保留原始内容。一个仓库可包含多个案例。不同版本也可能各留一份快照。
- 动效演示由 public/lab/frames.js 的 paintCase 绘制。条目中的网址与 local 对应借鉴的来源。查看演示实现需读 frames.js、cases.js，实际组件应检查来源路径。
- 组件实演通过 src/Orb.jsx 装载 studio/orbui 的组件源码并驱动示例状态。引擎示范通过 src/Shader.jsx 和 public/effects 的示范入口运行。Paper 实际调用版本以 package-lock.json 为准，源码档案另存。
- 原 UI 动效技能及外部参考保持独立。共享目录为 UI-Design-Reference-Library 与 UI-Motion-Sources。由本地网页访问动效实验室，或用原有独立实验室。不要直接编辑第三方源目录。
- 查看用户明确选定的灵感板时只读 SQLite。写入收藏、删除、共享或发布前须确认属于该任务。

