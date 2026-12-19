"use client";import{a as te}from"./chunk-FYSIQCEG.js";import{b as P,c as q}from"./chunk-GPAYZRJL.js";var r=P(te()),o=P(q());function ne({options:d,value:w,defaultValue:K,onChange:U,size:k="md",variant:H="tray",fullWidth:T=!1,kind:E="radio",disabled:g=!1,"aria-label":O,"aria-labelledby":$,className:j}){let u=(0,r.useMemo)(()=>{let e=new Set;return(Array.isArray(d)?d:[]).filter(t=>!t||t.value==null||e.has(String(t.value))?!1:(e.add(String(t.value)),!0))},[d]),R=k==="sm"||k==="lg"?k:"md",L=H==="underline"?H:"tray",[B,X]=(0,r.useState)(()=>K??u.find(e=>!e.disabled)?.value),p=w!==void 0?w:B,m=(0,r.useRef)(null),b=(0,r.useRef)(null),c=(0,r.useRef)(null),D=(0,r.useRef)(null),v=(0,r.useRef)(p);v.current=p;let S=(0,r.useRef)(!1),A=(0,r.useRef)(0),z=(0,r.useRef)(void 0),x=(0,r.useRef)(null),y=()=>Array.from(c.current?.querySelectorAll(":scope > .ui-seg__opt")??[]),_=u.findIndex(e=>e.value===p),V=_>=0?_:u.findIndex(e=>!e.disabled),h=e=>{let t=u.find(i=>i.value===e);!t||t.disabled||g||e===v.current||(v.current=e,w===void 0&&X(e),U?.(e))},Y=()=>{let e=y();if(!e.length||!c.current)return;let t=getComputedStyle(e[0]),i=parseFloat(t.paddingLeft)+parseFloat(t.paddingRight),n=e.map(a=>a.firstElementChild.offsetWidth+i);T?(c.current.style.setProperty("--ui-seg-min",`${Math.max(...n)}px`),e.forEach(a=>a.style.width="")):e.forEach((a,s)=>a.style.width=`${n[s]}px`)},I=e=>{let t=c.current,i=D.current;if(!t||!i)return;let n=t.querySelector(":scope > .ui-seg__opt[data-active]");if(!n||!n.offsetWidth){i.style.opacity="0";return}let a=n.offsetLeft,s=n.offsetWidth;if(L==="underline"){let F=n.firstElementChild;a+=F.offsetLeft,s=F.offsetWidth}let l=!i.dataset.ready||!e&&!S.current,W=parseFloat(i.style.left)||0;!l&&a!==W&&(i.dataset.dir=a>W?"right":"left"),l&&(i.style.transition="none"),i.style.opacity="1",i.style.left=`${a}px`,i.style.right=`${t.clientWidth-a-s}px`,l&&(i.dataset.ready="1",i.offsetWidth,i.style.transition="")},C=()=>{let e=b.current;if(!e)return;let t=e.scrollWidth-e.clientWidth;m.current?.toggleAttribute("data-overflow",t>1),e.style.setProperty("--ui-seg-fade-l",e.scrollLeft>1?"24px":"0px"),e.style.setProperty("--ui-seg-fade-r",e.scrollLeft<t-1?"24px":"0px")},G=e=>{let t=b.current,i=c.current,n=i?.querySelector(":scope > .ui-seg__opt[data-active]");if(!t||!i||!n||t.scrollWidth<=t.clientWidth+1)return;let a=i.offsetLeft+n.offsetLeft-(t.clientWidth-n.offsetWidth)/2;t.scrollTo({left:Math.max(0,a),behavior:e?"smooth":"auto"})};(0,r.useLayoutEffect)(()=>{let e=c.current,t=b.current;if(!e||!t)return;let i=()=>{Y(),I(!1),C()};i();let n=requestAnimationFrame(()=>m.current?.setAttribute("data-ready","")),a=0,s=new ResizeObserver(()=>{cancelAnimationFrame(a),a=requestAnimationFrame(i)});return s.observe(t),s.observe(e),e.querySelectorAll(".ui-seg__opt, .ui-seg__content").forEach(l=>s.observe(l)),()=>{s.disconnect(),cancelAnimationFrame(a),cancelAnimationFrame(n)}},[u.length,T,L,R]),(0,r.useLayoutEffect)(()=>{if(z.current===p)return;let e=z.current===void 0;z.current=p,e||(S.current=!0,clearTimeout(A.current),A.current=window.setTimeout(()=>S.current=!1,440)),I(!e),G(!e);let t=c.current;!e&&t&&t.contains(document.activeElement)&&y()[_]?.focus({preventScroll:!0})},[p]),(0,r.useEffect)(()=>()=>clearTimeout(A.current),[]);let J=e=>{let t=u.filter(l=>!l.disabled);if(!t.length||g)return;let i=E==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],n=E==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],a=t.findIndex(l=>l.value===v.current),s;i.includes(e.key)?s=t[(a-1+t.length)%t.length]:n.includes(e.key)?s=t[(a+1)%t.length]:e.key==="Home"?s=t[0]:e.key==="End"&&(s=t[t.length-1]),s&&(e.preventDefault(),h(s.value),y()[u.indexOf(s)]?.focus())},M=e=>{let t=-1,i=1/0;return y().forEach((n,a)=>{let s=n.getBoundingClientRect(),l=e<s.left?s.left-e:e>s.right?e-s.right:0;l<i&&(i=l,t=a)}),u[t]},N=()=>{x.current=null,m.current?.removeAttribute("data-pressed")},Q=e=>{if(g||e.button!==0)return;let t=M(e.clientX);if(!t||t.disabled)return;let i=e.pointerType==="touch",n=!i||t.value===v.current;if(x.current={id:e.pointerId,touch:i,drag:n,x:e.clientX,moved:!1},n&&m.current?.setAttribute("data-pressed",""),!i){h(t.value);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}},Z=e=>{let t=x.current;if(!t||t.id!==e.pointerId||!t.moved&&Math.abs(e.clientX-t.x)<(t.touch?8:3)||(t.moved=!0,!t.drag))return;let i=M(e.clientX);i&&!i.disabled&&h(i.value)},ee=e=>{let t=x.current;if(!(!t||t.id!==e.pointerId)){if(t.touch&&!t.moved){let i=M(e.clientX);i&&h(i.value)}N()}},f=E==="tabs";return(0,o.jsxs)("div",{ref:m,className:["ui-seg",j].filter(Boolean).join(" "),"data-size":R,"data-variant":L,"data-full":T||void 0,"data-disabled":g||void 0,children:[(0,o.jsx)("style",{href:"ui-segmented-control",precedence:"default",children:ae}),(0,o.jsx)("div",{ref:b,className:"ui-seg__scroller",onScroll:C,children:(0,o.jsxs)("div",{ref:c,className:"ui-seg__track",role:f?"tablist":"radiogroup","aria-label":O,"aria-labelledby":$,"aria-disabled":g||void 0,"aria-orientation":f?"horizontal":void 0,onKeyDown:J,onPointerDown:Q,onPointerMove:Z,onPointerUp:ee,onPointerCancel:N,onLostPointerCapture:N,children:[(0,o.jsx)("span",{ref:D,className:"ui-seg__pill","aria-hidden":"true"}),u.map((e,t)=>{let i=t===_,n=e.label??(e.icon?null:String(e.value)),a=ie(e.count);return(0,o.jsx)("button",{type:"button",className:"ui-seg__opt",role:f?"tab":"radio","aria-checked":f?void 0:i,"aria-selected":f?i:void 0,"aria-controls":f?e.controls:void 0,"aria-label":e.ariaLabel,"data-active":i||void 0,disabled:e.disabled||g,tabIndex:t===V?0:-1,onClick:()=>h(e.value),children:(0,o.jsxs)("span",{className:"ui-seg__content",children:[e.icon&&(0,o.jsx)("span",{className:"ui-seg__icon",onErrorCapture:s=>s.target.style.visibility="hidden",children:e.icon}),n!=null&&(0,o.jsxs)("span",{className:"ui-seg__label",dir:"auto",children:[(0,o.jsx)("span",{className:"ui-seg__text",children:n}),(0,o.jsx)("span",{className:"ui-seg__text ui-seg__text-bold","aria-hidden":"true",children:n})]}),a!=null&&a!==""&&(0,o.jsx)("span",{className:"ui-seg__count",children:a},String(a)),e.badge!=null&&(0,o.jsx)("span",{className:"ui-seg__badge",children:e.badge})]})},String(e.value))})]})})]})}var ie=d=>typeof d=="number"?Number.isFinite(d)?d.toLocaleString("en-US"):null:d,ae=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-seg-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-seg-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-seg-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-seg {
  --ui-seg-tray: var(--aui-subtle, #f0f0f0);
  --ui-seg-pill: var(--aui-surface, #ffffff);
  --ui-seg-line: var(--aui-border, #ececec);
  --ui-seg-ink: var(--aui-ink, #171717);
  --ui-seg-text: var(--aui-ink, #404040);
  --ui-seg-soft: var(--aui-muted, #737373);
  --ui-seg-muted: var(--aui-muted, #8f8f8f);
  --ui-seg-count: rgba(0, 0, 0, 0.06);
  --ui-seg-accent: var(--aui-blue, #4fb0fe);
  --ui-seg-accent-soft: color-mix(in srgb, var(--aui-blue, #0190fe) 10%, transparent);
  --ui-seg-pill-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.06);
  --ui-seg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-seg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Size: md */
  --ui-seg-h: 30px;
  --ui-seg-px: 12px;
  --ui-seg-fs: 13.5px;
  --ui-seg-r: calc(var(--aui-radius, 10px) + 1px);
  --ui-seg-pad: 3px;
  --ui-seg-icon: 15px;
  --ui-seg-gap: 20px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: var(--ui-seg-r);
  background: var(--ui-seg-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-seg-fs);
  line-height: 1;
  color: var(--ui-seg-soft);
  -webkit-font-smoothing: antialiased;
}
.ui-seg[data-size="sm"] { --ui-seg-h: 26px; --ui-seg-px: 10px; --ui-seg-fs: 12.5px; --ui-seg-r: calc(var(--aui-radius, 10px) - 1px); --ui-seg-pad: 2px; --ui-seg-icon: 14px; --ui-seg-gap: 16px; }
.ui-seg[data-size="lg"] { --ui-seg-h: 36px; --ui-seg-px: 16px; --ui-seg-fs: 14px; --ui-seg-r: calc(var(--aui-radius, 10px) + 3px); --ui-seg-pad: 4px; --ui-seg-icon: 16px; --ui-seg-gap: 24px; }
.ui-seg[data-full] { display: flex; width: 100%; }
.ui-seg[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-seg *, .ui-seg *::before, .ui-seg *::after { box-sizing: border-box; }
:where(.ui-seg) button { margin: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-seg) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-seg__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-seg-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-seg-fade-l), #000 calc(100% - var(--ui-seg-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-seg-fade-l), #000 calc(100% - var(--ui-seg-fade-r)), transparent);
  transition: --ui-seg-fade-l 200ms ease, --ui-seg-fade-r 200ms ease;
}
.ui-seg__scroller::-webkit-scrollbar { display: none; }

.ui-seg__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the pill; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the pill */
.ui-seg[data-overflow] .ui-seg__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-seg[data-full] .ui-seg__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-seg-min), 1fr); }
.ui-seg[data-ready] .ui-seg__track { transition: --ui-seg-min 320ms var(--ui-seg-ease); }

/* An option */
.ui-seg__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-seg-h);
  padding: 0 var(--ui-seg-px);
  overflow: clip;
  border-radius: calc(var(--ui-seg-r) - var(--ui-seg-pad));
  white-space: nowrap;
  transition: color 200ms ease;
}
.ui-seg[data-ready]:not([data-full]) .ui-seg__opt { transition: color 200ms ease, width 320ms var(--ui-seg-ease); }
.ui-seg__opt[data-active] { color: var(--ui-seg-ink); }
.ui-seg__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-seg__opt:focus-visible { outline: 2px solid var(--ui-seg-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-seg__opt:not([data-active]):not(:disabled):hover { color: var(--ui-seg-text); }
}

.ui-seg__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-seg__icon { display: grid; place-items: center; width: var(--ui-seg-icon); height: var(--ui-seg-icon); }
.ui-seg__icon svg, .ui-seg__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-seg__icon { overflow: hidden; }
.ui-seg__icon img { display: block; object-fit: contain; }

/* Regular and semibold copies of the label crossfade */
.ui-seg__label { display: grid; justify-items: center; }
.ui-seg__text { grid-area: 1 / 1; font-weight: 500; transition: opacity 200ms ease; }
.ui-seg__text-bold { font-weight: 600; opacity: 0; }
.ui-seg__opt[data-active] .ui-seg__text { opacity: 0; }
.ui-seg__opt[data-active] .ui-seg__text-bold { opacity: 1; }

.ui-seg__count {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--ui-seg-count);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ui-seg-text);
  animation: ui-seg-in 260ms var(--ui-seg-ease) both;
}
.ui-seg[data-size="sm"] .ui-seg__count { min-width: 16px; height: 16px; padding: 0 4px; font-size: 10.5px; }
.ui-seg__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: var(--ui-seg-accent-soft);
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-seg-accent);
}

/* The indicator: left and right edges glide separately \u2013 the one facing the target leads, so it stretches and settles */
.ui-seg__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--ui-seg-r) - var(--ui-seg-pad));
  background: var(--ui-seg-pill);
  box-shadow: var(--ui-seg-pill-shadow);
  opacity: 0;
  pointer-events: none;
  transition: left 380ms var(--ui-seg-ease), right 380ms var(--ui-seg-ease), scale 200ms var(--ui-seg-ease), opacity 160ms ease;
}
.ui-seg__pill[data-dir="right"] { transition-duration: 400ms, 270ms, 200ms, 160ms; }
.ui-seg__pill[data-dir="left"] { transition-duration: 270ms, 400ms, 200ms, 160ms; }
/* Press feedback: the pill gives a little while held or dragged */
.ui-seg[data-pressed]:not([data-variant="underline"]) .ui-seg__pill { scale: 0.97; }

/* Underline variant: text tabs on a hairline */
.ui-seg[data-variant="underline"] { --ui-seg-px: 2px; border-radius: 0; background: none; box-shadow: inset 0 -1px 0 var(--ui-seg-line); }
.ui-seg[data-variant="underline"] .ui-seg__scroller { padding: 0; }
.ui-seg[data-variant="underline"]:not([data-full]) .ui-seg__track { gap: var(--ui-seg-gap); }
.ui-seg[data-variant="underline"][data-full] { --ui-seg-px: 10px; }
.ui-seg[data-variant="underline"] .ui-seg__opt { height: calc(var(--ui-seg-h) + 6px); border-radius: 6px; }
.ui-seg[data-variant="underline"] .ui-seg__opt:focus-visible { outline-offset: -2px; }
.ui-seg[data-variant="underline"] .ui-seg__pill { top: auto; height: 2px; border-radius: 2px 2px 0 0; background: var(--ui-seg-ink); box-shadow: none; }

@keyframes ui-seg-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-seg[data-size] { --ui-seg-h: 40px; }
  .ui-seg[data-size="lg"] { --ui-seg-h: 44px; }
  .ui-seg[data-variant="underline"] .ui-seg__opt { height: var(--ui-seg-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-seg *, .ui-seg *::before, .ui-seg *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-seg {
  --ui-seg-tray: var(--aui-subtle, #111113);
  --ui-seg-pill: var(--aui-surface, #26262a);
  --ui-seg-line: var(--aui-border, #2a2a2e);
  --ui-seg-ink: var(--aui-ink, #ededed);
  --ui-seg-text: var(--aui-ink, #c8c8cc);
  --ui-seg-soft: var(--aui-muted, #8b8b92);
  --ui-seg-muted: var(--aui-muted, #8b8b92);
  --ui-seg-count: rgba(255, 255, 255, 0.08);
  --ui-seg-accent: var(--aui-blue, #4fb0fe);
  --ui-seg-accent-soft: color-mix(in srgb, var(--aui-blue, #4fb0fe) 14%, transparent);
  --ui-seg-pill-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-seg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;export{ne as SegmentedControl};
