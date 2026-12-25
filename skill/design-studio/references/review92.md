# 设计评审 9.2

## 选择方法

在 Skill 根目录运行 `node scripts/plan.mjs system review "中文订单批量退款，保留筛选"`。第一个参数用 brand、shop、system、ai 或 ios，第二个用 discover、build 或 review。按用户的真实目标写简报。输出含最多 4 种方法、来源与 UX 编号。优先采用匹配任务的建议，已有技术栈能解决问题时保留它。方法按项目类型、阶段和中英关键词匹配。不要强行套用关键词命中但与任务无关的建议。

用户提供工坊导出后，可在本地运行 `node scripts/plan.mjs --project design-studio.json review`。同类项目只推荐填写过问题、修复和复测的记录。结合当前数据和设备重新验证。未经允许不要把项目笔记发给外部服务。

## 渲染检查和复测

在安装了 Playwright 和 Chromium 的目标项目根目录调用 Skill 里的 `scripts/audit.mjs`。例如在 Design Studio 根目录运行

```sh
node skill/design-studio/scripts/audit.mjs http://127.0.0.1:4290/ --wait ".hero h1" --widths 390,1440 --reduced --out audit.json
```

支持本机开发地址和本站 Pages。按项目换掉就绪选择器，使用本机 Chrome 时加 `--channel chrome`。需要显式深色偏好时用 `--dark`，可选 `--shot prefix` 会在本机保存截图。核对应用实际主题。自动化使用全新浏览器环境，不代表已登录。不要检查无关页面。报告只写结构路径、视口、统计值和检查建议。脚本不上传报告。工坊的「设计评审中心」支持导入该 JSON，可以将发现的问题加入记录或把 UX 规则加入人工检查。访客保存在浏览器。已登录官网会同步主动记录的内容。

检查页面是否有横向溢出、控件名称、键盘路径、图片替代文字、主标题层次与文字对比。文字使用浏览器的最终计算样式和实色背景逐层合成，普通文字以 4.5、大字以 3 为筛查阈值。渐变、图像、透明组、混合背景等有不确定性，人工复核像素、遮挡和真实焦点顺序。首屏字号超过 8 种、主行动超过 2 个、按钮区域不足 24 像素均属于复核提示，检查例外和间距。每类最多列出 4 个示例。自动结果不能证明无障碍合规或体验优秀。

重复使用同一文案、视口和状态做改前改后对照。记录可复现现象、改动和复测条件。用 `node scripts/studio.mjs --report design-studio.json` 生成含出处和经验的 Markdown。不要把未复测的经验写成已验证。

## 上游

执行 `node scripts/upstream.mjs` 或附加 `--json`。只比对公开默认分支与固定版本以及两份独立文件的内容摘要，不运行仓库脚本。无结果标为 unknown。定时任务见 [每日检查](https://github.com/GGBond2424648901/design-studio/actions/workflows/upstream.yml)。新版本必须检查变更、作者和授权范围，保留许可及 NOTICE 原文，并按提交、路径和内容去重。AffectUI 的 Pro 使用说明不能当作可分发组件。Impeccable 保留第三方声明。UX Pro Max 的规范与不同目录镜像只计一次。
