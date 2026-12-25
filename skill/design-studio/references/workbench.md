# 9.2 原作与工作台

优先走已安装的 design-studio MCP。找指定网站时用 search_designs，collection 传 reference，q 传网站或品牌名。核对 title、source 与站内链接。传 ID 给 get_design、get_preview、get_license、get_project_files。按需调用 get_source_code，next 非空就从该字符位置继续。用 get_dependencies 和 get_design_tokens 查看依赖与风格，get_design_md 设置 includeCode 获取带代码的说明。export_project 的 format 可用 zip、md、download，返回本机下载地址。不要将回环地址当作可公开分享链接。

- 核对出处时查看 `credits.reference`（参考链接）、`credits.site`（源站网址）、`credits.label` 与 `credits.by`（署名的角色和名称）。若标注为收录来源或项目维护者，另查原作署名。核对 `license` 与对应提交的许可原文，保留原作者和许可依据。平台名称、通用版权提示均不足以确认作者或开源许可。
- 原作馆 http://127.0.0.1:4290/#studio=refs 。原站影片与图片依赖联网。embed 只表示预检未发现明确限制，当前官网可能已经变化。
- reference 使用 ref- 前缀。page-fragment.html 是公开页面的局部结构，脚本与敏感属性已清理。related 和 brand 是同品牌仓库，需核对提交与目标页面。community 是社区资料。只拿到 reference.json 时明确告知没有原作源码。禁止把影片、商业模板预览或同名社区文档称作原始工程。
- style 用 style- 前缀，repo 用 repo- 前缀，work 用作品原 ID。四类有交叉，不累加成独立作品总数。源码工作台地址为 http://127.0.0.1:4290/#code= 加 URL 编码的完整 ID。
- ZIP 只含清单中的文件、说明和索引。检查缺失依赖和授权，不能保证可独立构建。不要自动安装第三方依赖或执行下载的脚本。复制给 AI 生成的文本可能节选，完整文件通过单独下载获取。
- 网站文件接口需要登录。游客可用以下命令查目录和文件清单。阅读代码优先使用已授权的本机 MCP，网页复制和下载请使用登录后的工作台。脚本不读取浏览器 Cookie，收到 401 时返回站内工作台链接。403 表示此资源未开放，保留出处。不要让用户粘贴密码、Cookie 或第三方登录密钥。
- 本地服务为 http://127.0.0.1:4290/v1 。如果未连接 MCP，可在技能目录执行以下命令。查询索引可离线运行 search.mjs。导出路径必须明确且不覆盖已有文件。

```powershell
node scripts/search.mjs --references --provider "Navbar Gallery" PostHog
node scripts/resource.mjs search PostHog reference
node scripts/resource.mjs files ref-430015d7cb3a





```

