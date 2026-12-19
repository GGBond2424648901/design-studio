const names=['弹簧位移','贝塞尔缓动','按钮反馈','开关切换','卡片展开','页面转场','数字滚动','AI 生成','趋势绘制','侧栏滑入','流光背景','悬停抬升']
const styles=['精密克制','自然流体','高级极简','活力趣味','沉浸叙事']
const fields={
 travel:['距离',10,100,1,'%'],lift:['抬升',2,24,1,'px'],
 k:['刚度',60,500,5], c:['阻尼',6,50,1], m:['质量',.5,3,.05],
 d:['位移',20,500,5,'px'], ms:['时长',80,2400,10,'ms'],
 x1:['X₁',0,1,.01],y1:['Y₁',-.5,1.5,.01],x2:['X₂',0,1,.01],y2:['Y₂',-.5,1.5,.01],
 press:['按压',1,25,1,'%'],slide:['位移',10,100,1,'px'],zoom:['缩放',50,98,1,'%'],
 end:['终值',10,99999,1],rise:['上移',0,48,1,'px']
}
function defaults(i,s){
 const [k,c,m,x1,y1,x2,y2,rate]=[
 [390,39,1,.22,.75,.25,1,.75],[260,14,1,.22,.8,.28,1,1],[180,28,1,.33,0,.2,1,1.15],
 [350,12,.85,.32,1.4,.48,1,1.1],[120,23,1.4,.65,0,.25,1,1.65]][s]
 return i===0?{k,c,m,d:400}:{ms:10*Math.round([0,80,22,20,32,36,90,60,95,28,145,18][i]*rate),...([{}, {d:400},{press:8},{slide:58},{zoom:75},{slide:64},{end:12860},{rise:22},{},{slide:48},{travel:65},{lift:9}][i]),x1,y1,x2,y2}
}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),round=v=>+v.toFixed(4)
function make(i,p,reduced){
 const {k,c,m,x1,y1,x2,y2}=p
 let duration=p.ms,curve
 if(!i){
  const w=Math.sqrt(k/m),a=c/(2*m),b=Math.sqrt(Math.abs(w*w-a*a))
  function spring(t){
   if(b<1e-6)return 1-(1+a*t)*Math.exp(-a*t)
   if(a<w)return 1-Math.exp(-a*t)*(Math.cos(b*t)+a/b*Math.sin(b*t))
   return 1-((a+b)*Math.exp((b-a)*t)+(b-a)*Math.exp((-a-b)*t))/(2*b)
  }
  duration=0
  for(let tick=0;tick<1200;tick++)if(Math.abs(1-spring(tick/100))>.001)duration=(tick+2)*10
  curve=t=>spring(t*duration/1000)
 }else{
  const cubic=(a,b,t)=>3*t*(1-t)*((1-t)*a+t*b)+t**3
  curve=t=>{
   let l=0,h=1
   for(let n=0;n<20;n++){const v=(l+h)/2;if(cubic(x1,x2,v)<t)l=v;else h=v}
   return cubic(y1,y2,(l+h)/2)
  }
 }
 const sample=t=>t<=0?0:t>=1?1:curve(t)
 function frame(t){
  const q=reduced?1:sample(t),opacity=round(clamp(q))
  switch(i){
   case 0:case 1:return {transform:'translateX('+round(p.d*q)+'px)'}
   case 2:return {transform:'scale('+round(1-p.press/100*(1-Math.abs(2*q-1)))+')'}
   case 3:return {transform:'translateX('+round(p.slide*q)+'px)'}
   case 4:return {opacity,transform:'scale('+round((p.zoom+(100-p.zoom)*q)/100)+')'}
   case 5:return {opacity,transform:'translateX('+round((1-q)*p.slide)+'px)'}
   case 6:return {'--mp-number':Math.round(q*p.end)}
   case 8:return {clipPath:'inset(0 '+round(100-100*opacity)+'% 0 0)'}
   case 9:return {opacity,transform:'translateX('+round((q-1)*p.slide)+'px)'}
   case 10:return {backgroundPosition:round(p.travel*q)+'% 50%'}
   case 11:return {transform:'translateY('+round(-p.lift*q)+'px)'}
   case 7:return {opacity,transform:'translateY('+round((1-q)*p.rise)+'px)'}
  }
 }
 return {duration,sample,frame}
}
function exportCode(i,p,model,css,reduced){
 const {frame,duration}=model,steps=reduced?1:Math.max(30,Math.ceil(duration/16))
 const frames=Array.from({length:steps+1},(_,n)=>frame(n/steps))
 const rules=f=>Object.entries(f).map(([k,v])=>k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+': '+v+';').join(' ')
 const meta=(i===10?'为 .target 设置渐变背景和 background-size: 220% 100% · ':'')+names[i]+' · '+JSON.stringify(p)
 const number=i===6
 if(css)return [
  '/* '+meta+' */',
  number?'/* 使用空的 .target 元素 */\n@property --mp-number { syntax: "<integer>"; inherits: true; initial-value: 0; }\n.target::after { counter-reset: mp var(--mp-number); content: counter(mp); }':'',
  '.target { '+(i===10?'background-size:220% 100%; ':'')+rules(frame(1))+' }',
  reduced?'':'@media (prefers-reduced-motion: no-preference) {\n  .target { animation: mp'+i+' '+duration+'ms linear both; }\n}',
  reduced?'':'@keyframes mp'+i+' {\n'+frames.map((f,n)=>'  '+round(n/steps*100)+'% { '+rules(f)+' }').join('\n')+'\n}'
 ].filter(Boolean).join('\n')
 const data=number?frames.map(f=>f['--mp-number']):frames
 return ['// '+meta,'(() => {','  const el = document.querySelector(".target");','  if (!el) return;',
 '  const ms = '+(reduced?0:duration)+';',
 '  const media = matchMedia("(prefers-reduced-motion: reduce)");',
 '  const frames = [',data.map(f=>'    '+JSON.stringify(f)).join(',\n'),'  ];',
 number?`  const start = performance.now();
  function tick(now) {
    const t = media.matches || !ms ? 1 : Math.min(1, Math.max(0,(now-start)/ms));
    el.textContent = frames[Math.round(t*(frames.length-1))];
    if (t < 1) requestAnimationFrame(tick);
  }
  tick(start);`:`  Object.assign(el.style, frames.at(-1));
  if (ms && !media.matches) {
    const anim = el.animate(frames, { duration: ms });
    const finish = () => anim.finish();
    media.addEventListener("change", finish);
    anim.finished.catch(()=>{}).finally(() => media.removeEventListener("change", finish));
  }`,
 '})();'].join('\n')
}
