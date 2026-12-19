"use client";import{a as Z}from"./chunk-FYSIQCEG.js";import{b as z,c as $}from"./chunk-GPAYZRJL.js";var i=z(Z()),c=z($());function et({orientation:u="vertical",type:m="hover",fade:B=!1,maxHeight:D,viewportRef:A,onScroll:N,className:U,style:S,children:X,"aria-label":R,"aria-labelledby":C,ref:L,...Y}){let v=(0,i.useRef)(null),d=(0,i.useRef)(null),f=(0,i.useRef)(null),y=(0,i.useRef)({y:null,x:null}),_=(0,i.useRef)(0),x=(0,i.useRef)(null),[O,F]=(0,i.useState)(!1),w=u!=="horizontal",k=u!=="vertical",g=(0,i.useCallback)(()=>{let t=d.current,e=v.current;if(!t||!e)return;let a=getComputedStyle(e),s=a.direction==="rtl",n=parseFloat(a.getPropertyValue("--ui-sa-fade"))||28,o={y:w&&t.scrollHeight-t.clientHeight>1,x:k&&t.scrollWidth-t.clientWidth>1};for(let r of["y","x"]){e.toggleAttribute(`data-scroll-${r}`,o[r]);let l=y.current[r],h=l?.parentElement;if(!o[r]||!l||!h)continue;let p=r==="y"?t.clientHeight:t.clientWidth,b=r==="y"?t.scrollHeight:t.scrollWidth,P=Math.abs(r==="y"?t.scrollTop:t.scrollLeft),H=r==="y"?h.clientHeight:h.clientWidth,E=Math.max(Math.min(24,H),Math.round(H*p/b)),M=b-p>0?(H-E)*Math.min(P,b-p)/(b-p):0;r==="y"?(l.style.height=`${E}px`,l.style.transform=`translate3d(0, ${M}px, 0)`):(l.style.width=`${E}px`,l.style.transform=`translate3d(${s?-M:M}px, 0, 0)`);let Q=b-p-P;e.style.setProperty(`--ui-sa-${r}-start`,`${Math.min(P,n)}px`),e.style.setProperty(`--ui-sa-${r}-end`,`${Math.min(Math.max(Q,0),n)}px`)}o.y||(e.style.setProperty("--ui-sa-y-start","0px"),e.style.setProperty("--ui-sa-y-end","0px")),o.x||(e.style.setProperty("--ui-sa-x-start","0px"),e.style.setProperty("--ui-sa-x-end","0px")),F(o.x||o.y)},[k,w]);(0,i.useLayoutEffect)(()=>{if(g(),typeof ResizeObserver>"u")return;let t=new ResizeObserver(()=>g());return d.current&&t.observe(d.current),f.current&&t.observe(f.current),()=>t.disconnect()},[g]),(0,i.useEffect)(()=>()=>window.clearTimeout(_.current),[]);let V=t=>{g();let e=v.current;e&&(e.setAttribute("data-scrolling",""),window.clearTimeout(_.current),_.current=window.setTimeout(()=>e.removeAttribute("data-scrolling"),800)),N?.(t)},j=t=>e=>{let a=d.current,s=y.current[t],n=s?.parentElement;if(e.button!==0||!a||!s||!n)return;e.preventDefault(),e.stopPropagation();let o=n.getBoundingClientRect(),r=t==="y"?o.height/(n.offsetHeight||1):o.width/(n.offsetWidth||1),l=t==="y"?n.clientHeight:n.clientWidth,h=t==="y"?s.offsetHeight:s.offsetWidth,p=t==="y"?a.scrollHeight-a.clientHeight:a.scrollWidth-a.clientWidth;x.current={axis:t,from:t==="y"?e.clientY:e.clientX,start:t==="y"?a.scrollTop:a.scrollLeft,per:p/Math.max(1,l-h)/(r||1)},s.setPointerCapture(e.pointerId),v.current?.setAttribute("data-dragging","")},q=t=>{let e=x.current,a=d.current;if(!e||!a)return;let s=((e.axis==="y"?t.clientY:t.clientX)-e.from)*e.per;e.axis==="y"?a.scrollTop=e.start+s:a.scrollLeft=e.start+s},T=()=>{x.current=null,v.current?.removeAttribute("data-dragging")},G=t=>e=>{let a=d.current,s=y.current[t];if(e.button!==0||!a||!s||e.target===s)return;e.preventDefault();let n=s.getBoundingClientRect(),o=t==="y"?e.clientY<n.top:getComputedStyle(a).direction==="rtl"?e.clientX>n.right:e.clientX<n.left,r=(t==="y"?a.clientHeight:a.clientWidth)*.9*(o?-1:1),l=t==="x"&&getComputedStyle(a).direction==="rtl"?-1:1,h=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;a.scrollBy({[t==="y"?"top":"left"]:r*l,behavior:h?"smooth":"auto"})},J=(0,i.useCallback)(t=>{d.current=t,I(A,t)},[A]),K=(0,i.useCallback)(t=>{v.current=t,I(L,t)},[L]),W=t=>(0,c.jsx)("div",{className:"ui-sa__bar","data-axis":t,"aria-hidden":"true",onPointerDown:G(t),children:(0,c.jsx)("div",{className:"ui-sa__thumb",ref:e=>{y.current[t]=e},onPointerDown:j(t),onPointerMove:q,onPointerUp:T,onPointerCancel:T,onLostPointerCapture:T})});return(0,c.jsxs)("div",{ref:K,className:["ui-sa",U].filter(Boolean).join(" "),"data-orientation":u,"data-type":m,"data-fade":B?"":void 0,style:D!=null?{maxHeight:D,...S}:S,...Y,children:[(0,c.jsx)("style",{href:"ui-scroll-area",precedence:"default",children:tt}),(0,c.jsx)("div",{ref:J,className:"ui-sa__viewport",tabIndex:O?0:void 0,role:R||C?"region":void 0,"aria-label":R,"aria-labelledby":C,onScroll:V,children:(0,c.jsx)("div",{ref:f,className:"ui-sa__content",children:X})}),w&&W("y"),k&&W("x")]})}function I(u,m){typeof u=="function"?u(m):u&&(u.current=m)}var tt=`
/* The fades' lengths animate as you near an end */
@property --ui-sa-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables \u2013 override them on .ui-sa (see Theming in the docs) */
.ui-sa {
  --ui-sa-thumb: rgba(0, 0, 0, 0.22);
  --ui-sa-thumb-hover: rgba(0, 0, 0, 0.36);
  --ui-sa-thumb-active: rgba(0, 0, 0, 0.48);
  --ui-sa-size: 6px;
  --ui-sa-size-hover: 8px;
  --ui-sa-inset: 2px;
  --ui-sa-fade: 28px;
  --ui-sa-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sa-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sa *, .ui-sa *::before, .ui-sa *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden \u2013 ours is drawn on top */
.ui-sa__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sa__viewport::-webkit-scrollbar { display: none; }
.ui-sa[data-orientation="vertical"] > .ui-sa__viewport { overflow-y: auto; }
.ui-sa[data-orientation="horizontal"] > .ui-sa__viewport { overflow-x: auto; }
.ui-sa[data-orientation="both"] > .ui-sa__viewport { overflow: auto; }
.ui-sa__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sa__viewport:focus-visible { outline: 2px solid var(--ui-sa-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sa:not([data-orientation="vertical"]) .ui-sa__content { min-width: fit-content; }

/* Soft fades where there is more \u2013 a mask, so it works on any background */
.ui-sa[data-fade][data-scroll-y] > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
}
.ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport,
[dir="rtl"] .ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade] {
  transition: --ui-sa-y-start 160ms ease, --ui-sa-y-end 160ms ease, --ui-sa-x-start 160ms ease, --ui-sa-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it \u2013 hidden until there is something to scroll */
.ui-sa__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sa-ease);
}
.ui-sa__bar[data-axis="y"] { top: var(--ui-sa-inset); bottom: var(--ui-sa-inset); inset-inline-end: 0; width: 10px; }
.ui-sa__bar[data-axis="x"] { left: var(--ui-sa-inset); right: var(--ui-sa-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="y"] { bottom: 10px; }
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sa[data-scroll-y] > .ui-sa__bar[data-axis="y"], .ui-sa[data-scroll-x] > .ui-sa__bar[data-axis="x"] { display: block; }

.ui-sa__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sa-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sa-ease), height 150ms var(--ui-sa-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sa__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sa__bar[data-axis="y"] > .ui-sa__thumb { top: 0; inset-inline-end: var(--ui-sa-inset); width: var(--ui-sa-size); }
.ui-sa__bar[data-axis="x"] > .ui-sa__thumb { inset-inline-start: 0; bottom: var(--ui-sa-inset); height: var(--ui-sa-size); }
.ui-sa__bar[data-axis="y"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="y"] > .ui-sa__thumb { width: var(--ui-sa-size-hover); }
.ui-sa__bar[data-axis="x"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="x"] > .ui-sa__thumb { height: var(--ui-sa-size-hover); }
.ui-sa__bar:hover > .ui-sa__thumb { background: var(--ui-sa-thumb-hover); }
.ui-sa[data-dragging] .ui-sa__thumb { background: var(--ui-sa-thumb-active); }
.ui-sa[data-dragging] { user-select: none; }

/* When it shows: hover \u2013 while the pointer is over the box or it scrolls \xB7 scroll \u2013 only while it scrolls \xB7 always */
.ui-sa[data-type="always"] > .ui-sa__bar,
.ui-sa[data-scrolling] > .ui-sa__bar,
.ui-sa[data-dragging] > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sa > .ui-sa__bar { pointer-events: none; }
.ui-sa:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sa__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content \u2013 the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sa { --ui-sa-size: 4px; --ui-sa-size-hover: 4px; }
  .ui-sa > .ui-sa__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sa__bar, .ui-sa__thumb, .ui-sa[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sa__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sa {
  --ui-sa-thumb: rgba(255, 255, 255, 0.22);
  --ui-sa-thumb-hover: rgba(255, 255, 255, 0.36);
  --ui-sa-thumb-active: rgba(255, 255, 255, 0.5);
  --ui-sa-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;export{et as ScrollArea};
