import React from "react";
let en = (localStorage.getItem("studio-lang") || (navigator.language.startsWith("zh")?"zh":"en")) === "en";
const listen=fn=>{window.addEventListener("studio-lang",fn);return()=>window.removeEventListener("studio-lang",fn)};
export const useEnglish=()=>React.useSyncExternalStore(listen,()=>en);
function changeLang(next){en=next;document.documentElement.lang=en?"en":"zh-CN";try{localStorage.setItem("studio-lang",en?"en":"zh")}catch{}window.dispatchEvent(new Event("studio-lang"));document.querySelectorAll("iframe.lab").forEach(f=>f.contentWindow.postMessage({type:"studio-lang",en},location.origin))}
window.addEventListener("storage",e=>{if(e.key==="studio-lang"&&e.newValue)changeLang(e.newValue==="en")});
if (en) document.documentElement.lang = "en";
const dict = Object.fromEntries(
  `设计工坊|Workshop
暂停轮播|Pause slideshow
继续轮播|Resume slideshow
上一件|Previous work
下一件|Next work
收藏推荐|Save featured work
跳到作品|Skip to gallery
发现|Discover
作品库|Library
设计馆|Showcase
原作馆|Originals
动效实验室|Motion Lab
灵感板|Boards
社区|Community
投稿|Submit
登录|Sign in
我的账户|My account
退出登录|Sign out
导出个人数据|Export my data
用户中心|Account
发布管理|Publishing
我的收藏|Saved
搜索作品|Search
登录 Design Studio|Sign in to Design Studio
沉浸体验|Explore
浏览作品库|Visit library
精选作品|Featured work
热门排行|Trending
设计社区|Community
查看全部|View all
官网设计|Websites
系统设计|Dashboards
创意交互|Interactive
动态设计|Motion
数据可视化|Data viz
组件设计|Components
品牌与内容|Branding
电商零售|Commerce
AI 产品|AI products
全部|All
全部作品|All works
全部许可|All licenses
其他明确许可|Other licenses
附加条件 / 限制|Restrictions
许可待核实|Unverified
许可未核实|Unverified license
筛选|Filter
筛选许可|Filter licenses
预览方式|Preview type
搜索结果|Results
加载更多|Load more
设计师|Designers
已关注|Following
关注|Follow
我赞过的|My likes
最新投稿|Recent submissions
近 7 天|Last 7 days
全部时间|All time
编辑精选|Editor's picks
提交作品|Submit work
我的投稿|My submissions
我的主页|My profile
编辑主页|Edit profile
保存主页|Save profile
设计师主页|Designer
账户设置|Settings
账户安全|Security
隐私与版权|Privacy & rights
版权反馈|Report an issue
审核中心|Moderation
投稿审核|Submissions
作品管理|Manage works
操作记录|History
待审核|Pending
需修改|Changes needed
已通过|Approved
已撤回|Withdrawn
原作者|Creator
源站网址|Website
参考链接|Reference
许可依据|License evidence
署名依据|Credit evidence
查看源码|View code
作品资料|Details
代码|Code
下载 ZIP|Download ZIP
下载 MD|Download MD
下载文件|Download
复制给 AI|Copy for AI
复制文件|Copy file
复制源码|Copy code
复制出处|Copy credits
分享|Share
已复制链接|Link copied
已复制|Copied
查看作品|View work
访问原作|Visit original
体验|Open
作品预览|Preview
分享主页|Share profile
保存|Save
取消|Cancel
源码档案|Repositories
源码工作台|Source explorer
原作预览|Original
用户登录|Sign in
登录 / 注册|Sign in / Register
密码|Password
用户名|Username
注册账号|Register
注册并登录|Create account
忘记密码？|Forgot password?
还没有账号？|New here?
已有账号？|Have an account?
或使用站内账号|Or use a local account
返回登录|Back to sign in
至少 12 个字符|At least 12 characters
新密码|New password
创建站内账号|Create account
找回站内账号|Recover account
一次性恢复码|Recovery code
重设密码并登录|Reset and sign in
生成恢复码|Generate recovery code
注销账号|Delete account
未启用|Unavailable
免费浏览设计作品，登录后可同步收藏、管理灵感板并获取授权范围内的代码。|Explore freely. Sign in to sync collections, manage boards and access permitted files.
登录后查看与获取文件|Sign in to access files
原作者 / 团队|Creator or team
开源许可 / 使用条件|License or terms
作品信息|Work details
作品标题|Title
作品类别|Category
标签|Tags
设计说明|Design notes
署名与许可|Attribution & license
提交审核|Submit for review
公开作品|Published work
创建公开主页|Create public profile
显示名称|Display name
主页地址|Profile URL
个人网站|Website
个人介绍|Bio
创建我的主页|Create my profile
还没有公开的设计师主页|No public profiles yet
还没有点赞记录|No likes yet
这里还没有作品|No work here yet
提交作品前，请先创建公开主页|Create a public profile to submit work
在这里，分享你的设计。|Share your work.
上传静态或动态封面，附上设计思路与原始出处。通过审核后，你的作品将出现在社区和作品库。|Add a still or animated cover, design notes and credits. Reviewed work appears in the community and library.
成为首位投稿人|Be the first to submit
登录后继续|Sign in to continue
设计师工具|Designer tools
全领域设计师|Design Studio Skill
安装与使用|Setup
下载 Skill · ZIP|Download Skill · ZIP
复制接口|Copy API link
AI 检索 API|Search API
关于与版权|About & copyright
作品编号|Work ID
联系邮箱|Contact email
提交反馈|Send report
点赞|Like
取消点赞|Unlike
待核实|Unverified
整站与系统|Projects
精选来源|Sources
动态实录|Motion
来源清单|Directory
按来源浏览|By source
加入灵感板|Add to board
创建灵感板|Create board
收藏作品|Save
取消收藏|Unsave
关闭预览|Close
探索参数化几何与流动金属的实时交互。|Explore sculptural geometry and liquid metal in real time.
从山水之间，走进光影塑造的建筑空间。|Discover architecture shaped by light, water and shadow.
以高饱和的橙色，衬托声学器件的精密质感。|Precision audio against a vivid orange backdrop.
体验从灵感建议到逐字生成的对话过程。|An AI conversation, from a suggested prompt to a streamed response.
改变纹理尺度，感受光线在流动中的变化。|Change texture scale and see how the light moves.
从真实作品查找灵感，核对署名、开源许可与实现细节。支持作品检索、设计简报和本地 MCP。|Explore real projects, verify credits and licenses, and inspect implementation details with briefs, search and local MCP.
只公开你在这里填写的资料。登录信息、收藏和灵感板保持私密。|Only your profile is public. Your sign-in details, saved works and boards remain private.
使用英文、数字、短横线或下划线。创建后不可修改。|Use letters, numbers, hyphens or underscores. This cannot be changed later.
生成一次性恢复码并离线保管。生成新码后旧码失效。忘记密码时，在登录窗口使用恢复码重设密码。|Store the recovery code offline. A new code invalidates the previous one. Use it to reset your password.
注销会删除账号、主页、收藏、灵感板和投稿，无法恢复。|Deletion permanently removes your account, profile, bookmarks, boards and submissions.
附带源码（可选）|Include code (optional)
上传静态或动态封面|Upload cover or animation
文件名|File name
源代码|Source code
共享参考库|Reference library
原作和推荐作品都可以提交。请标明实际的原作者，审核通过后才会公开。|Submit original or recommended work. Credit the original author. Work becomes public only after review.
提交后会在这里显示审核状态。|Track review status here after submission.
我有权公开所提交的预览和说明，并同意|I have permission to publish this preview and description. I accept the 
《投稿条款》|submission terms
我确认有权授权站内分发该文件|I can authorize distribution of this file.
设计师 Skill|Designer Skill
搜索作品、作者或品牌|Find work, author or brand
搜索作品、作者、仓库或技术…|Search works, authors, repositories or tech…
设计风格|Styles
导航交互|Navigation
滚动官网|Scroll
动态背景|Backgrounds
着色器转场|Transitions
商业转化|CTA
精选|Featured
移动版|Mobile
体验官网|Visit site
查看资料|Details
原站图片|Image
原站视频|Video
查看源码与下载|Source & files
暂无反馈|No reports
暂无操作|No activity
全部状态|All statuses
用户|User
设计师主页尚未公开|This profile is not public yet
设置名称与简介，分享你的设计作品|Set up a profile to share your work
全部许可|All licenses
动态预览|Live previews
暂停动态预览|Pause previews
播放动态预览|Play previews
精选作品|Featured work
组件设计|Components
电商零售|E-commerce
品牌与内容|Brand and media
其他明确许可|Other licenses
附加条件 / 限制|Restricted
许可待核实|Unverified
搜索结果|Search results
整站与系统|Sites and systems
开源许可|License
重新加载|Retry
点赞|Like
取消点赞|Unlike
条匹配 · 公开接口仅返回索引，文件需登录。|matches · The public API returns metadata. Sign in for files.
· 收藏和灵感板已关联此账号|· Your boards and saves are synced
作品对比|Compare work
交换位置|Swap sides
开源设计分享站|Open-source design gallery
使用与投稿条款|Terms of use and submissions
浏览、复制出处和分享链接无需账号。请保留作品作者、版本和许可声明。公开展示、登录或下载均不代表自动获得商用、修改或再分发权。第三方代码、视频、截图、字体和商标按各自条款使用。|Browsing, credit links and sharing are public. Keep the author, version and license notice. Viewing or downloading a work alone grants no additional permission to use, modify or redistribute it. Third-party code, recordings, screenshots, fonts and marks have their own terms.
投稿与撤回|Submissions and withdrawal
投稿请确认有权授权本站存储、转码和公开展示封面与说明。附带代码须单独确认分发授权。审核员可以查看待审核原件，代码默认不对访客分发。投稿人可在「我的投稿」撤回，已下载的副本无法收回。禁止上传敏感资料、恶意代码或冒用他人身份。|Confirm you can authorize storage, transcoding and display of your cover and description. Code needs a separate distribution grant. Reviewers can inspect pending submissions. You may withdraw a submission at any time, but copies already downloaded cannot be recalled. Keep sensitive data and malicious code out, and never impersonate others.
账号与隐私|Privacy and accounts
游客的收藏和偏好存储在浏览器。登录后，服务器保存账户标识、名称、密码派生值或第三方平台标识、会话、收藏和灵感板。公开主页由你主动创建，点赞和关注仅展示总数。第三方登录会跳转至对应平台。外部链接和联网预览可能向原站发起请求。|Guest saves and preferences stay in this browser. The server stores account IDs, names, password hashes or provider IDs, sessions, saves and boards. You choose whether to publish a profile. Only engagement counts are shown publicly. Social sign-in and external previews may contact the corresponding services.
你可以从账户菜单导出个人数据，或在账户设置注销。注销删除账号及其关联投稿、收藏和互动，管理决策和必要的审核记录可能保留。投诉联系方式仅供管理员处理争议。|Export data from the account menu or delete your account in Settings. Deletion removes the account, submissions, saves and interactions. Moderation decisions and necessary records may be retained. Complaint contact details are for reviewers.
版权与纠错|Copyright and corrections
作品详情提供参考链接、源站和许可依据。若需更正或下架，请注明作品编号、原始链接及权属证明。|Work pages link to references, original sites and available license evidence. For a correction or takedown, provide a work ID, the original link and evidence of ownership.
解压后，将 design-studio 文件夹放入 Codex 的 skills 目录。开启新会话，输入 $design-studio 并描述项目。离线检索需要本机资料目录，远程检索可使用下方的公开 API。MCP 只在可信本机运行。|Unzip design-studio into the Codex skills directory. Start a new chat and describe your project with $design-studio. Offline search needs a local index. For online search, use the public API below. Run MCP only on a trusted machine.`
    .split("\n")
    .map((x) => x.split("|")),
);
export const tx = (s) =>
  en && typeof s === "string" && Object.hasOwn(dict, s) ? dict[s] : s;
export function Language() {
  useEnglish();
  return (
    <button
      type="button"
      className="language6"
      onClick={()=>changeLang(!en)}
      aria-label={en ? "切换到中文" : "Switch to English"}
    >
      {en ? "中文" : "EN"}
    </button>
  );
}
