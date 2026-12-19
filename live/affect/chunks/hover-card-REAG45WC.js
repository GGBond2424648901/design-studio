"use client";import{a as q}from"./chunk-FYSIQCEG.js";import{b as z,c as X}from"./chunk-GPAYZRJL.js";var s=z(q()),T=z(X()),R={current:null};function G({content:t,children:h,side:g="bottom",align:a="start",offset:o=8,openDelay:c=600,closeDelay:n=300,width:b,disabled:L,open:f,onOpenChange:x,className:y}){let w=(0,s.useRef)(null),r=(0,s.useRef)(null),p=(0,s.useRef)(0),l=(0,s.useRef)(null),m=(0,s.useRef)(!1),[v,H]=(0,s.useState)(!1),N=t==null||typeof t=="boolean"||t==="",E=!L&&!N&&(f??v),k=(0,s.useRef)(E);k.current=E;let P=(0,s.useRef)(()=>{});P.current=e=>{window.clearTimeout(p.current),l.current=null,f===void 0&&H(e),e!==k.current&&x?.(e)};let O=(0,s.useRef)({close:()=>P.current(!1)}),D=()=>{window.clearTimeout(p.current),!(L||N||m.current||k.current)&&(p.current=window.setTimeout(()=>P.current(!0),Math.max(0,c)))},B=()=>{window.clearTimeout(p.current),k.current&&(p.current=window.setTimeout(()=>P.current(!1),Math.max(0,n)))},C=()=>{window.clearTimeout(p.current),l.current=null};if((0,s.useEffect)(()=>{if(!E)return;let e=O.current;return R.current&&R.current!==e&&R.current.close(),R.current=e,()=>{R.current===e&&(R.current=null)}},[E]),(0,s.useEffect)(()=>()=>window.clearTimeout(p.current),[]),(0,s.useLayoutEffect)(()=>{let e=r.current;if(!E||!e)return;V(e);let i=()=>w.current&&K(e,w.current,g,a,o);i(),window.addEventListener("resize",i),window.addEventListener("scroll",i,!0);let u=typeof ResizeObserver>"u"?null:new ResizeObserver(i);return u?.observe(e),()=>{window.removeEventListener("resize",i),window.removeEventListener("scroll",i,!0),u?.disconnect(),A(e)}},[E,g,a,o]),(0,s.useEffect)(()=>{if(!E)return;let e=d=>{if(d.key!=="Escape"||d.defaultPrevented)return;d.preventDefault(),d.stopPropagation(),m.current=!0;let M=r.current?.contains(document.activeElement);P.current(!1),M&&w.current?.focus({preventScroll:!0})},i=d=>{let M=l.current;!M||d.pointerType==="touch"||Y(M,d.clientX,d.clientY)||(l.current=null,B())},u=d=>{let M=d.target;!r.current?.contains(M)&&!w.current?.contains(M)&&P.current(!1)};return window.addEventListener("keydown",e,!0),document.addEventListener("pointermove",i),document.addEventListener("pointerdown",u,!0),()=>{window.removeEventListener("keydown",e,!0),document.removeEventListener("pointermove",i),document.removeEventListener("pointerdown",u,!0)}},[E]),!(0,s.isValidElement)(h))return(0,T.jsx)(T.Fragment,{children:h});let F=h.props,W=(e,i)=>F[e]?.(i),S=(e,i)=>u=>{W(e,u),u.defaultPrevented||i(u)},I=(e,i)=>{if(m.current=!1,e.pointerType==="touch")return;let u=r.current?.getBoundingClientRect(),d=e.relatedTarget;if(d instanceof Node&&(r.current?.contains(d)||w.current?.contains(d)))return C();if(i&&k.current&&u&&(l.current=U([{x:e.clientX,y:e.clientY},{x:u.left,y:u.top},{x:u.right,y:u.top},{x:u.right,y:u.bottom},{x:u.left,y:u.bottom}]),Y(l.current,e.clientX,e.clientY)))return window.clearTimeout(p.current);l.current=null,k.current?B():window.clearTimeout(p.current)},$=(0,s.cloneElement)(h,{ref:e=>{w.current=e;let i=F.ref;typeof i=="function"?i(e):i&&(i.current=e)},onPointerEnter:S("onPointerEnter",e=>{e.pointerType!=="touch"&&(k.current?C():D())}),onPointerLeave:S("onPointerLeave",e=>I(e,!0)),onPointerDown:S("onPointerDown",()=>{m.current=!0,P.current(!1)}),onFocus:S("onFocus",e=>{let i=!0;try{i=e.currentTarget.matches(":focus-visible")}catch{}i&&D()}),onBlur:S("onBlur",e=>{m.current=!1,!(e.relatedTarget instanceof Node&&r.current?.contains(e.relatedTarget))&&(k.current?P.current(!1):window.clearTimeout(p.current))})});return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("style",{href:"ui-hover-card",precedence:"default",children:j}),$,E&&(0,T.jsx)("div",{ref:r,className:["ui-hvc",y].filter(Boolean).join(" "),popover:"manual","data-side":g,"data-align":a,style:b!=null?{width:b,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:e=>e.pointerType!=="touch"&&C(),onPointerLeave:e=>I(e,!1),onBlur:e=>{let i=e.relatedTarget;i instanceof Node&&(r.current?.contains(i)||w.current?.contains(i))||P.current(!1)},children:t})]})}function U(t){let h=[...t].sort((c,n)=>c.x-n.x||c.y-n.y),g=(c,n,b)=>(n.x-c.x)*(b.y-c.y)-(n.y-c.y)*(b.x-c.x),a=[];for(let c of h){for(;a.length>=2&&g(a[a.length-2],a[a.length-1],c)<=0;)a.pop();a.push(c)}let o=[];for(let c of[...h].reverse()){for(;o.length>=2&&g(o[o.length-2],o[o.length-1],c)<=0;)o.pop();o.push(c)}return a.slice(0,-1).concat(o.slice(0,-1))}function Y(t,h,g){if(t.length<3)return!1;for(let a=0;a<t.length;a++){let o=t[a],c=t[(a+1)%t.length],n=Math.hypot(c.x-o.x,c.y-o.y)||1;if(((c.x-o.x)*(g-o.y)-(c.y-o.y)*(h-o.x))/n<-4)return!1}return!0}function V(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function A(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function K(t,h,g,a,o){let n=h.getBoundingClientRect(),b=document.documentElement.clientWidth||window.innerWidth,L=window.innerHeight;t.style.maxHeight="";let f=t.offsetWidth,x=t.offsetHeight,y={bottom:L-n.bottom-o-8,top:n.top-o-8,right:b-n.right-o-8,left:n.left-o-8},w={top:"bottom",bottom:"top",left:"right",right:"left"},r=g;y[r]<(r==="top"||r==="bottom"?x:f)&&y[w[r]]>y[r]&&(r=w[r]),(r==="left"||r==="right")&&y[r]<f&&(r=y.bottom>=y.top?"bottom":"top");let p=getComputedStyle(h).direction==="rtl",l=(r==="top"||r==="bottom")&&p&&a!=="center"?a==="start"?"end":"start":a,m,v;if(r==="top"||r==="bottom"){let H=Math.min(x,Math.max(120,y[r]));m=r==="bottom"?n.bottom+o:n.top-o-H,v=l==="start"?n.left:l==="end"?n.right-f:n.left+n.width/2-f/2,l==="start"&&v+f>b-8&&n.right-f>=8?(l="end",v=n.right-f):l==="end"&&v<8&&n.left+f<=b-8&&(l="start",v=n.left),v=Math.min(Math.max(8,v),b-8-f),x>H&&(t.style.maxHeight=`${H}px`)}else v=r==="right"?n.right+o:n.left-o-f,m=l==="start"?n.top:l==="end"?n.bottom-x:n.top+n.height/2-x/2,m=Math.min(Math.max(8,m),Math.max(8,L-8-x)),x>L-16&&(t.style.maxHeight=`${L-16}px`);t.style.top=`${Math.round(m)}px`,t.style.left=`${Math.round(v)}px`,t.dataset.side=r,t.dataset.align=l}var j=`
/* Colors and motion as variables \u2013 override them on .ui-hvc (see Theming in the docs) */
.ui-hvc {
  --ui-hvc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-hvc-ink: var(--aui-ink, #171717);
  --ui-hvc-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-hvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-hvc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 1px edge and a deeper drop. It fits its content up to 320px; width lifts the cap */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 16px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-hvc-surface);
  box-shadow: var(--ui-hvc-shadow);
  color: var(--ui-hvc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-hvc-in 200ms var(--ui-hvc-ease) both;
}
.ui-hvc::backdrop { display: none; }
.ui-hvc *, .ui-hvc *::before, .ui-hvc *::after { box-sizing: border-box; }
/* Links and buttons you put inside get the library's ring */
.ui-hvc :is(a, button, [tabindex]):focus-visible { outline: 2px solid var(--ui-hvc-focus); outline-offset: 2px; }

/* It grows out of the side and edge it is attached to */
.ui-hvc[data-align="end"] { transform-origin: top right; }
.ui-hvc[data-align="center"] { transform-origin: top center; }
.ui-hvc[data-side="top"] { transform-origin: bottom left; animation-name: ui-hvc-in-up; }
.ui-hvc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-hvc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-hvc[data-side="right"] { transform-origin: top left; animation-name: ui-hvc-in-right; }
.ui-hvc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-hvc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-hvc[data-side="left"] { transform-origin: top right; animation-name: ui-hvc-in-left; }
.ui-hvc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-hvc[data-side="left"][data-align="center"] { transform-origin: center right; }

@keyframes ui-hvc-in { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-hvc-in-up { from { opacity: 0; transform: scale(0.97) translateY(4px); } }
@keyframes ui-hvc-in-right { from { opacity: 0; transform: scale(0.97) translateX(-4px); } }
@keyframes ui-hvc-in-left { from { opacity: 0; transform: scale(0.97) translateX(4px); } }

/* Touch screens with a mouse or pen (a tablet): 15px text, so it reads like the rest of the UI there */
@media (pointer: coarse) {
  .ui-hvc { padding: 16px; font-size: 15px; line-height: 22px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-hvc { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-hvc {
  --ui-hvc-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-hvc-ink: var(--aui-ink, #ededed);
  --ui-hvc-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-hvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{G as HoverCard};
