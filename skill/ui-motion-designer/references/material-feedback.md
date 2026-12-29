# 材质与输入反馈

先确定数值与命中区域。滑杆、进度、位置和可访问状态随输入立即更新，松开时只对高光与轮廓回弹。按下及时回应，离开、取消、多次点击、触控滚动和键盘激活都要有稳定终态。共享工具栏避免每个按钮重复采样。优先 CSS，折射有明确用途再隔离加载图形引擎。检查实色回退和低动态。

参考 [Douasa 的文章](https://x.com/double_asa/status/2137569493551296690) 与 [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/materials)，仅链接。[Glass HQ](https://glassapp.dev/liquid-glass) 的工具栏 Web 演示采用 MIT，见[许可](https://github.com/Glass-HQ/liquid-glass/blob/611e138bf58115d6ac7b9d7026aa0685ce7926f8/LICENSE)。在[实验室](https://ggbond2424648901.github.io/design-studio/#lab/glass/center)选择「折射对照」。
已安装 `$frontend-experience` 时，用它复核焦点、状态、性能和移动端。将测量结果交给 `$design-studio` 评审。
