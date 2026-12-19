# 正式部署手册

## 本地验收

先使用起步包在本地完成验证。仓库没有推送或购买操作。网站依赖 Node.js 服务和持久化数据库，仅部署 dist 会缺少登录、审核和源码接口。

```sh
node tools/preflight.mjs
npm ci
npm run build
npm test
docker compose --env-file deploy/production.example config -q
docker build -t design-studio:6 .
docker run --rm --network none design-studio:6 npm test
```

预检从干净的候选目录运行，发现 .env 或 SQLite 文件会停止。检查 [权利说明](NOTICE.md)，复核演示图、字体、商标。确认可以分发后，仅将候选包的文件提交到新的 GitHub 仓库。不要将完整资料库初始化为公开仓库。GitHub Actions 仅测试，不发布。对默认分支开启审查和检查通过要求。

## 具备服务器与域名后

1. 使用支持 Docker Compose 的单机，准备三个单独的 HTTPS 地址。分别用于主站、预览和媒体。预览与媒体建议放在与主站不同的注册域下。设置对应 DNS 并允许外部访问 TCP 80、443。服务内部端口 4290–4293 保留在回环接口，Caddy 与服务共享网络。参见 [Caddy 自动 HTTPS](https://caddyserver.com/docs/automatic-https)。
2. 在服务器上把 `deploy/production.example` 复制为项目根目录 `.env`，填写真实地址，不附加路径、端口或末尾斜杠。不要把本机开发密钥带到生产机。文件仅供部署账户读取。密码登录默认可用，缺少 OAuth 配置的提供商会自动隐藏。
3. 在 [Google Web 授权配置](https://developers.google.com/identity/protocols/oauth2/web-server) 和 [GitHub OAuth 应用设置](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app) 分别创建生产应用。回调使用主站根地址加 `/api/auth/callback/google` 和 `/api/auth/callback/github`。按实际站点补全主页、隐私条款、联系人和发布状态。仅服务端配置对应 CLIENT_ID 和 CLIENT_SECRET。保留本机应用。
4. 确认预览清单，再执行 `docker compose config -q`、`docker compose up -d --build` 和 `docker compose ps`。Caddy 使用独立证书卷。用 `docker compose exec studio node tools/admin.mjs list` 查账号，再用 grant 与用户 ID 指定管理员。不要建立默认密码。
5. 从外部验收 HTTPS、实际登录回调、匿名下载 401、已登录未授权 403、两用户审核、撤稿、举报、站点地图和移动端。检查 Cookie、上传限流、日志脱敏、备份和恢复。核实隐私条款、申诉处理、访问地区和运营要求后再开放流量。

## 发布内容与未来 CDN

- 只部署干净起步包。data/starter.json 是默认五件作品的清单。可在构建前用 data/publish.json 覆盖整个清单，分别控制 preview、download 与具体 assets。未列入清单的资源不应放入 public，此目录会进入构建产物。切勿把完整本地资料盘挂入公开容器。
- `node tools/media-plan.mjs` 只生成封面与预览视频的大小、键名、SHA-256 和审批状态，不访问网络。cdn 未单独设为 true 的条目全部待核。将来接入 R2 或 S3 时先审核素材和授权，私有桶只向 CDN 开放已批准的键。上传、CDN 绑定与缓存清除需另行配置。账号库、源码、投稿文件、配置和备份均不得进入公开桶。

## 备份与回滚

本版采用单实例与 SQLite。表单、投稿、封面和审核信息写入 accounts.sqlite，收藏和灵感板写入 studio.sqlite。生产数据位于 /state 持久卷。按流量配置磁盘告警和写入限制。高并发、多副本部署前改造数据库、限流与文件存储。

- 备份前暂停写流量。裸机执行 `npm run backup -- /安全目录`。容器可用 `docker compose exec studio node tools/backup.mjs /state/backups`，再用 `docker compose cp studio:/state/backups ./backups` 移至加密的异机备份。脚本会校验每个数据库的完整性。两库按顺序备份，暂停写入可以避免时间差。
- 恢复前保留原卷和对应镜像。停止写入并停止服务，将同一批的两份文件恢复到空的数据目录或新卷，保证 node 用户可写。不要带入旧 WAL 或 SHM 文件。检查登录、投稿和收藏，必要时清理已失效会话，再切换流量。
- 每次升级保留上个版本和升级前快照，先在隔离环境演练。回滚时恢复匹配版本及快照。避免使用会删除数据卷的操作。备份与 .env 单独管理，定期演练密钥轮换和灾难恢复。
