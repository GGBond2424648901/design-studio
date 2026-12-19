# 整站与系统的查找和使用

从技能目录执行命令。先读取 `node scripts/search.mjs --stats`。第二轮有独立的项目、页面和源码索引。第一轮的 `--sources`、`--originals`、`--new`、`--files` 保持原有范围。需要本地预览时打开 [项目馆](http://127.0.0.1:4290/#origin=projects)，详情中切换页面。卡片播放的是原项目的浏览器实录，可能包含模拟滚动。判断实际动效、键盘和触控表现时亲自操作详情页。

| 设计任务 | 查询方式 | 观察重点 |
| --- | --- | --- |
| 高端品牌、创意工作室 | `node scripts/search.mjs --sites --industry 创意机构` | 对比 Kinetic 与 Mueller 的首屏排版、作品叙事、导航和行动入口 |
| 品牌与零售 | `node scripts/search.mjs --commercial --industry 家居` | 对比 Ivory Flow、Lumen / 80、Furniture Shop 的图片节奏、目录、咨询或订单入口 |
| 商业转化与详情 | `node scripts/search.mjs --commercial --multi 房源` | 走完 Villa Agency 的列表、详情、联系路径，记录每步的信息与动作 |
| 内容与交易平台 | `node scripts/search.mjs --commercial Classimax` | 比较访客浏览、个人资料、收藏和发布管理页面 |
| 任务协作系统 | `node scripts/search.mjs --systems --multi 会话` | Shadcn Admin 的任务、会话、用户、设置，以及窄屏导航 |
| 业务运营与账户 | `node scripts/search.mjs --systems 账单` | Vuestic Admin 的用户、账单、定价和偏好，区分业务任务和样式演示 |
| 作者与来源 | `node scripts/search.mjs --projects --provider TemplateMo --limit 4` | 按作者缩小结果，再与其他来源对照 |

## 从预览追溯源文件

- `node scripts/search.mjs --id p2-satnaing--shadcn-admin` 返回项目入口、页面、上游版本和实现目录。用 preview 进入设计中心，routes 为已筛选的子页。src 指向隔离的预览副本。只在受限的站内预览中运行第三方代码。
- `node scripts/search.mjs --project-files --id p2-satnaing--shadcn-admin chats` 查找聊天界面源码。也可以用 `--project-files --commercial villa` 查本地文件。local 是原文件路径，sourceRoot 是项目目录，implementation 优先指向源码目录。仅在需要时读取具体文件。
- `node scripts/search.mjs --project-sources --limit 8` 含未上架项目。按 --id 或仓库名检索原包和 Git 快照。preview 为空表示仅归档。加 --projects 限定为已上架的来源。原始索引位于 STUDIO_LIBRARY 下的 round2 目录，默认在 ./library。项目子页不能重复计算为独立设计。仓库、模板归档和已上架项目有交集，不能把三者相加。
- 原始快照、模板包和本地适配副本分开。核对 LICENSE、模板署名要求及素材权限，未明示可复用时仅作参考。禁止将模板站的免费访问等同于无限制商用授权。网络请求、外部跳转、真实身份、订单与提交可能受限，不能据此断言后端可用。

## 落地检查

以业务流程组织设计。官网先确认受众、差异点、可信证据和转化动作。电商检查商品发现、选择、价格与库存、购物车及售后。业务系统检查角色、列表筛选、详情、编辑、确认与撤销。按需回看桌面和手机的不同导航结构。对示例缺少的加载、空白、冲突、失败和权限边界单独设计，验收时区分界面演示和真实端到端流程。
