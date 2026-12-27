const $=id=>document.getElementById(id)
const media=matchMedia('(prefers-reduced-motion: reduce)')
let i=0,s=1,p,model,t=1,running=false,loop=false,css=false,last,raf,source,timer,dist,peak,trough
const iconNames=['Waves','Spline','MousePointerClick','ToggleLeft','Layers','PanelsTopLeft',null,'Sparkles','ChartSpline','PanelLeft','Palette','MousePointerClick']
const reduce=$('reduce'),dialog=document.querySelector('dialog')
reduce.checked=media.matches
media.onchange=()=>{reduce.checked=media.matches;update(false)}
document.querySelectorAll('[data-icon]').forEach(b=>{b.insertAdjacentHTML('afterbegin',icons[b.dataset.icon]);b.setAttribute('aria-label',b.title||b.textContent)})
$('style').innerHTML=styles.map(n=>'<option>'+n+'</option>').join('')
names.forEach((name,n)=>{
 const b=document.createElement('button')
 b.innerHTML=(icons[iconNames[n]]||'<b>123</b>')+name
 b.onclick=()=>choose(n,s)
 $('list').append(b)
})
function fill(input){input.style.setProperty('--fill',100*(input.value-input.min)/(input.max-input.min)+'%')}
function choose(n,style,params,autoplay=true){
 i=n;s=style;p=params||defaults(i,s)
 $('title').textContent=names[i];$('style').selectedIndex=s
 Array.from($('list').children).forEach((b,j)=>(b.classList.toggle('active',i===j),b.setAttribute('aria-pressed',i===j)))
 $('params').replaceChildren()
 for(const key of Object.keys(p)){
  const [label,min,max,step,unit]=fields[key]
  const row=document.createElement('div');row.className='row'
  row.innerHTML='<label for="r'+key+'">'+label+(unit?'<small> ('+unit+')</small>':'')+'</label><input type="range" id="r'+key+'"><input type="number" aria-label="'+label+'数值">'
  const [range,num]=row.querySelectorAll('input')
  for(const control of [range,num])Object.assign(control,{min,max,step,value:p[key]})
  fill(range)
  range.oninput=()=>{num.value=range.value;p[key]=+range.value;fill(range);update(true)}
  num.onchange=()=>{range.value=num.value||p[key];range.oninput()}
  $('params').append(row)
 }
 update(autoplay)
}
function graph(){
 document.querySelector('.stageLegend').textContent=String(i+1).padStart(2,'0')+' / '+names.length;$('duration').textContent=model.duration+' ms';$('reading').textContent=i===0?'Spring':i===1?'Bézier':styles[s];
 const pts=Array.from({length:201},(_,j)=>model.sample(j/200))
 peak=Math.max(...pts);trough=Math.min(...pts);const hi=Math.ceil(peak*5)/5,lo=Math.floor(Math.min(...pts)*5)/5
 const y=q=>190-(q-lo)/(hi-lo)*174
 let html=''
 for(let n=0;n<=6;n++){
  const x=34+46*n,v=lo+(hi-lo)*n/6
  html+='<path d="M'+x+' 16V190 M34 '+y(v)+'H310" stroke="#dce2ec"/><text x="1" y="'+(y(v)+4)+'">'+v.toFixed(2)+'</text><text text-anchor="middle" x="'+x+'" y="209">'+(n===6?'s':(model.duration*n/6000).toFixed(2))+'</text>'
 }
 $('graph').innerHTML='<g fill="#465169" font-size="12">'+html+'</g><path stroke="#94a0b6" d="M34 16V190H310" fill="none"/><polyline fill="none" stroke="#154fff" stroke-width="2.4" points="'+pts.map((q,j)=>(34+j*276/200)+','+y(q)).join(' ')+'"/><path id="cursor" stroke="#154fff" opacity=".45" d="M0 16V190"/>'
}
function scene(){
 const root=$('scene'),w=root.clientWidth,h=root.clientHeight
 document.querySelector(".dimension").textContent=w+" × "+h;
 if(i<2){
  const size=Math.min(w*.198,h*.44,174)
  dist=Math.min(p.d,(w-size-24)/(peak-trough))
  root.innerHTML='<div class="track" style="left:'+((1-peak-trough)*dist/2)+'px;--size:'+size+'px;width:'+dist+'px">'+
   (reduce.checked?'':Array.from({length:6},(_,j)=>'<div class="ghost" style="left:'+j*16.66+'%;transform:scale('+(j+1)/7+');opacity:'+(j+1)*.05+'"></div>').join(''))+'<div class="ball" id="target"></div></div>'
  root.title='点击重播 · '+(dist<p.d?'预览已按画布缩小，导出保留原位移':'原始位移')
 }else{
  root.title='点击重播'
  root.innerHTML=[
   '','', '<div class="demo" id="target">确认提交</div>',
   '<div class="toggle" style="width:'+(p.slide+62)+'px"><div class="knob" id="target"></div></div>',
   '<div class="panel" id="target">'+icons.Layers+'项目概览<p>查看最近修改的文件与设计记录。</p></div>',
   '<div class="panel" id="target">'+icons.PanelsTopLeft+'工作空间<p>项目 / 设计资源 / 组件库</p></div>',
   '<span class="digits" id="target"></span>',
   '<div class="panel" id="target">'+icons.Sparkles+'AI 助手<p>已完成 3 个步骤，摘要已生成。</p></div>',
   '<div id="target" class="bigPlot">'+art(4).replaceAll('a4-','stage4-')+'</div>',
   '<div id="target" class="panel rail">'+icons.PanelLeft+'工作空间<p>项目概览</p><p>我的文档</p><p>团队资源</p></div>',
   '<div id="target" class="silk"></div>',
   '<div id="target" class="panel">'+icons.ArrowUpRight+'查看项目<p>最近更新 · 设计系统</p></div>'
  ][i]
  if(i===11){
   const host=document.createElement('div'),card=$('target')
   host.className='hoverArea'
   host.tabIndex=0;host.setAttribute('aria-label','悬停或聚焦体验抬升')
   root.append(host);host.append(card)
   function move(enter){
    if(reduce.checked)return
    stop()
    const start=t,goal=enter?1:0,begin=performance.now()
    const advance=now=>{
     const v=clamp((now-begin)/model.duration)
     t=start+(goal-start)*v;draw()
     if(v<1)raf=requestAnimationFrame(advance)
    }
    raf=requestAnimationFrame(advance)
   }
   host.onpointerenter=host.onfocus=()=>move(true)
   host.onpointerleave=host.onblur=()=>move(false)
  }
 }
 draw()
}
function draw(){
 const f=model.frame(t),target=$('target')
 if(i<2)f.transform='translateX('+(reduce.checked?1:model.sample(t))*dist+'px)'
 if(i===6)target.textContent=f['--mp-number']
 else Object.assign(target.style,f)
 $('seek').value=t*1000;fill($('seek'))
 $('time').textContent=(t*model.duration/1000).toFixed(2)+' / '+(model.duration/1000).toFixed(2)+' s'
 $('cursor').setAttribute('transform','translate('+(34+t*276)+' 0)')
}
function renderCode(){
 $('js').classList.toggle('active',!css);$('css').classList.toggle('active',css)
 source=exportCode(i,p,model,css,reduce.checked)
 $('code').innerHTML=source.split('\n').map(line=>'<div>'+line.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/\b(const|if|return|function|animation|transform|opacity|[0-9.]+)\b/g,'<em>$1</em>')+'</div>').join('')
 $('code').scrollTop=0
}
function update(auto){
 stop();model=make(i,p,reduce.checked);t=1
 graph();scene();renderCode()
 $('seek').disabled=reduce.checked
 if(auto&&!reduce.checked){if(i===11){t=0;draw()}else play()}
}
function stop(){
 cancelAnimationFrame(raf);running=false;$('play').innerHTML=icons.Play
 $('play').setAttribute('aria-label',$('play').title='播放')
}
function tick(now){
 t=clamp(t+Math.max(0,now-last)*parseFloat($('speed').value)/model.duration)
 last=now;draw()
 if(t===1){if(!loop)return stop();t=0}
 raf=requestAnimationFrame(tick)
}
function play(){
 if(reduce.checked)return notify('减少动态效果已开启')
 stop();if(t===1)t=0
 last=performance.now();running=true;$('play').innerHTML=icons.Pause
 $('play').setAttribute('aria-label',$('play').title='暂停')
 raf=requestAnimationFrame(tick)
}
$('play').onclick=()=>running?stop():play()
$('canvas').onclick=()=>{t=0;play();if(reduce.checked)t=1}
$('loop').onclick=()=>$('loop').setAttribute('aria-pressed',loop=!loop)
$('seek').oninput=()=>{stop();t=$('seek').value/1000;draw()}
$('style').onchange=()=>choose(i,$('style').selectedIndex)
$('reset').onclick=()=>choose(i,1)
reduce.onchange=()=>update(false)
$('expand').onclick=()=>{
 const full=$('stage').classList.toggle('full')
 $('expand').innerHTML=full?icons.Minimize2:icons.Maximize2
 $('expand').setAttribute('aria-label',$('expand').title=full?'退出放大':'放大预览')
}
document.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(e.key==='Escape'&&$('stage').classList.contains('full'))$('expand').click()
 if(document.body.classList.contains('browsing'))return
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('play').click()}
})
$('css').onclick=()=>{css=true;renderCode()}
$('js').onclick=()=>{css=false;renderCode()}
function notify(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2100)}
async function hasStudioAccess(){
 if(location.protocol==='file:' || document.documentElement.hasAttribute('data-open-demo'))return true;
 try{
 if(window.parent!==window){
 return await new Promise(resolve=>{
 const ready=e=>{if(e.source===parent&&e.origin===location.origin&&e.data?.type==='lab-access'){removeEventListener('message',ready);resolve(e.data.ok)}}
 addEventListener('message',ready)
 parent.postMessage({type:'lab-auth'},location.origin)
 })
 }
 const r=await fetch('/api/auth/session',{cache:'no-store'})
 if((await r.json()).user)return true
 if(confirm('请先登录 Design Studio，登录后返回此页即可继续。现在去登录？'))window.open('/?login=1','_blank','noopener')
 }catch{alert('请在 Design Studio 网站登录后获取代码。')}
 return false
}

for(const b of document.querySelectorAll('.copy'))b.onclick=async()=>{
 if(!await hasStudioAccess())return;
 try{await navigator.clipboard.writeText(source)}catch{
  const a=document.createElement('textarea');a.value=source;document.body.append(a);a.select()
  const ok=document.execCommand('copy');a.remove()
  if(!ok)return notify('请手动选中代码复制')
 }
 notify((css?'CSS':'JavaScript')+' 已复制')
}
let account=null,data=[]
try{data=JSON.parse(localStorage.getItem('mp-v1')||'[]')}catch{}
if(!Array.isArray(data))data=[]
function store(next){
 try{localStorage.setItem('mp-v1',JSON.stringify(next));data=next;return true}
 catch{dialog.close();notify('浏览器未允许本地保存');return false}
}
function openBox(name){
 $('dialogTitle').textContent=name;$('content').replaceChildren()
 if(!dialog.open)dialog.showModal()
 return $('content')
}
$('close').onclick=()=>dialog.close()
$('save').onclick=()=>{
 const box=openBox('保存预设')
 box.innerHTML='<form><input required maxlength="40" aria-label="预设名称"><button class="primary">保存到我的收藏</button></form>'
 if(account)box.querySelector('button').textContent=document.documentElement.lang==='en'?'Save to account':'保存到账号'
 const input=box.querySelector('input');input.value=names[i]+' · '+styles[s];input.select()
 box.firstChild.onsubmit=e=>{
  e.preventDefault()
  const title=input.value.trim()||names[i]
  if(account){
   const ok=account.add({kind:'studio',title,payload:window.studioDraft()})
   if(ok)dialog.close()
   notify(document.documentElement.lang==='en'?(ok?'Saved · sync queued':'Save failed'):(ok?'已保存，等待同步':'保存失败，请检查本机存储'))
   return
  }
  if(store([{name:title,...window.studioDraft(),p:{...p}},...data])){dialog.close();notify('已保存到我的收藏')}
 }
}
$('saved').onclick=()=>{
 const box=openBox('我的收藏')
 const list=account?account.items.filter(x=>x.kind==='studio').map(x=>({...x.payload,id:x.id,name:x.title})):data
 if(!list.length)box.innerHTML='<p>暂无收藏。调整参数后，点击「保存预设」。</p>'
 list.forEach((v,n)=>{
  const item=document.createElement('div');item.className='item'
  item.innerHTML='<button></button><button title="删除收藏">'+icons.Trash2+'</button>'
  item.firstChild.textContent=v.name
  item.firstChild.onclick=()=>{restoreDraft(v);dialog.close()}
  item.lastChild.onclick=()=>{if(account){if(confirm(document.documentElement.lang==='en'?'Delete this preset on all devices?':'从所有同步设备删除此预设？')&&!account.remove(v.id))notify('保存失败');return}if(store(data.filter((_,j)=>j!==n)))$('saved').click()}
  box.append(item)
 })
}
$('scene').tabIndex=0;$('scene').setAttribute('aria-label','按回车重播');$('scene').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target===$('scene')){t=0;play()}});
window.studioDraft=()=>({i,s,p,css,reduced:reduce.checked})
window.connectPresets=(bridge,opening)=>{
 account=bridge
 if(opening?.kind==='studio')restoreDraft(opening.payload)
 if(dialog.open&&!$('content').querySelector('form'))$('saved').click()
}
function restoreDraft(draft=window.takeStudioDraft?.()){
 if(!draft||!Number.isInteger(draft.i)||!names[draft.i]||!Number.isInteger(draft.s)||!styles[draft.s]||!draft.p)return false
 const params=defaults(draft.i,draft.s)
 for(const name of Object.keys(params)){
   const value=draft.p[name],[,min,max]=fields[name]
   if(!Number.isFinite(value)||value<min||value>max)return false
   params[name]=value
 }
 css=draft.css===true
 reduce.checked=media.matches||draft.reduced===true
 choose(draft.i,draft.s,params,false)
 return true
}
const requested=Number(new URLSearchParams(location.search).get('preset'))
if(!restoreDraft())choose(Number.isInteger(requested)&&requested>=0&&requested<12?requested:0,1,null,!media.matches)
new ResizeObserver(scene).observe($('canvas'))





