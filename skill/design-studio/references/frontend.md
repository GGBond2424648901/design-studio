# 前端实现交接

区分内容与操作层。先尝试移除重复卡片底板，以对齐、字重和组间距建立结构。图像上方的三个相关操作可共用一个带衬底的工具栏。图标和命中框保持稳定，按下、拖动和松开只移动反馈层。对照标准、清透、实色三态，记录低动态、减少透明度和无 WebGL 时的结果。

可使用 [品牌研究](https://ggbond2424648901.github.io/design-studio/#workshop/themes/docs) 按任务挑选品牌研究文件，文件独立于可直接应用的主题。研究来自 [VoltAgent](https://github.com/VoltAgent/awesome-design-md)，MIT，商标、字体和品牌视觉另行核实。记录哪些规则沿用、哪些剔除以及测试依据。

已安装 `$frontend-experience` 时交接给它，按需调用它的 scripts/brand.mjs，回传具体交互路径与测量前后证据。复杂动效由 `$ui-motion-designer` 提供参数。没有安装时照常按上述步骤完成。

参考 [Douasa 的原文](https://x.com/double_asa/status/2136793813272162596)、[英文增补](https://x.com/double_asa/status/2137569493551296690)、[Apple HIG](https://developer.apple.com/design/human-interface-guidelines/materials) 和 [Glass HQ](https://glassapp.dev/liquid-glass)。文章和指南仅作参考，Glass HQ 的 Web 代码按 MIT 声明使用。
