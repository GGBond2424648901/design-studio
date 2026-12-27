// Cards share one clock. Only visible canvases have a backing store.
const groups=['全部案例',...collections,'我的收藏']
const marks=['LayoutGrid','Sparkles','MousePointerClick','Copy','Waves','ChartNoAxesColumn','Grid2X2','Box','CodeXml','Bookmark']
let category=0,results=[],paused=media.matches,detailState=null,frameID=0,prevFrame=0,galleryTime=0
const visible=new Set(),pins=new Set(),cardInfo=new WeakMap()
try{for(const key of JSON.parse(localStorage.getItem('mp-gallery-v2')||'[]'))pins.add(key)}catch{}
const browsing=()=>document.body.classList.contains('browsing')
const speedOptions=$('rate').innerHTML
const associated=motionCases(catalog)
function drawExample(canvas,e,time){
 const width=Math.max(1,Math.min(1440,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))))
 if(canvas.width!==width){canvas.width=width;canvas.height=Math.round(width*.55)}
 paintCase(canvas,e.g,e.j,time)
}
function renderSmall(canvas){
 const e=cardInfo.get(canvas)
 const time=(galleryTime/e.period+.24+(e.id%9)*.067)%1
 drawExample(canvas,e,time)
}
function renderDetail(){
 const f=detailState
 if(!f)return
 drawExample($('movie'),f.e,f.t)
 $('position').value=f.t*1000;fill($('position'))
 $('elapsed').textContent=(f.t*f.e.period).toFixed(2)+' / '+f.e.period.toFixed(1)+' s'
}
function clock(now){
 frameID=0
 if(!browsing()||document.hidden)return
 if(detailState?detailState.paused:paused||!visible.size){prevFrame=0;return}
 if(prevFrame&&now-prevFrame<1000/(detailState?60:30)-1){frameID=requestAnimationFrame(clock);return}
 const dt=prevFrame?Math.min(100,now-prevFrame)/1000:0
 prevFrame=now
 if(detailState){
  const f=detailState
  f.t=(f.t+dt*Number($('movieRate').value)/f.e.period)%1
  renderDetail()
 }else{
  galleryTime+=dt*Number($('rate').value)
  visible.forEach(renderSmall)
 }
 frameID=requestAnimationFrame(clock)
}
function refresh(){
 if(frameID)cancelAnimationFrame(frameID)
 prevFrame=0;frameID=requestAnimationFrame(clock)
}
const observer=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!target.isConnected)continue
  if(isIntersecting&&browsing()){visible.add(target);renderSmall(target)}
  else{visible.delete(target);target.width=target.height=1}
 }
 refresh()
})
document.addEventListener('visibilitychange',refresh)
window.addEventListener('resize',()=>{if(browsing()){visible.forEach(renderSmall);renderDetail()}})
function transport(){
 $('pauseAll').innerHTML=paused?icons.Play+'播放全部':icons.Pause+'暂停全部'
 if(detailState){
  $('moviePlay').innerHTML=detailState.paused?icons.Play:icons.Pause
  $('moviePlay').setAttribute('aria-label',detailState.paused?'播放':'暂停')
 }
 refresh()
}
$('pauseAll').onclick=()=>{paused=!paused;transport()}
media.addEventListener('change',()=>{paused=media.matches;if(detailState)detailState.paused=paused;transport()})
$('find').insertAdjacentHTML('afterbegin',icons.Search)
catalog.forEach((r,n)=>$('origin').add(new Option(r.name,String(n))))
groups.forEach((name,n)=>{
 const button=document.createElement('button')
 button.innerHTML=icons[marks[n]]+name+'<small></small>'
 button.onclick=()=>{category=n;listCases()}
 $('categories').append(button)
})
function updatePins(){
 $('categories').lastChild.querySelector('small').textContent=pins.size
 document.querySelectorAll('[data-pin]').forEach(button=>{
  const saved=pins.has(+button.dataset.pin)
  button.setAttribute('aria-pressed',saved)
  button.setAttribute('aria-label',saved?'取消收藏':'收藏案例')
  button.title=button.getAttribute('aria-label')
 })
}
function bookmark(id){
 const b=document.createElement('button')
 b.className='pin';b.dataset.pin=id;b.innerHTML=icons.Bookmark
 b.onclick=()=>{
  if(pins.has(id))pins.delete(id);else pins.add(id)
  try{localStorage.setItem('mp-gallery-v2',JSON.stringify([...pins]))}catch{notify('当前浏览器仅支持本次会话收藏')}
  if(category===9&&!detailState)listCases(false)
  updatePins()
 }
 return b
}
function listCases(resetScroll=true){
 observer.disconnect();visible.clear()
 const filter=$('kind').selectedIndex,origin=$('origin').value
 const available=rankCases(associated,$('query').value).filter(e=>
  (origin===''||+origin===e.ref)&&(!filter||(filter===1?catalog[e.ref].local:e.kind===$('kind').value)))
 document.querySelectorAll('#categories button').forEach((b,n)=>{
  b.classList.toggle('active',category===n);b.setAttribute('aria-current',category===n?'true':'false')
  b.lastChild.textContent=n?available.filter(e=>e.g===n-1).length:available.length
 })
 results=available.filter(e=>category===9?pins.has(e.id):!category||category===e.g+1)
 const root=$('cards');root.replaceChildren()
 for(const e of results){
  const card=document.createElement('article'),b=document.createElement('button')
  card.className='caseCard'
  b.className='ref';b.setAttribute('aria-label',e.title+'，放大预览')
  b.innerHTML='<canvas width="1" height="1" aria-hidden="true"></canvas><b>'+e.title+'</b><span>'+e.group+' <em>·</em> '+catalog[e.ref].name+'</span>'
  b.onclick=()=>detail(e)
  card.append(b,bookmark(e.id));root.append(card)
  cardInfo.set(b.firstChild,e);observer.observe(b.firstChild)
 }
 $('total').textContent=results.length+' 个案例 · '+new Set(results.map(e=>e.ref)).size+' 个来源'
 if(!results.length){
  const clear=document.createElement('button')
  clear.textContent=category===9&&!pins.size?'还没有收藏，浏览全部案例':'没有匹配项，清空筛选'
  clear.onclick=()=>{category=0;$('query').value='';$('origin').selectedIndex=$('kind').selectedIndex=0;listCases()}
  root.append(clear)
 }
 updatePins()
 if(resetScroll){$('browse').scrollTop=0;if(innerWidth<=970)window.scrollTo(0,0)}
 refresh()
}
function cycle(step){
 const n=results.findIndex(r=>r.id===detailState.e.id)
 detail(results[(n+step+results.length)%results.length],true)
}
function labCredits(e) {
 const ref=e.deep||e.site
 const anchor=(url,label)=>{const a=document.createElement('a');a.href=url;a.textContent=label+' ↗';a.title=url;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='color:inherit;text-decoration:underline;text-underline-offset:3px';return a.outerHTML}
 const site=new URL(e.site)
 const home=site.hostname==='github.com'?site.href:site.origin+'/'
 return '<div class="lab-credit" style="display:flex;align-items:center;gap:6px 15px;flex-wrap:wrap;font:13px/1.6 system-ui;margin:8px 0">'+
  '<b>Design Studio · 原创演示代码 MIT</b><b>参考 · '+e.source+'</b>'+anchor(ref,'参考链接')+anchor(home,'源站网址 · '+(site.hostname==='github.com'?'项目仓库':site.hostname))+'</div>'
}
function detail(e,keep=false){
 const r=e,old=keep?detailState:null
 const speed=old?$('movieRate').value:$('rate').value
 detailState={e,paused:old?old.paused:paused,t:paused ? .46 : 0}
 const box=openBox(e.title)
 const file=r.deep?'<p><a href="'+r.deep+'" target="_blank" rel="noreferrer">GitHub 固定版本 ↗</a> · '+r.commit.slice(0,12)+'</p>':''
 box.innerHTML='<section class="detail">'+labCredits(e)+'<canvas id="movie" width="800" height="440" aria-label="'+e.title+'"></canvas>'+
 '<div class="controls"><button id="previous" title="上一个">'+icons.ChevronLeft+'</button><button id="moviePlay"></button><button id="next" title="下一个">'+icons.ChevronRight+'</button>'+
 '<input id="position" type="range" min="0" max="1000" aria-label="逐帧查看"><output id="elapsed"></output><select id="movieRate" aria-label="单例播放速度">'+speedOptions+'</select></div>'+
 '<div class="caption"><b>'+e.group+' · '+r.source+'</b><span>原创演示</span></div><p>'+e.note+'</p>'+
 '<div class="actions"><button class="primary" id="tune">试调「'+names[e.preset]+'」</button><button id="offline">'+icons.Download+'保存 HTML</button></div>'+
 '<details><summary>关联参考与源码</summary><p>本例用 Canvas 独立绘制，下面的来源用于研究相近行为。试调会打开关联预设。</p><p>'+r.kind+' · '+r.license+' · <a href="'+r.site+'" target="_blank" rel="noopener">原始来源 ↗</a></p>'+file+'<p>'+r.how+' '+r.guard+'</p></details></section>'
 box.querySelector('.actions').append(bookmark(e.id));updatePins()

 $('movieRate').value=speed
 $('moviePlay').onclick=()=>{detailState.paused=!detailState.paused;transport()}
 $('movie').onclick=()=>$('moviePlay').click()
 $('position').oninput=()=>{detailState.paused=true;detailState.t=$('position').value/1000;renderDetail();transport()}
 $('previous').onclick=()=>cycle(-1);$('next').onclick=()=>cycle(1)
 $('offline').onclick=async()=>{if(await hasStudioAccess())downloadCase(e)}
 $('tune').onclick=()=>{dialog.close();if(parent!==window)parent.postMessage({type:'studio-mode',mode:'studio'},location.origin);else location.hash='studio';mode(false);choose(e.preset,1);$('list').children[e.preset].scrollIntoView({block:'nearest',inline:'nearest'})}
 dialog.scrollTop=0
 renderDetail();transport()
}
function downloadCase(e){
 // Export only self-authored rendering code. The frame clock does not need a local install.
 const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e.title+'</title><style>body{margin:0;display:grid;place-items:center;background:#101733;color:#d1dbff;min-height:100dvh}canvas{width:min(100vw,160vh);cursor:pointer}</style>'+labCredits(e)+'<small>Motion Playground · 独立演示　参考项目许可 '+e.license+'</small><canvas tabindex="0" role="button" aria-label="播放或暂停" width="1200" height="660"></canvas><script>'+
 paintCase.toString()+'\nconst canvas=document.querySelector("canvas");let t=0.42,last=0,playing=!matchMedia("(prefers-reduced-motion: reduce)").matches;function tick(now){if(last&&playing)t=(t+Math.min(now-last,100)/'+(e.period*1000)+')%1;last=now;paintCase(canvas,'+e.g+','+e.j+',t);if(playing)requestAnimationFrame(tick)};canvas.onclick=()=>{playing=!playing;last=0;if(playing)requestAnimationFrame(tick)};canvas.onkeydown=e=>{if(e.key===" "||e.key==="Enter")canvas.click()};tick(0)<\/script></html>'
 const a=document.createElement('a');a.download=e.title+'.html';a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)
}
dialog.addEventListener('close',()=>{
 if(!detailState)return
 detailState=null
 if(category===9&&browsing())listCases(false)
 refresh()
})
document.addEventListener('keydown',e=>{
 if(!browsing()||e.target.matches('input,select,textarea'))return
 if(e.code==='Space'&&!e.target.closest('button,summary')){e.preventDefault();$(detailState?'moviePlay':'pauseAll').click()}
 if(detailState&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();cycle(e.key==='ArrowLeft'?-1:1)}
})
function mode(browse){
 document.body.classList.toggle('browsing',browse)
 $('studio').classList.toggle('on',!browse);$('library').classList.toggle('on',browse)
 if(browse){stop();listCases(false);transport()}else{if(dialog.open)dialog.close();observer.disconnect();visible.clear();refresh();scene()}
}
$('origin').onchange=$('kind').onchange=$('query').oninput=()=>listCases()
$('studio').onclick=()=>location.hash='studio'
$('library').onclick=()=>location.hash='library'
window.showStudioMode=name=>{if((name==='library')!==browsing()){mode(name==='library');window.scrollTo(0,0)}}
window.onhashchange=()=>mode(location.hash==='#library')
mode(location.hash==='#library')
$('glass').onclick=()=>{if(parent!==window)parent.postMessage({type:'studio-glass'},location.origin);else location.assign('../lab#lab/glass/center')}
