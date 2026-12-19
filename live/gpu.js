'use strict'
const params=new URLSearchParams(window.studioQuery), batch=params.has('batch'),canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl',{preserveDrawingBuffer:true,antialias:false,alpha:false}),$=id=>document.getElementById(id)
let pg,coord,step=0,hold=false,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,last=0,mouse=[.5,.5],active=false
function fit(){canvas.width=batch?354:Math.min(1700,innerWidth*1.3);canvas.height=batch?236:Math.min(1200,innerHeight*1.3);gl.viewport(0,0,canvas.width,canvas.height)}
function tex(n,cold,variant){
const c=document.createElement('canvas'),w=c.width=1024,h=c.height=720,ctx=c.getContext('2d')
let themes=[['#030414','#3235a0','#5f9eff','#b3ebff','#141e70'],['#1b061b','#b12529','#f96631','#fff3c7','#f84670'],['#020c12','#0b5454','#32dda6','#eeffb7','#037676'],['#100420','#480a95','#bd66e4','#fff9ff','#662fff'],['#101014','#424246','#ccc5ad','#ffffff','#35313e'],['#0e001b','#851c84','#f34a7d','#ffe0ca','#8328a4']]
let a=themes[(variant*2+cold)%themes.length];ctx.fillStyle=a[0];ctx.fillRect(0,0,w,h);ctx.translate(w*.5,h*.5);ctx.rotate((cold?.58:-.48)+variant*.15)
for(let k=-3;k<=3;k++){
let g=ctx.createLinearGradient(0,k*210-150,0,k*210+170)
for(let [v,i]of [[0,0],[.26,1],[.45,2],[.5,3],[.53,2],[.8,4],[1,0]])g.addColorStop(v,a[i])
ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-900,k*210)
ctx.bezierCurveTo(-270,-560+k*210,-90,425+k*208,900,k*200-170)
ctx.lineTo(900,1000);ctx.lineTo(-900,1000);ctx.fill()
ctx.save();ctx.globalAlpha=.23;ctx.strokeStyle=a[3];for(let i=0;i<12;i++){ctx.translate(0,i*1.5+1);ctx.stroke()}ctx.restore()
}
const tx=gl.createTexture();gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)
for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return tx}
function compile(kind,txt){let s=gl.createShader(kind);gl.shaderSource(s,txt);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(pg,s);gl.deleteShader(s)}
let texs=[]
window.setup=async function(key,seed=0){
if(!gl)throw Error('WebGL 暂不可用')
const src=await fetch('glsl/'+encodeURIComponent(key)+'.json').then(r=>{if(!r.ok)throw Error('文件未加载');return r.json()})
if(pg)gl.deleteProgram(pg)
pg=gl.createProgram()
const vert='attribute vec2 position;varying vec2 ds_uv;void main(){gl_Position=vec4(position,0.,1.);ds_uv=position*.5+.5;}'
const frag='precision highp float;\nvarying vec2 ds_uv;uniform float progress,ratio,ds_zoom,ds_time; uniform vec2 ds_mouse;uniform sampler2D ds_a,ds_b;vec4 getFromColor(vec2 uv){return texture2D(ds_a,uv);}vec4 getToColor(vec2 uv){return texture2D(ds_b,uv);}\n'+src+'\nvoid main(){vec2 st=(ds_uv-.5)/ds_zoom+.5;gl_FragColor=transition(st);}'
compile(gl.VERTEX_SHADER,vert);compile(gl.FRAGMENT_SHADER,frag)
gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg))
gl.useProgram(pg)
const pos=gl.getAttribLocation(pg,'position');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
for(let t of texs)gl.deleteTexture(t);texs=[tex(0,0,seed%3),tex(1,1,seed%3)]
gl.uniform1i(loc('ds_a'),0);gl.uniform1i(loc('ds_b'),1)
for(const m of src.matchAll(/^\s*uniform\s+(\w+)\s+(\w+)\s*;\s*\/\/\s*=\s*(.*)/gm)){
let [,ty,name,v]=m,nums=(v.replace(/(?:i?vec\d)\(/g,'(').replace('true','1').replace('false','0').match(/-?[\d]*\.?\d+(?:e-?\d+)?/ig)||[]).map(Number),n=Number(ty.at(-1))||1
while(nums.length<n)nums.push(nums[0]||0)
gl['uniform'+n+(/int|bool|ivec|sampler/.test(ty)?'i':'f')+'v'](loc(name),nums.slice(0,n))
}
active=true;draw(.47)}
function loc(k){return gl.getUniformLocation(pg,k)}
function draw(f){
gl.uniform1f(loc('ratio'),canvas.width/canvas.height);gl.uniform1f(loc('progress'),f);gl.uniform1f(loc('ds_time'),step);gl.uniform1f(loc('ds_zoom'),Number($('zoom').value)/100);gl.uniform2fv(loc('ds_mouse'),mouse)
gl.drawArrays(gl.TRIANGLES,0,3)}
window.sample=(n,i)=>{step=i/n*5;draw(.012+.976*(i/n));return canvas.toDataURL('image/jpeg',.91).split(',')[1]}
function tick(t){if(!last)last=t;if(playing&&!hold&&active&&!document.hidden){step+=Math.min(60,t-last)*.00001*Number($('speed').value);draw(.5-.495*Math.cos(step*1.26))}
last=t;requestAnimationFrame(tick)}
function state(){ $('play').textContent=window.studioEnglish?(playing?'Pause':'Play'):(playing?'暂停':'播放')}
async function main(){
fit();const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
if(batch)return
await setup(params.get('key'),Number(params.get('seed'))||0);state()
onresize=()=>{fit();draw(.5)}
$('play').onclick=()=>{playing=!playing;state()}
$('save').onclick=()=>{const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;const x=c.getContext('2d');x.filter=canvas.style.filter||'none';x.drawImage(canvas,0,0);const a=document.createElement('a');a.href=c.toDataURL();a.download=params.get('key')+'.png';a.click()}
function filter(){canvas.style.filter='hue-rotate('+$('hue').value+'deg) brightness('+$('light').value+'%)';if(!playing)draw(.5-.495*Math.cos(step*1.26))}
$('hue').oninput=$('light').oninput=$('zoom').oninput=filter
$('reset').onclick=()=>{for(let i of document.querySelectorAll('input'))i.value=i.defaultValue;step=1.25;filter()}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);hold=true;canvas.onpointermove(e)}
canvas.onpointermove=e=>{mouse=[e.clientX/innerWidth,1-e.clientY/innerHeight];if(hold){step=Math.acos(1-2*Math.min(1,Math.max(0,mouse[0])))/1.26;draw(mouse[0])}}
canvas.onlostpointercapture=()=>hold=false
tick(0)}
main().catch(e=>{$('notice').textContent='实时渲染不可用，正在播放本地实录';if(!batch){let v=document.createElement('video');v.src='../reels/ds4-gl-'+params.get('key')+'.mp4';v.muted=true;v.autoplay=true;v.playsInline=true;v.loop=true;v.style='width:100vw;height:100dvh;object-fit:cover';canvas.replaceWith(v);document.querySelector('footer').hidden=true}})

