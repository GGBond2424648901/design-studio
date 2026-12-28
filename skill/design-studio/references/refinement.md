# 专业界面精修 · 11.0

进入[设计工坊 → 评审](https://ggbond2424648901.github.io/design-studio/#workshop/review)。本站可直接测量。其他项目从项目根目录调用本包脚本，已有 Playwright 的环境即可。只用隔离会话，不打开个人浏览器资料。若用系统 Edge 带上 --channel msedge，使用 Playwright 自带 Chromium 时省略。

```sh
node skill/design-studio/scripts/refine.mjs http://127.0.0.1:4290/ --width 1440 --height 900 --wait ".hero h1" --scenario hero --out before.json --channel msedge
node skill/design-studio/scripts/refine.mjs http://127.0.0.1:4290/lab --wait ".labTop10" --scenario lab --out lab.json --channel msedge
```

- 桌面和手机各固定视口、缩放、语言、内容及主题，待字体就绪。默认深色偏好与减少动效。可用 --light、--motion 和 --shot 文件名。对照 320、390、768、1440 宽度。载入前用 --wait 指定就绪元素，--focus 传入 CSS 选择器可将指定区域滚动到视口中部。脚本只接受本机或 Design Studio Pages 地址，拒绝覆盖已有文件。私密页面先脱敏。JSON 含首屏截图、元素短标签和几何数据，仅在本机打开。不要将报告或截图自动上传或提交。
- 在评审中导入 studio-refine/1 文件，选定两个可见对象。看真实边界、空隙和容器内边距。按阅读组、功能组和模块区分间距。不要强行取整或照搬视频数值。
- 按共同起始边、中心轴或末端查看偏差，说明为何需要共线。允许字形、图标与浮动操作的光学校正。不确定时先标注供复核。
- 先定义用户最重要的任务。视觉层级以字号和字重作粗排，核对标题连续性、主行动和数据主次。启发式提示需结合对比度、真实内容和任务判断。首屏看不到标题不代表整页缺失。
- 检查同父级同类控件的高度、字号、字重、圆角和水平内边距。选中态、风险操作、图标按钮与插图可有意不同。每组每字段定位一对代表差异，用实际 DOM 验证，避免机械抹平。
- 保存修改前文件，修订后在相同条件生成 after.json。在对比中分别打开两份 JSON 或 PNG/JPEG/WebP，拖动分割线或用方向键复核，宽高比不同先重新采样。比较任务路径、品牌记忆点和首屏易读性。
- 默认 still 观察静止状态。--anchors "header,nav" 指定持久元素，保持 DOM 顺序。lab 在实验室切换参考库、玻璃、官网交互及调试台，hero 切换到下一件再返回。仅对受控的本项目使用这两个动作。采样各帧的 x、y、宽、高和页面滚动相对初始值的最大绝对差。基准误差 1 CSS px，节点缺失、标签位置变化及滚动跳动要复核。没有锚点时更换选择器，不算通过。这个指标不等于 CLS。跨帧替换、隐藏标签和低帧率会影响结果。
- 将可复现问题、证据、修复和复测分别写入项目设计经验。附宽度、选择器、动作、预期与实测。只在用户明确要求时发布。登录后手动保存的经验文字可随工坊同步；预览文件不随项目同步。

方法参考 [Yasir 的金融面板改版](https://x.com/yasirahmadnoori/status/2137165745285153208)，由[观默分享](https://x.com/guanmo_ai/status/2137353085395886301)。原站 X。视频许可未核实，仅链接。测量工具由 Design Studio 独立编写，遵循项目 MIT 许可。
