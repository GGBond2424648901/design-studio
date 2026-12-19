"use client";import{a as O}from"./chunk-7M5HGUKR.js";import{a as pe}from"./chunk-MMHQBFXG.js";import{d as H}from"./chunk-EMBIDUMY.js";var a=H(pe()),i=H(O()),me=7,z=110;function he({items:b,index:x,defaultIndex:W,onIndexChange:S,onSelect:T,itemWidth:w=280,itemHeight:J=280,angle:X=50,reflection:q=!0,caption:K=!0,renderCaption:V,controls:R=!0,ticks:D=!0,sound:j=!1,"aria-label":Q="Cover flow",className:Z}){let p=b.length,g=Math.max(p-1,0),E=(e=>Math.min(Math.max(e,0),g))(x??W??Math.floor(g/2)),[m,ee]=(0,a.useState)(E),[te,re]=(0,a.useState)(1),[y,ie]=(0,a.useState)(1),F=(0,a.useRef)(null),B=(0,a.useRef)([]),c=(0,a.useRef)({pos:E,target:E,vel:0,raf:0,last:0,active:E}),d=(0,a.useRef)({angle:X,scale:y,itemWidth:w,onIndexChange:S,sound:j,count:p});d.current={angle:X,scale:y,itemWidth:w,onIndexChange:S,sound:j,count:p};let N=(0,a.useRef)(!1);(0,a.useEffect)(()=>{let e=window.matchMedia("(prefers-reduced-motion: reduce)");N.current=e.matches;let t=()=>N.current=e.matches;return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]);let _=(0,a.useRef)(null),ae=()=>{let e=_.current;if(!e||e.state!=="running")return;let t=e.currentTime,r=e.createOscillator(),n=e.createGain();r.type="triangle",r.frequency.setValueAtTime(2200,t),r.frequency.exponentialRampToValueAtTime(900,t+.03),n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.05,t+.004),n.gain.exponentialRampToValueAtTime(1e-4,t+.045),r.connect(n).connect(e.destination),r.start(t),r.stop(t+.05)},L=()=>{if(!d.current.sound)return;let e=window.AudioContext??window.webkitAudioContext;!_.current&&e&&(_.current=new e),_.current?.state==="suspended"&&_.current.resume()};(0,a.useEffect)(()=>()=>{_.current?.close()},[]);let f=(0,a.useCallback)(()=>{let{pos:e}=c.current,{angle:t,scale:r,itemWidth:n}=d.current,o=n*.78*r,s=n*.27*r,P=n*.7*r;B.current.forEach((v,de)=>{if(!v)return;let I=de-e,k=Math.abs(I);if(k>me+1){v.style.visibility="hidden";return}let M=Math.min(k,1),G=Math.sign(I),fe=G*(M*o+Math.max(k-1,0)*s);v.style.visibility="";let le=1-M*.08-Math.min(Math.max(k-1,0),4)*.015;v.style.transform=`translate3d(${fe}px, 0, ${-M*P}px) rotateY(${-G*M*t}deg) scale(${le.toFixed(4)})`,v.style.zIndex=String(1e3-Math.round(k*10)),v.style.setProperty("--ui-cf-t",M.toFixed(3)),v.style.setProperty("--ui-cf-d",Math.min(Math.max(I,-1.5),1.5).toFixed(3)),v.dataset.side=I<0?"left":"right"});let l=Math.round(Math.min(Math.max(e,0),d.current.count-1));l!==c.current.active&&(re(l>c.current.active?1:-1),c.current.active=l,ee(l),d.current.onIndexChange?.(l),ae())},[]),C=(0,a.useCallback)(()=>{let e=c.current;if(e.raf)return;e.last=performance.now();let t=r=>{let n=Math.min(r-e.last,32)/1e3;e.last=r;let o=190,s=2*Math.sqrt(o)*.92;if(e.vel+=(o*(e.target-e.pos)-s*e.vel)*n,e.pos+=e.vel*n,Math.abs(e.target-e.pos)<6e-4&&Math.abs(e.vel)<.002){e.pos=e.target,e.vel=0,e.raf=0,f();return}f(),e.raf=requestAnimationFrame(t)};e.raf=requestAnimationFrame(t)},[f]),u=(0,a.useCallback)(e=>{let t=c.current;t.target=Math.min(Math.max(Math.round(e),0),d.current.count-1),N.current?(t.pos=t.target,t.vel=0,f()):C()},[f,C]);(0,a.useEffect)(()=>()=>cancelAnimationFrame(c.current.raf),[]),(0,a.useEffect)(()=>{x!==void 0&&x!==Math.round(c.current.target)&&u(x)},[x,u]),(0,a.useEffect)(()=>{c.current.target>g?u(g):f()},[g,u,f]),(0,a.useLayoutEffect)(()=>{let e=F.current;if(!e)return;let t=()=>ie(Math.min(1,Math.max(.5,e.clientWidth/(w*3.2))));t();let r=new ResizeObserver(t);return r.observe(e),()=>r.disconnect()},[w]),(0,a.useLayoutEffect)(f);let $=(0,a.useRef)(0);(0,a.useEffect)(()=>{let e=F.current;if(!e)return;let t=r=>{let n=r.shiftKey&&!r.deltaX?r.deltaY:r.deltaX;if(Math.abs(n)<=Math.abs(r.deltaY)&&!r.shiftKey)return;r.preventDefault(),L();let o=c.current,s=z*d.current.scale*1.4;o.target=Math.min(Math.max(o.target+n/s,-.35),d.current.count-1+.35),C(),window.clearTimeout($.current),$.current=window.setTimeout(()=>u(o.target+Math.sign(n)*.3),110)};return e.addEventListener("wheel",t,{passive:!1}),()=>{e.removeEventListener("wheel",t),window.clearTimeout($.current)}},[C,u]);let A=(0,a.useRef)(null),ne=e=>{if(e.button!==0)return;L();let t=e.target.closest("[data-cf-index]");A.current={id:e.pointerId,x:e.clientX,from:c.current.pos,moved:!1,hit:t?Number(t.dataset.cfIndex):null,samples:[{x:e.clientX,t:performance.now()}]}},oe=e=>{let t=A.current;if(!t||t.id!==e.pointerId)return;let r=e.clientX-t.x;if(!t.moved){if(Math.abs(r)<6)return;t.moved=!0,e.currentTarget.setPointerCapture(e.pointerId),e.currentTarget.dataset.dragging=""}let n=c.current;cancelAnimationFrame(n.raf),n.raf=0;let o=t.from-r/(z*d.current.scale),s=d.current.count-1;o<0&&(o=o*.3),o>s&&(o=s+(o-s)*.3),n.pos=n.target=o,n.vel=0,t.samples.push({x:e.clientX,t:performance.now()}),t.samples.length>6&&t.samples.shift(),f()},Y=e=>{let t=A.current;if(!t||t.id!==e.pointerId)return;if(A.current=null,delete e.currentTarget.dataset.dragging,!t.moved){if(t.hit===null)return;t.hit===Math.round(c.current.target)?T?.(b[t.hit],t.hit):u(t.hit);return}let r=t.samples[0],n=t.samples[t.samples.length-1],o=Math.max(n.t-r.t,1),s=-((n.x-r.x)/o)*1e3/(z*d.current.scale),P=c.current;P.vel=N.current?0:s;let l=Math.round(P.pos+s*.18);Math.abs(s)>.8&&l===Math.round(t.from)&&(l+=Math.sign(s)),u(l)},ce=e=>{let t=Math.round(c.current.target),r={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:g};e.key in r?(e.preventDefault(),L(),u(r[e.key])):(e.key==="Enter"||e.key===" ")&&T&&e.target===e.currentTarget&&(e.preventDefault(),T(b[t],t))},h=b[m],se=Math.round(w*y),ue=Math.round(J*y),U=(e,t=!1)=>(0,i.jsx)("div",{className:"ui-cf__media",children:e.cover??(e.image?(0,i.jsx)("img",{src:e.image,alt:t?"":e.alt??e.title??"",draggable:!1,loading:"lazy",decoding:"async",onError:r=>r.currentTarget.style.visibility="hidden"}):null)});return(0,i.jsxs)("div",{className:["ui-cf",Z].filter(Boolean).join(" "),style:{"--ui-cf-w":`${se}px`,"--ui-cf-h":`${ue}px`},"data-reflection":q||void 0,children:[(0,i.jsx)("style",{href:"ui-cover-flow",precedence:"default",children:ve}),(0,i.jsx)("div",{ref:F,className:"ui-cf__viewport",role:"region","aria-roledescription":"carousel","aria-label":Q,tabIndex:0,onKeyDown:ce,onPointerDown:ne,onPointerMove:oe,onPointerUp:Y,onPointerCancel:Y,"data-selectable":T?"":void 0,children:(0,i.jsx)("div",{className:"ui-cf__stage",style:{perspective:`${Math.round(1e3*y)}px`},children:b.map((e,t)=>(0,i.jsxs)("div",{ref:r=>{B.current[t]=r},className:"ui-cf__item","data-cf-index":t,"data-active":t===m||void 0,role:"group","aria-roledescription":"slide","aria-label":`${t+1} of ${p}${e.title?`: ${e.title}`:""}`,"aria-hidden":t!==m||void 0,children:[(0,i.jsx)("div",{className:"ui-cf__ground","aria-hidden":"true"}),(0,i.jsx)("div",{className:"ui-cf__card",children:U(e)}),q&&(0,i.jsx)("div",{className:"ui-cf__reflection","aria-hidden":"true",inert:!0,children:(0,i.jsx)("div",{className:"ui-cf__card",children:U(e,!0)})})]},e.id))})}),(K||R||D)&&(0,i.jsxs)("div",{className:"ui-cf__footer",children:[(0,i.jsxs)("div",{className:"ui-cf__row",children:[R&&(0,i.jsx)("button",{type:"button",className:"ui-cf__nav","aria-label":"Previous",disabled:m===0,onClick:()=>u(Math.round(c.current.target)-1),children:(0,i.jsx)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:(0,i.jsx)("path",{d:"M10 3.5 5.5 8l4.5 4.5"})})}),K&&(0,i.jsx)("div",{className:"ui-cf__caption","aria-live":"polite",children:(0,i.jsx)("div",{className:"ui-cf__caption-in","data-dir":te>0?"next":"prev",children:h&&(V?V(h,m):(0,i.jsxs)(i.Fragment,{children:[h.title&&(0,i.jsx)("div",{className:"ui-cf__title",children:h.title}),h.subtitle&&(0,i.jsx)("div",{className:"ui-cf__subtitle",children:h.subtitle})]}))},h?.id)}),R&&(0,i.jsx)("button",{type:"button",className:"ui-cf__nav","aria-label":"Next",disabled:m===g,onClick:()=>u(Math.round(c.current.target)+1),children:(0,i.jsx)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:(0,i.jsx)("path",{d:"M6 3.5 10.5 8 6 12.5"})})})]}),D&&p>15&&(0,i.jsxs)("div",{className:"ui-cf__counter","aria-hidden":"true",children:[m+1," / ",p]}),D&&p>1&&p<=15&&(0,i.jsx)("div",{className:"ui-cf__ticks",children:b.map((e,t)=>(0,i.jsx)("button",{type:"button",tabIndex:-1,className:"ui-cf__tick","aria-label":`Show ${e.title??`cover ${t+1}`}`,"aria-current":t===m||void 0,onClick:()=>u(t)},e.id))})]})]})}var ve=`
.ui-cf {
  --ui-cf-ink: #171717;
  --ui-cf-muted: #8a8a8a;
  --ui-cf-card: #f1f1f1;
  --ui-cf-edge: rgba(0, 0, 0, 0.08);
  --ui-cf-dim: rgba(255, 255, 255, 0.24);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 20px -12px rgba(0, 0, 0, 0.18);
  --ui-cf-reflect: 0.22;
  --ui-cf-ground: rgba(0, 0, 0, 0.16);
  --ui-cf-tick: rgba(0, 0, 0, 0.16);
  --ui-cf-nav: #ffffff;
  --ui-cf-nav-line: #e7e7e7;
  --ui-cf-focus: rgba(23, 23, 23, 0.25);
  --ui-cf-ease: cubic-bezier(0.22, 1, 0.36, 1);
  display: grid;
  gap: 4px;
  width: 100%;
  min-width: 0;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Soft fade on both sides, so the stacks run out instead of being cut off */
.ui-cf__viewport {
  position: relative;
  overflow: hidden;
  padding: calc(var(--ui-cf-h) * 0.08) 0 0;
  height: calc(var(--ui-cf-h) * 1.08);
  border-radius: 12px;
  outline: none;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
}
.ui-cf[data-reflection] .ui-cf__viewport { height: calc(var(--ui-cf-h) * 1.4); }
.ui-cf__viewport[data-dragging] { cursor: grabbing; }
.ui-cf__viewport:focus-visible .ui-cf__item[data-active] .ui-cf__card {
  box-shadow: var(--ui-cf-shadow), 0 0 0 3px var(--ui-cf-focus);
}

.ui-cf__stage {
  position: relative;
  height: var(--ui-cf-h);
  transform-style: preserve-3d;
}
.ui-cf__item {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--ui-cf-w);
  height: var(--ui-cf-h);
  margin-left: calc(var(--ui-cf-w) / -2);
  transform-style: preserve-3d;
  will-change: transform;
}
.ui-cf__viewport[data-selectable] .ui-cf__item[data-active] { cursor: pointer; }
.ui-cf__card {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12px;
  background: var(--ui-cf-card);
  box-shadow: var(--ui-cf-shadow);
}
.ui-cf__media {
  position: absolute;
  inset: 0 -8%;
  transform: translateX(calc(var(--ui-cf-d, 0) * -5%));
}
.ui-cf__media > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
/* A soft shadow on the floor that fades as a cover turns away */
.ui-cf__ground {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: -3px;
  height: 8px;
  border-radius: 50%;
  background: var(--ui-cf-ground);
  filter: blur(5px);
  opacity: calc(1 - var(--ui-cf-t, 0) * 0.7);
  pointer-events: none;
}
/* Hairline edge, a dim that grows as a cover turns away, and a sheen on the side facing the light */
.ui-cf__card::before,
.ui-cf__card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}
.ui-cf__card::before {
  z-index: 2;
  box-shadow: inset 0 0 0 1px var(--ui-cf-edge);
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.22), transparent 45%);
  opacity: calc(var(--ui-cf-t, 0) * 0.9);
}
.ui-cf__item[data-side="right"] .ui-cf__card::before {
  background: linear-gradient(270deg, rgba(255, 255, 255, 0.22), transparent 45%);
}
.ui-cf__card::after {
  z-index: 1;
  background: var(--ui-cf-dim);
  opacity: var(--ui-cf-t, 0);
}

/* The floor: a flipped copy that fades out \u2013 a mask, so it works on any background */
.ui-cf__reflection {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 32%;
  margin-top: 2px;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
}
.ui-cf__reflection > .ui-cf__card {
  height: var(--ui-cf-h);
  transform: scaleY(-1);
  transform-origin: 50% calc(var(--ui-cf-h) / 2);
  box-shadow: none;
}
.ui-cf__reflection > .ui-cf__card {
  position: absolute;
  bottom: auto;
  top: 0;
}

/* Caption with previous / next on either side, position ticks below */
.ui-cf__footer {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 14px;
  margin-top: calc(var(--ui-cf-h) * -0.04);
}
.ui-cf:not([data-reflection]) .ui-cf__footer { margin-top: 12px; }
.ui-cf__row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 44px;
}
.ui-cf__counter { color: var(--ui-cf-muted); font-size: 12px; line-height: 14px; font-variant-numeric: tabular-nums; }
.ui-cf__ticks {
  display: flex;
  align-items: center;
  gap: 2px;
}
.ui-cf__tick {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.ui-cf__tick::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ui-cf-tick);
  transition: width 320ms var(--ui-cf-ease), background-color 200ms ease;
}
.ui-cf__tick[aria-current]::before {
  width: 14px;
  background: var(--ui-cf-ink);
}
.ui-cf__tick:hover::before { background: var(--ui-cf-muted); }
.ui-cf__tick[aria-current]:hover::before { background: var(--ui-cf-ink); }
.ui-cf__caption {
  display: grid;
  min-width: min(220px, 50vw);
  text-align: center;
}
.ui-cf__caption-in { animation: ui-cf-in 420ms var(--ui-cf-ease) both; }
.ui-cf__caption-in[data-dir="prev"] { animation-name: ui-cf-in-prev; }
.ui-cf__title {
  color: var(--ui-cf-ink);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
}
.ui-cf__subtitle {
  color: var(--ui-cf-muted);
  font-size: 13px;
  line-height: 1.4;
}
.ui-cf__nav {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ui-cf-nav);
  box-shadow: inset 0 0 0 1px var(--ui-cf-nav-line), 0 1px 2px rgba(0, 0, 0, 0.05);
  color: var(--ui-cf-ink);
  cursor: pointer;
  transition: transform 160ms var(--ui-cf-ease), opacity 160ms ease;
}
.ui-cf__nav:active { transform: scale(0.92); }
.ui-cf__nav:disabled { opacity: 0.35; cursor: default; transform: none; }
.ui-cf__nav:focus-visible { outline: 2px solid var(--ui-cf-focus); outline-offset: 2px; }
.ui-cf__nav svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (pointer: coarse) {
  .ui-cf__nav { width: 40px; height: 40px; }
}

/* The caption rises in from the direction of travel */
@keyframes ui-cf-in {
  from { opacity: 0; transform: translate(14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-cf-in-prev {
  from { opacity: 0; transform: translate(-14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-cf__caption-in { animation: none; }
  .ui-cf__media { transform: none; }
  .ui-cf__tick::before { transition: none; }
  .ui-cf__nav { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cf {
  --ui-cf-ink: #ededed;
  --ui-cf-muted: #8f8f8f;
  --ui-cf-card: #1d1d20;
  --ui-cf-edge: rgba(255, 255, 255, 0.1);
  --ui-cf-dim: rgba(0, 0, 0, 0.5);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 24px -14px rgba(0, 0, 0, 0.6);
  --ui-cf-reflect: 0.3;
  --ui-cf-ground: rgba(0, 0, 0, 0.45);
  --ui-cf-tick: rgba(255, 255, 255, 0.2);
  --ui-cf-nav: #1d1d20;
  --ui-cf-nav-line: rgba(255, 255, 255, 0.1);
  --ui-cf-focus: rgba(255, 255, 255, 0.35);
}
`;export{he as CoverFlow};
