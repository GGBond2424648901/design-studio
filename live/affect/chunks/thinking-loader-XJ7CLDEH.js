"use client";import{a as J}from"./chunk-FYSIQCEG.js";import{b as S,c as B}from"./chunk-GPAYZRJL.js";var e=S(J()),n=S(B()),D=["Thinking","Searching the web","Reading sources","Writing response"],K=Array.from({length:8},(s,r)=>r),P=s=>{if(s<60)return`${s}s`;let r=Math.floor(s/60);if(r<60)return`${r}m ${s%60}s`;let a=Math.floor(r/60);return a<24?`${a}h ${String(r%60).padStart(2,"0")}m`:`${Math.floor(a/24)}d ${a%24}h`};function X({phases:s=D,interval:r=2200,phase:a,loop:M=!1,done:l=!1,doneLabel:f=h=>`Thought for ${P(h)}`,size:W="md",variant:C="pill",className:H}){let h=Array.isArray(s)?s.map(t=>String(t??"")):[],u=h.length?h:D.slice(0,1),$=Number.isFinite(r)&&r>0?Math.max(r,200):2200,[I,A]=(0,e.useState)(0),[Y,j]=(0,e.useState)(()=>Date.now()),[m,N]=(0,e.useState)(null),E=m??Math.max(1,Math.round((Date.now()-Y)/1e3));l&&m===null&&N(E),!l&&m!==null&&(N(null),j(Date.now()),A(0)),(0,e.useEffect)(()=>{if(l||a!==void 0&&Number.isFinite(a)||u.length<2)return;let t=window.setInterval(()=>{A(i=>i+1<u.length?i+1:M?0:i)},$);return()=>window.clearInterval(t)},[l,a,u.length,$,M]);let O=a!==void 0&&Number.isFinite(a)?Math.floor(a):I,U=Math.min(Math.max(O,0),Math.max(u.length-1,0)),g=String((l?typeof f=="function"?f(E):f:u[U])??""),[o,q]=(0,e.useState)({key:0,text:g}),[b,L]=(0,e.useState)(null);g!==o.text&&(L(o),q({key:o.key+1,text:g}));let y=(0,e.useRef)(null),w=(0,e.useRef)(null),T=(0,e.useRef)(null),x=(0,e.useRef)(!1),d=(0,e.useRef)(l).current&&l&&o.key===0,k=(0,e.useRef)(()=>{});return k.current=()=>{let t=y.current,i=w.current,R=T.current;if(!t||!i||!R)return;let p=R.scrollWidth+1,c=t.parentElement,z={width:i.style.width,transition:i.style.transition};i.style.transition="none",i.style.width=`${p}px`;let v=c?getComputedStyle(c):null,G=c&&v?c.clientWidth-parseFloat(v.paddingLeft)-parseFloat(v.paddingRight):0,_=c?Math.floor(G-(t.offsetWidth-i.offsetWidth)):p;i.style.width=z.width,i.getBoundingClientRect(),i.style.transition=z.transition;let F=_>0&&p>_;t.toggleAttribute("data-cut",F),i.style.width=`${F?_:p}px`},(0,e.useLayoutEffect)(()=>{let t=w.current;!t||d||(x.current||(t.style.transition="none"),k.current(),x.current||(t.getBoundingClientRect(),t.style.transition="",x.current=!0))},[o.key,d]),(0,e.useEffect)(()=>{let t=y.current?.parentElement;if(d||!t||typeof ResizeObserver>"u")return;let i=new ResizeObserver(()=>k.current());return i.observe(t),()=>i.disconnect()},[d]),(0,n.jsxs)("span",{ref:y,className:["ui-tl",H].filter(Boolean).join(" "),"data-size":W,"data-variant":C,"data-done":l||void 0,"data-still":d||void 0,role:"status","aria-live":"polite",children:[(0,n.jsx)("style",{href:"ui-thinking-loader",precedence:"default",children:Q}),(0,n.jsxs)("span",{className:"ui-tl__icon","aria-hidden":"true",children:[(0,n.jsx)("svg",{className:"ui-tl__spinner",viewBox:"0 0 16 16",children:K.map(t=>(0,n.jsx)("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${t*45} 8 8)`,style:{animationDelay:`${(t-8)*100}ms`}},t))}),(0,n.jsx)("svg",{className:"ui-tl__check",viewBox:"0 0 16 16",children:(0,n.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),(0,n.jsxs)("span",{ref:w,className:"ui-tl__text",children:[b&&(0,n.jsx)("span",{className:"ui-tl__label ui-tl__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>L(null),children:b.text},b.key),(0,n.jsx)("span",{ref:T,className:["ui-tl__label",o.key>0&&"ui-tl__label--in",!l&&"ui-tl__shine"].filter(Boolean).join(" "),"data-text":o.text,title:o.text,dir:"auto",children:o.text},o.key)]})]})}var Q=`
.ui-tl {
  --ui-tl-ink: var(--aui-ink, #171717);
  --ui-tl-text: var(--aui-muted, #6b6b6b);
  --ui-tl-ray: #171717;
  --ui-tl-bg: var(--aui-surface, #ffffff);
  --ui-tl-line: var(--aui-border, #e7e7e7);
  --ui-tl-shine: rgba(255, 255, 255, 0.82);
  --ui-tl-done: #171717;
  --ui-tl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tl-h: 34px;
  --ui-tl-font: 14px;
  --ui-tl-icon: 15px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  height: var(--ui-tl-h);
  padding: 0 15px 0 12px;
  border-radius: 999px;
  background: var(--ui-tl-bg);
  box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tl-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  color: var(--ui-tl-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tl-font);
  font-weight: 450;
  line-height: 1;
  letter-spacing: -0.006em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tl[data-size="sm"] {
  --ui-tl-h: 28px;
  --ui-tl-font: 13px;
  --ui-tl-icon: 13px;
  gap: 7px;
  padding: 0 12px 0 10px;
}
.ui-tl[data-variant="plain"] {
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tl__icon {
  position: relative;
  flex: none;
  width: var(--ui-tl-icon);
  height: var(--ui-tl-icon);
}
.ui-tl__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tl-ease);
}
.ui-tl__spinner line {
  stroke: var(--ui-tl-ray);
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.18;
  animation: ui-tl-ray 800ms linear infinite;
}
.ui-tl__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tl-done);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tl__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tl[data-done] .ui-tl__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tl[data-done] .ui-tl__check {
  opacity: 1;
  transform: none;
}
.ui-tl[data-done] .ui-tl__check path {
  animation: ui-tl-draw 360ms var(--ui-tl-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "\u2026" */
.ui-tl__text {
  position: relative;
  display: block;
  min-width: 0;
  height: 1.3em;
  overflow: hidden;
  transition: width 460ms var(--ui-tl-ease);
}
.ui-tl__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: 1.3em;
  white-space: nowrap;
}
/* Finished from the start: the label sits in the flow and CSS cuts it with "\u2026" \u2013 no measuring */
.ui-tl[data-still] .ui-tl__text {
  width: auto;
  transition: none;
}
.ui-tl[data-still] .ui-tl__label {
  position: static;
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tl[data-cut] .ui-tl__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tl[data-done] .ui-tl__label {
  color: var(--ui-tl-ink);
}
.ui-tl__label--in {
  animation: ui-tl-in 460ms var(--ui-tl-ease) both;
}
.ui-tl__label--out {
  animation: ui-tl-out 320ms var(--ui-tl-ease) both;
}

/* A soft light sweeping over the label while it works */
.ui-tl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tl-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tl-ray {
  0% { opacity: 1; }
  100% { opacity: 0.18; }
}
@keyframes ui-tl-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tl-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tl-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tl *,
  .ui-tl *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tl__spinner line { opacity: 0.6; }
  .ui-tl__shine::after { display: none; }
  .ui-tl__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tl {
  --ui-tl-ink: var(--aui-ink, #ededed);
  --ui-tl-text: var(--aui-muted, #8f8f8f);
  --ui-tl-ray: #ededed;
  --ui-tl-bg: var(--aui-surface, #161618);
  --ui-tl-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-tl-shine: rgba(255, 255, 255, 0.95);
  --ui-tl-done: #ededed;
}
`;export{X as ThinkingLoader};
