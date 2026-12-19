# 设计馆 4.0

在技能目录运行下表命令。检索只读。统计使用 `node scripts/search.mjs --stats`。第三轮本地索引以站点 data/v4-*.json 为准，代码文件列表位于共享库 round3/files.json。STUDIO_LIBRARY 与 DESIGN_STUDIO_ROOT 的设置沿用 [整站检索](projects.md)。

| 目的 | 命令 |
|---|---|
| 找 Scrolltide 免费模板入口 | `node scripts/search.mjs --references --provider Scrolltide --group scroll 免费` |
| 查看品牌桌面与移动导航来源 | `node scripts/search.mjs --references --provider "Navbar Gallery" PostHog` |
| 查商业转化区域 | `node scripts/search.mjs --references --provider "CTA Gallery" pricing` |
| 查真实产品分析 | `node scripts/search.mjs --styles --provider "Refero Styles" Linear` |
| 查社区原始设计文档 | `node scripts/search.mjs --styles --provider VoltAgent Apple` |
| 查实时动态背景 | `node scripts/search.mjs --studio --group bg Aurora` |
| 查两张图之间的过渡 | `node scripts/search.mjs --studio --group gl cube` |
| 查本地滚动交互、导航、转化和组件 | `node scripts/search.mjs --studio --group nav`，可将 nav 换为 scroll、cta、components |
| 检索 Git 快照及代码 | `node scripts/search.mjs --studio-sources posthog`、`node scripts/search.mjs --studio-files posthog Header.tsx` |
| 按引用 ID 取样板 | `node scripts/search.mjs --ref b75a51981316` |

## 分辨证据类型

1. [原作馆](http://127.0.0.1:4290/#studio=refs) 的 url 指向原站或栏目。某些 Scrolltide 条目共用栏目地址，通过标题定位。access 描述原站权限。related 是同品牌公开仓库文件，不能据此断言它与原站截图的历史版本一致。design 是同名社区风格文档。原作馆的预览只展示该条来源内容。
2. [设计风格](http://127.0.0.1:4290/#studio=styles) 的 colors、shape、type 是参考值。Refero 来自公开分析页，VoltAgent 来自社区文档。样板中的强调色、文字对比、缺省圆角等属于本地推导，三种样板是设计比较工具。不同采集日期与页面会出现差异。生成的文件是项目草案，不能冒称原品牌规范。
3. [动态设计馆](http://127.0.0.1:4290/#studio=all) 的每条本地示例都带 preview、local、commit 和 license。卡片录像包含模拟操作，打开详情后检验真实行为。GL Transitions 使用原片段着色器和本地生成的纹理。React Bits 背景的排版、调参面板以及 HyperUI 的演示反馈是本地扩展。项目原始代码与可运行副本分开。授权按上游 LICENSE、README 和素材单独检查。禁止打包转售或随技能再分发受限组件、模板和提示词。
4. 参考站只给出样式或提示词时，描述实际观察到的机制，不猜测代码或转化率。未明确要求时不要修改来源快照、安装远程服务、购买会员或上传本地资料。

## 落地到项目

先确定受众、业务目标及动作路径。选一套风格和两三个解决不同问题的实现。输出 DESIGN.md 时记录来源、取舍、颜色角色、字体与替代字体、断点、布局尺寸、交互条件、动效时长、回退和验收。品牌官网验证滚动叙事与 CTA 可见性。导航覆盖展开、收起、焦点返回及移动端。商业转化检查定价、试用条件、提交、错误恢复与取消。系统项目结合第二轮多页项目检查列表到详情及操作反馈。着色器检测 WebGL 支持、离屏暂停、帧率与静态回退。
