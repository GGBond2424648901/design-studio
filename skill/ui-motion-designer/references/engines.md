# 选型与复用

- 优先已有 CSS、WAAPI 或项目引擎。React 共享布局、手势选 Motion，SVG 与交错时间轴可选 Anime.js，已有 GSAP 项目继续沿用。避免多个库竞争 transform。
- affectUI 参考 React 交互和 AI 状态，lottie-web 播放已有素材。Ola 适合数值追踪，Shifty 与 TweenJS 用于补间或原有生态。
- Konva 用于编辑画布，Two.js 用于二维绘制，LUME 用于 HTML 三维场景。gifenc 编码 GIF。Blender、Manim、Motion Canvas 与 Remotion Skills 适合离线动画或演示。
- 组件源码在 UI-Design-Reference-Library/sources，原有引擎在 UI-Motion-Sources，按 manifest.json 的仓库和提交定位。只读需要的文件，按对应版本核查许可、依赖与署名，勿自动执行第三方脚本。目录不存在时仍可独立使用本技能。
- 实验室打开 assets/playground/index.html，无需服务。选择预设、风格，拖动进度检查中间帧，切换 JS/CSS，保存至当前浏览器收藏或复制代码。读取 assets/playground/model.js 可复用相同的采样函数。预览速度和循环是检查工具。接入时按项目容器调整距离，数据滚动目标为纯数字节点。

