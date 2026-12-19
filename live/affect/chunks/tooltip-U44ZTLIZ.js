"use client";import{a as K}from"./chunk-FYSIQCEG.js";import{b as H,c as B}from"./chunk-GPAYZRJL.js";var n=H(K()),l=H(B()),V=300,X=120,d={current:null,warmUntil:0};function Q({content:i,shortcut:y,children:v,side:w="top",align:u="center",offset:R=6,delay:r=500,disabled:k,open:T,onOpenChange:m,className:h}){let p=(0,n.useId)(),L=`${p}-tip`,o=`${p}-keys`,x=(0,n.useRef)(null),b=(0,n.useRef)(null),a=(0,n.useRef)(0),s=(0,n.useRef)(!1),[D,N]=(0,n.useState)(!1),[F,z]=(0,n.useState)(!1),[U,A]=(0,n.useState)(!1),S=i==null||typeof i=="boolean"||i==="",f=!k&&!S&&(T??D),g=(0,n.useRef)(()=>{});g.current=t=>{window.clearTimeout(a.current),T===void 0&&N(t),t!==f&&m?.(t)};let C=(0,n.useRef)({close:()=>g.current(!1)}),I=t=>{window.clearTimeout(a.current);let e=x.current;if(k||S||s.current||!e||e.getAttribute("aria-expanded")==="true")return;let c=d.current&&d.current!==C.current||Date.now()<d.warmUntil;t||c?(z(!!c),g.current(!0)):a.current=window.setTimeout(()=>{z(!1),g.current(!0)},Math.max(0,r))},P=(t=!1)=>{window.clearTimeout(a.current),t?a.current=window.setTimeout(()=>g.current(!1),X):g.current(!1)};if((0,n.useEffect)(()=>{if(!f)return;let t=C.current;d.current&&d.current!==t&&d.current.close(),d.current=t;let e=x.current,c=(e?.getAttribute("aria-label")||e?.textContent||"").trim();return A(typeof i=="string"&&i.trim()===c),()=>{d.current===t&&(d.current=null,d.warmUntil=Date.now()+V)}},[f]),(0,n.useEffect)(()=>()=>window.clearTimeout(a.current),[]),(0,n.useLayoutEffect)(()=>{let t=b.current;if(!f||!t)return;Y(t);let e=()=>{let _=x.current;_&&q(t,_,w,u,R)};e(),window.addEventListener("resize",e),window.addEventListener("scroll",e,!0);let c=typeof ResizeObserver>"u"?null:new ResizeObserver(e);return c?.observe(t),()=>{window.removeEventListener("resize",e),window.removeEventListener("scroll",e,!0),c?.disconnect(),j(t)}},[f,w,u,R]),(0,n.useEffect)(()=>{if(!f)return;let t=e=>{e.key!=="Escape"||e.defaultPrevented||(e.preventDefault(),e.stopPropagation(),s.current=!0,g.current(!1))};return window.addEventListener("keydown",t,!0),()=>window.removeEventListener("keydown",t,!0)},[f]),!(0,n.isValidElement)(v))return(0,l.jsx)(l.Fragment,{children:v});let M=v.props,$=(t,e)=>M[t]?.(e),E=(t,e)=>c=>{$(t,c),c.defaultPrevented||e(c)},O=[M["aria-describedby"],f&&(U?y?o:null:L)].filter(Boolean).join(" ")||void 0,W=(0,n.cloneElement)(v,{ref:t=>{x.current=t;let e=M.ref;typeof e=="function"?e(t):e&&(e.current=t)},"aria-describedby":O,onPointerEnter:E("onPointerEnter",t=>{t.pointerType!=="touch"&&I(!1)}),onPointerLeave:E("onPointerLeave",t=>{s.current=!1,t.pointerType!=="touch"&&P(!0)}),onPointerDown:E("onPointerDown",()=>{s.current=!0,P()}),onClick:E("onClick",()=>{s.current=!0,P()}),onFocus:E("onFocus",t=>{let e=!0;try{e=t.currentTarget.matches(":focus-visible")}catch{}e&&I(!0)}),onBlur:E("onBlur",()=>{s.current=!1,P()})});return(0,l.jsxs)(l.Fragment,{children:[W,f&&(0,l.jsxs)("span",{ref:b,id:L,role:"tooltip",className:["ui-tip",h].filter(Boolean).join(" "),popover:"manual","data-side":w,"data-instant":F||void 0,onPointerEnter:()=>window.clearTimeout(a.current),onPointerLeave:()=>P(!0),children:[(0,l.jsx)("style",{href:"ui-tooltip",precedence:"default",children:G}),(0,l.jsx)("span",{className:"ui-tip__text",dir:"auto",children:i}),y&&(0,l.jsx)("kbd",{className:"ui-tip__keys",id:o,children:y})]})]})}function Y(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function j(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function q(i,y,v,w,u){let r=y.getBoundingClientRect(),k=document.documentElement.clientWidth||window.innerWidth,T=window.innerHeight,m=i.offsetWidth,h=i.offsetHeight,p={bottom:T-r.bottom-u-8,top:r.top-u-8,right:k-r.right-u-8,left:r.left-u-8},L={top:"bottom",bottom:"top",left:"right",right:"left"},o=v;p[o]<(o==="top"||o==="bottom"?h:m)&&p[L[o]]>p[o]&&(o=L[o]),(o==="left"||o==="right")&&p[o]<m&&(o=p.top>=h||p.top>=p.bottom?"top":"bottom");let x=getComputedStyle(y).direction==="rtl",b=(o==="top"||o==="bottom")&&x&&w!=="center"?w==="start"?"end":"start":w,a,s;o==="top"||o==="bottom"?(a=o==="bottom"?r.bottom+u:r.top-u-h,s=b==="start"?r.left:b==="end"?r.right-m:r.left+r.width/2-m/2,s=Math.min(Math.max(8,s),k-8-m)):(s=o==="right"?r.right+u:r.left-u-m,a=b==="start"?r.top:b==="end"?r.bottom-h:r.top+r.height/2-h/2,a=Math.min(Math.max(8,a),Math.max(8,T-8-h))),i.style.top=`${Math.round(a)}px`,i.style.left=`${Math.round(s)}px`,i.dataset.side=o}var G=`
/* Colors and motion as variables \u2013 override them on .ui-tip (see Theming in the docs) */
.ui-tip {
  --ui-tip-bg: #171717;
  --ui-tip-ink: #ffffff;
  --ui-tip-muted: rgba(255, 255, 255, 0.72);
  --ui-tip-key: rgba(255, 255, 255, 0.14);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.32), 0 2px 6px -2px rgba(0, 0, 0, 0.12);
  --ui-tip-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer \u2013 it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 5px 9px;
  border: 0;
  border-radius: var(--aui-radius-sm, 8px);
  background: var(--ui-tip-bg);
  box-shadow: var(--ui-tip-shadow);
  color: var(--ui-tip-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  letter-spacing: -0.005em;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tip-in 160ms var(--ui-tip-ease) both;
}
.ui-tip::backdrop { display: none; }
.ui-tip__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: a small key chip, never broken across lines */
.ui-tip__keys {
  flex: none;
  align-self: center;
  margin: 0 -3px 0 0;
  padding: 0 5px;
  border-radius: 4px;
  background: var(--ui-tip-key);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tip-muted);
  white-space: nowrap;
}

/* It drifts in 3px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tip[data-side="bottom"] { animation-name: ui-tip-in-down; }
.ui-tip[data-side="left"] { animation-name: ui-tip-in-left; }
.ui-tip[data-side="right"] { animation-name: ui-tip-in-right; }
.ui-tip[data-instant] { animation: none; }
@keyframes ui-tip-in { from { opacity: 0; transform: translateY(3px); } }
@keyframes ui-tip-in-down { from { opacity: 0; transform: translateY(-3px); } }
@keyframes ui-tip-in-left { from { opacity: 0; transform: translateX(3px); } }
@keyframes ui-tip-in-right { from { opacity: 0; transform: translateX(-3px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tip { padding: 6px 10px; font-size: 13.5px; line-height: 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tip { animation: none; }
}

/* Dark mode: a light label \u2013 follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tip {
  --ui-tip-bg: #fafafa;
  --ui-tip-ink: #171717;
  --ui-tip-muted: rgba(0, 0, 0, 0.6);
  --ui-tip-key: rgba(0, 0, 0, 0.07);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.06);
  color-scheme: dark;
}
`;export{Q as Tooltip};
