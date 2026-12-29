---
name: ui-motion-designer
description: 支持 134 份品牌研究检索、动态试穿与多品牌融合。检索 UI 设计参考库和本地组件源码，设计、实现、调试和审查 Web 与 React 产品的交互动效。用于按钮反馈、布局与路由转场、弹簧手势、流式 AI 状态、数据过渡、滚动叙事、减少动态效果，或打开 Motion Playground 调参。支持液态玻璃实验、动态取色与水滴融合。纯静态布局和视频剪辑交给相应专长。
---

# UI 动效设计师 6.0

优先使用 12 个旗舰项目，另有 122 个轻量预览。按任务节点设计动效。分别验证滚动、点击反馈、取消和恢复，减少动态效果时应直接呈现终态。

执行 node scripts/brand.mjs flagship 列出流程与来源。详见[项目手册](references/playground.md)。

需要品牌研究、项目试穿、动效或多品牌融合时，先查[统一调用手册](references/playground.md)，再用 `node scripts/brand.mjs --stats` 和 `node scripts/brand.mjs --id linear.app --format json` 读取固定版本。按交互任务选择动效来源，复测重播、键盘与减少动态。

处理触控、折射与材料回弹时查[前端开发经验](references/material-feedback.md)。可与 $frontend-experience 联动。

实现官网微交互、导航切换或主题扩散时，先按[调参与验收](references/surfaces.md)选择案例。在[离线实验室](assets/playground/interactions.html)试调，验证键盘、触控、低动态模式与导出的独立 HTML。 运行 `node scripts/surfaces.mjs nav` 获取可调参数和[官网交互](https://ggbond2424648901.github.io/design-studio/#lab/interactions/nav)直达链接。

在 Design Studio 官网测试玻璃控件时，从「动效实验室 → 液态玻璃」进入。可直接打开[控制中心](https://ggbond2424648901.github.io/design-studio/#lab/glass/center)、[取色器](https://ggbond2424648901.github.io/design-studio/#lab/glass/color)、[液态融合](https://ggbond2424648901.github.io/design-studio/#lab/glass/merge)或[森林菜单](https://ggbond2424648901.github.io/design-studio/#lab/glass/forest)。本地网站入口为 /lab#lab/glass/center。只用在可操作的前景层，分别检查明暗背景、实色回退、低动态、触控和键盘。网页预设保存在当前浏览器，上传图片只在当前页面使用。分享链接只包含场景。导出 JSON 或 React 示例时保留作者、来源及许可，遵循站内登录流程。

设计和评审先按[设计复核指南](references/field-guide.md)选择证据。运行 node scripts/guides.mjs 检索八项上游资料。涉及主题、跨框架动效和减少动态效果时验证首帧、连续操作和降级路径。

以用户正在操作的产品为准。只要求建议时交付方案，只要求实验室时打开本技能的 assets/playground/index.html（Windows 可运行 node scripts/preview.mjs），无需修改业务工程。以下路径相对技能目录。

## 从操作出发

1. 读取项目设计约定、入口、组件、样式及依赖。可运行 node scripts/inspect.mjs "项目路径" 定位现有实现。先复现交互，找出状态所有者和用户需要跟踪的对象。保留现有框架、品牌和业务行为。
2. 设计新交互、选型或需要参考时，先按 [参考库](references/library.md) 运行 node scripts/search.mjs "场景 关键词" 并阅读最相关的源码或原始说明，记录借鉴点、适配限制与来源。只要求查参考时，给出匹配案例和取舍即可。对复杂改动先写简短状态表，列出触发、起止状态、用户注意点、重复触发或反向、失败及低动态替代。高频任务让反馈立即开始，避免把业务请求、焦点或点击锁在动画结束之后。没有信息价值的区域保持静止。
3. 从 [设计与参数](references/design.md) 选择风格，优先复用现有 token。按 [场景处方](references/patterns.md) 处理微交互、页面、物理、AI、数据与创意动画。需要新引擎、查源码或导出代码时读 [引擎与实验室](references/engines.md)。
4. 先完成一个典型交互，从真实控件验证再扩展同类组件。分离外层布局与内层变换。每个属性同一时刻只有一个控制者。组件卸载时清理动画、监听和异步回调，避免过期结果覆盖新状态。
5. 按 [验证](references/audit.md) 实测。可运行 node scripts/audit.mjs "项目路径" 获取静态线索。交付改动、可体验入口、实测场景及限制。未运行的测试明确标记。

参考库的 128 个原创案例可用 node scripts/search.mjs "动作关键词" --cases 检索并查看关联路径。实验室的 12 个预设用于调节运动，复制片段时把 .target 映射到实际视觉层，交由业务状态触发。不要把示例里的展示数据、模拟 AI 或一次性播放逻辑接到生产任务上。视频宣传片和离线渲染可交由 motion-studio。



