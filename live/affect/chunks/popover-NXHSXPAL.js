"use client";import{a as D}from"./chunk-FYSIQCEG.js";import{b as N,c as O}from"./chunk-GPAYZRJL.js";var f=N(D()),w=N(O());function X({open:t,onClose:e,children:x,side:k="bottom",align:d="start",offset:_=6,anchor:y,title:u,description:r,width:s,focusOnOpen:m=!0,unstyled:L,className:n,style:i,role:l="dialog",ref:p,...b}){let P=(0,f.useId)(),z=`${P}-title`,I=`${P}-desc`,v=(0,f.useRef)(null),M=(0,f.useRef)(e);M.current=e;let C=(0,f.useRef)(!t);t||(C.current=!0);let R=()=>y?.current??v.current?.parentElement??null,T=o=>!!o&&(!!v.current?.contains(o)||!!R()?.contains(o));if((0,f.useLayoutEffect)(()=>{let o=v.current;if(!t||!o)return;B(o);let c=()=>{let a=R();a&&j(o,a.getBoundingClientRect(),k,d,_)};c(),window.addEventListener("resize",c),window.addEventListener("scroll",c,!0);let h=typeof ResizeObserver>"u"?null:new ResizeObserver(c);return h?.observe(o),()=>{window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0),h?.disconnect(),F(o)}},[t,k,d,_]),(0,f.useEffect)(()=>{let o=v.current;if(!t||!o)return;m&&C.current&&!o.contains(document.activeElement)&&(U(o)??o).focus({preventScroll:!0});let c=S(R(),o),h=o.contains(document.activeElement),a=()=>h=!0,g=H=>h=!!H.relatedTarget&&o.contains(H.relatedTarget);return o.addEventListener("focusin",a),o.addEventListener("focusout",g),()=>{o.removeEventListener("focusin",a),o.removeEventListener("focusout",g),h&&A(c)}},[t]),(0,f.useEffect)(()=>{if(!t)return;let o=a=>{T(a.target)||M.current()},c=a=>{if(a.key!=="Escape"||a.defaultPrevented)return;let g=a.target?.closest?.("[popover]");if(g&&g!==v.current&&v.current?.contains(g))return;a.preventDefault(),a.stopPropagation();let H=T(document.activeElement),$=S(R(),v.current);M.current(),H&&$?.focus({preventScroll:!0})},h=a=>{let g=a.relatedTarget;T(a.target)&&g&&!T(g)&&M.current()};return document.addEventListener("pointerdown",o,!0),window.addEventListener("keydown",c,!0),document.addEventListener("focusout",h),()=>{document.removeEventListener("pointerdown",o,!0),window.removeEventListener("keydown",c,!0),document.removeEventListener("focusout",h)}},[t]),!t)return null;let W=E(u)||E(r);return(0,w.jsxs)("div",{...b,ref:o=>{v.current=o,typeof p=="function"?p(o):p&&(p.current=o)},className:["ui-pop",n].filter(Boolean).join(" "),"data-unstyled":L||void 0,role:l,"aria-labelledby":E(u)?z:b["aria-labelledby"],"aria-describedby":E(r)?I:b["aria-describedby"],tabIndex:-1,popover:"manual","data-side":k,"data-align":d,style:s!=null?{...i,width:s,maxWidth:"calc(100vw - 16px)"}:i,children:[(0,w.jsx)("style",{href:"ui-popover",precedence:"default",children:q}),W&&(0,w.jsxs)("div",{className:"ui-pop__head",children:[E(u)&&(0,w.jsx)("p",{className:"ui-pop__title",id:z,children:u}),E(r)&&(0,w.jsx)("p",{className:"ui-pop__desc",id:I,children:r})]}),x]})}var E=t=>t!=null&&typeof t!="boolean"&&t!=="",U=t=>[...t.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(e=>e.tabIndex>=0&&!e.disabled&&e.getClientRects().length>0);function S(t,e){if(!t)return null;if(t.matches("button, [href], input, [tabindex]"))return t;for(let x of t.querySelectorAll("button, [href], input, [tabindex]"))if(!e?.contains(x))return x;return null}var A=t=>window.setTimeout(()=>{let e=document.activeElement;t?.isConnected&&(!e||e===document.body)&&t.focus({preventScroll:!0})});function B(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function F(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function j(t,e,x,k,d){let y=document.documentElement.clientWidth||window.innerWidth,u=window.innerHeight;t.style.maxHeight="";let r=t.offsetWidth,s=t.offsetHeight,m={bottom:u-e.bottom-d-8,top:e.top-d-8,right:y-e.right-d-8,left:e.left-d-8},L={top:"bottom",bottom:"top",left:"right",right:"left"},n=x,i=k;m[n]<(n==="top"||n==="bottom"?s:r)&&m[L[n]]>m[n]&&(n=L[n]),(n==="left"||n==="right")&&m[n]<r&&(n=m.bottom>=m.top?"bottom":"top");let l,p;if(n==="top"||n==="bottom"){let b=Math.min(s,Math.max(120,m[n]));l=n==="bottom"?e.bottom+d:e.top-d-b,p=i==="start"?e.left:i==="end"?e.right-r:e.left+e.width/2-r/2,i==="start"&&p+r>y-8&&e.right-r>=8?(i="end",p=e.right-r):i==="end"&&p<8&&e.left+r<=y-8&&(i="start",p=e.left),p=Math.min(Math.max(8,p),y-8-r),s>b&&(t.style.maxHeight=`${b}px`)}else p=n==="right"?e.right+d:e.left-d-r,l=i==="start"?e.top:i==="end"?e.bottom-s:e.top+e.height/2-s/2,i==="start"&&l+s>u-8&&e.bottom-s>=8?(i="end",l=e.bottom-s):i==="end"&&l<8&&e.top+s<=u-8&&(i="start",l=e.top),l=Math.min(Math.max(8,l),Math.max(8,u-8-s)),s>u-16&&(t.style.maxHeight=`${u-16}px`);t.style.top=`${Math.round(l)}px`,t.style.left=`${Math.round(p)}px`,t.dataset.side=n,t.dataset.align=i}var q=`
/* Colors and motion as variables \u2013 override them on .ui-pop (see Theming in the docs) */
.ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-pop-strong: var(--aui-ink, #171717);
  --ui-pop-ink: var(--aui-ink, #171717);
  --ui-pop-muted: var(--aui-muted, #8f8f8f);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-pop-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 1px edge and a deeper drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-pop-in 220ms var(--ui-pop-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-pop) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself \u2013 left out with unstyled, so your own classes draw it */
.ui-pop:not([data-unstyled]) {
  /* Fits its content up to 360px \u2013 a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 16px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-pop-surface);
  box-shadow: var(--ui-pop-shadow);
  color: var(--ui-pop-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-pop::backdrop { display: none; }
.ui-pop:focus { outline: none; }
.ui-pop *, .ui-pop *::before, .ui-pop *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-pop[data-align="end"] { transform-origin: top right; }
.ui-pop[data-align="center"] { transform-origin: top center; }
.ui-pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-pop-in-up; }
.ui-pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-pop[data-side="right"] { transform-origin: top left; animation-name: ui-pop-in-right; }
.ui-pop[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-pop[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-pop[data-side="left"] { transform-origin: top right; animation-name: ui-pop-in-left; }
.ui-pop[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-pop__head { display: grid; gap: 2px; min-width: 0; }
.ui-pop__head:not(:last-child) { margin-bottom: 14px; }
.ui-pop__title { margin: 0; font-weight: 500; color: var(--ui-pop-strong); overflow-wrap: anywhere; }
.ui-pop__desc { margin: 0; font-size: 12.5px; line-height: 17px; color: var(--ui-pop-muted); overflow-wrap: anywhere; }

@keyframes ui-pop-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-pop-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-pop-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-pop-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-pop { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-pop__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pop { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-pop-strong: var(--aui-ink, #ededed);
  --ui-pop-ink: var(--aui-ink, #ededed);
  --ui-pop-muted: var(--aui-muted, #8b8b92);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
`;export{X as Popover};
