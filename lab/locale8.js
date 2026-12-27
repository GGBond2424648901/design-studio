// Keep embedded tools in sync without discarding the current animation or inputs.
;(()=>{
const pairs={
"液态玻璃":"Liquid Glass",
"设计师 Skill":"Designer skills","全领域设计师":"Design Studio","UI 动效设计师":"UI Motion Designer","下载 ZIP":"Download ZIP","查看源码":"View source","从产品简报、设计规范到界面实现，查阅来源并逐页复核。":"Plan a brief, build the interface and review each page with cited references.","调试过渡与弹簧曲线，检查动态反馈。内含独立动效实验室。":"Tune transitions and springs with the standalone Motion Playground.",
"调试台":"Playground","参考库":"Library","保存预设":"Save preset","复制代码":"Copy code","动效预设":"Presets","我的收藏":"Saved","放大预览":"Expand","播放":"Play","暂停":"Pause","循环":"Loop","播放进度":"Progress","播放速度":"Speed","复制":"Copy","动效参数":"Parameters","重置":"Reset","风格":"Style","运动曲线":"Motion curve","减少动态效果":"Reduce motion","开启后直接显示最终状态，导出静态代码。":"Show the end state and export static code.","分类":"Categories","动态参考库":"Motion library","搜索名称、场景或技术":"Search examples","搜索案例、场景或技术":"Search by name, use or technology","全部来源":"All sources","全部类型":"All types","本地条目":"Local entries","项目源码":"Project source","站点参考":"Websites","插件源码":"Plugins","公开配方":"Public recipes","技能文档":"Skill guides","全部暂停":"Pause all","全部播放":"Play all","暂停全部":"Pause all","继续播放":"Resume","关闭":"Close","弹簧位移":"Spring","贝塞尔缓动":"Bézier easing","按钮反馈":"Button response","开关切换":"Toggle","卡片展开":"Card expansion","页面转场":"Page transition","数字滚动":"Counter","AI 生成":"AI generation","趋势绘制":"Line drawing","侧栏滑入":"Sidebar","流光背景":"Light flow","悬停抬升":"Hover lift","精密克制":"Precise","自然流体":"Fluid","高级极简":"Minimal","活力趣味":"Playful","沉浸叙事":"Immersive","距离":"Distance","抬升":"Lift","刚度":"Stiffness","阻尼":"Damping","质量":"Mass","位移":"Travel","时长":"Duration","按压":"Press","缩放":"Scale","终值":"End","上移":"Rise","保存":"Save","全部":"All",
"设计知识":"Design guides","细节实验室":"Experiments","设计评审":"Design review","规范生成器":"Spec builder","评审要点　↗":"Review criteria ↗","原作者":"Author","参考链接":"Reference","源站网址":"Website","许可依据":"License","上游源码":"Upstream","体验原作 ↗":"Original ↗","保存到项目":"Save to project","已保存":"Saved","过渡":"Duration","重播":"Replay","评审页面":"Page","填写页面名称":"Enter a page name","仅保存在此浏览器":"Stored on this device","问题与修改建议":"Issues and recommendations","导出评审 MD":"Export review","项目类型":"Project type","建议参考":"References","品牌官网":"Brand site","系统设计":"Product UI","创意交互":"Interaction","待检查":"Pending","符合":"Pass","待改进":"Needs work","不适用":"N/A","目标与层级":"Hierarchy","品牌与排版":"Typography","视觉对齐":"Alignment","完整流程":"Flows","界面辨识度":"Identity","操作与焦点":"Focus","动态反馈":"Feedback","代理状态":"Agent state","项目名称":"Name","目标用户":"Audience","主要操作":"Primary action","强调色":"Accent","圆角":"Radius","清空":"Reset"
}
const lab=!!document.getElementById("presets"),seen=new WeakMap()
let en=document.documentElement.lang==="en"
try{en=(localStorage.getItem("studio-lang")||(navigator.language.startsWith("zh")?"zh":"en"))==="en"}catch{}
function change(n,k,now){
 if(!now)return
 let item=seen.get(n),prev=item?.[k],orig=prev&&prev.translated===now?prev.orig:now
 const key=orig.trim();if(!Object.hasOwn(pairs,key))return
 const translated=en?orig.replace(key,pairs[key]):orig
 if(now===translated)return
 if(!item)seen.set(n,item={})
 item[k]={orig,translated}
 if(k==='text'){n.nodeValue=translated;return}
 if(n.tagName==="OPTION"&&!n.hasAttribute('value'))n.value=n.value
 n.setAttribute(k,translated)
}
function render(){
 if(lab)document.documentElement.lang=en?'en':'zh-CN'
 for(const r of lab?[document.body]:document.querySelectorAll('.workshop,.sevenSkills,.pagesMain>h1')){
 const walker=document.createTreeWalker(r,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
 const n=walker.currentNode,p=n.parentElement
 if(!p||p.closest('pre,code,script,style,textarea,[contenteditable]'))continue
 if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.value
 change(n,'text',n.nodeValue)
 }
 r.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{for(const k of ['placeholder','aria-label','title'])change(el,k,el.getAttribute(k))})
 }
}
let pending=false
const request=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;render()})}}
addEventListener('studio-lang',()=>{en=document.documentElement.lang==='en';request()})
addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data?.type==='studio-lang'){en=!!e.data.en;request()}})
new MutationObserver(ms=>{if(ms.some(m=>lab?m.target.nodeType===1||!m.target.parentElement?.closest('#scene,#time,#graph'):m.target.closest?.('.workshop,.sevenSkills,.pagesMain')||m.addedNodes.length))request()}).observe(document.body,{subtree:true,childList:true,characterData:true})
render()
})()
