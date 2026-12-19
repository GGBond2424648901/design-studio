"use client";import{a as H}from"./chunk-FYSIQCEG.js";import{b as k,c as M}from"./chunk-GPAYZRJL.js";var a=k(H()),r=k(M());function $({items:t,separator:n="chevron",maxItems:i=4,className:d,"aria-label":b="Breadcrumb",ref:f,...h}){let m=(0,a.useRef)(null),u=t.length,g=u>Math.max(2,i)?u-Math.max(2,i):0,[e,o]=(0,a.useState)(0),[,c]=(0,a.useState)(0),l=t.map(s=>s.label).join("\0")+`|${i}`,[y,L]=(0,a.useState)(l);y!==l&&(L(l),o(0));let _=Math.min(Math.max(0,u-2),g+e),T=t.slice(1,1+_);if((0,a.useLayoutEffect)(()=>{let s=m.current;!s||_>=u-2||I(s)>s.clientWidth+1&&o(p=>p+1)}),(0,a.useEffect)(()=>{let s=m.current;if(!s||typeof ResizeObserver>"u")return;let p=s.clientWidth,x=new ResizeObserver(()=>{Math.abs(s.clientWidth-p)<1||(p=s.clientWidth,o(0),c(p))});return x.observe(s),()=>x.disconnect()},[u===0]),u===0)return null;let E=s=>(0,r.jsx)("li",{className:"ui-bcr__sep",role:"presentation","aria-hidden":"true",children:n==="slash"?"/":n==="chevron"?(0,r.jsx)(W,{}):n},s),v=[];return t.forEach((s,p)=>{if(p>0&&p<=_){p===1&&(v.push(E("s-more")),v.push((0,r.jsx)("li",{className:"ui-bcr__item",children:(0,r.jsx)(P,{items:T})},"more")));return}p>0&&v.push(E(`s-${p}`));let x=p===u-1;v.push((0,r.jsx)("li",{className:"ui-bcr__item","data-current":x||void 0,children:(0,r.jsx)(N,{item:s,current:x})},`${p}-${s.label}`))}),(0,r.jsxs)("nav",{...h,ref:f,"aria-label":b,className:["ui-bcr",d].filter(Boolean).join(" "),"data-tight":_>=u-2&&u>2?"":void 0,children:[(0,r.jsx)("style",{href:"ui-breadcrumb",precedence:"default",children:D}),(0,r.jsx)("ol",{ref:m,className:"ui-bcr__list",children:v})]})}function N({item:t,current:n}){let i=(0,r.jsxs)(r.Fragment,{children:[t.icon!=null&&(0,r.jsx)("span",{className:"ui-bcr__icon","aria-hidden":"true",children:(0,r.jsx)(C,{icon:t.icon})}),(0,r.jsx)("span",{className:"ui-bcr__label","data-label":"",dir:"auto",children:t.label})]});return n?(0,r.jsx)("span",{className:"ui-bcr__current","aria-current":"page",onPointerEnter:w(t.label),children:i}):t.href?(0,r.jsx)("a",{className:"ui-bcr__link",href:t.href,onClick:t.onClick,onPointerEnter:w(t.label),children:i}):t.onClick?(0,r.jsx)("button",{type:"button",className:"ui-bcr__link",onClick:t.onClick,onPointerEnter:w(t.label),children:i}):(0,r.jsx)("span",{className:"ui-bcr__link","data-static":"",onPointerEnter:w(t.label),children:i})}var w=t=>n=>{let i=n.currentTarget.querySelector("[data-label]");i&&(i.scrollWidth>i.clientWidth+1?n.currentTarget.title=t:n.currentTarget.removeAttribute("title"))};function I(t){let n=0;for(let i of Array.from(t.children)){let d=i.querySelector("[data-label]"),b=i.getBoundingClientRect().width;n+=d?b-d.getBoundingClientRect().width+Math.min(d.scrollWidth,B):b}return n}var B=200;function P({items:t}){let n=(0,a.useId)(),[i,d]=(0,a.useState)(!1),b=(0,a.useRef)(null),f=(0,a.useRef)(null),h=()=>Array.from(f.current?.querySelectorAll("[role='menuitem']")??[]),m=e=>{d(!1),e&&b.current?.focus({preventScroll:!0})};(0,a.useLayoutEffect)(()=>{let e=f.current,o=b.current;if(!i||!e||!o)return;"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover();let c=()=>S(e,o.getBoundingClientRect());return c(),h()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",c),window.addEventListener("scroll",c,!0),()=>{window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0),"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}},[i]),(0,a.useEffect)(()=>{if(!i)return;let e=o=>{let c=o.target;!f.current?.contains(c)&&!b.current?.contains(c)&&d(!1)};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[i]);let u=e=>{let o=h(),c=o.indexOf(document.activeElement),l=y=>o[(y+o.length)%o.length]?.focus();if(e.key==="ArrowDown")l(c+1);else if(e.key==="ArrowUp")l(c-1);else if(e.key==="Home")l(0);else if(e.key==="End")l(o.length-1);else if(e.key==="Escape")m(!0);else return e.key==="Tab"?d(!1):void 0;e.preventDefault(),e.stopPropagation()},g=e=>o=>{e.onClick?.(o),m(!e.href)};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("button",{ref:b,type:"button",className:"ui-bcr__more","aria-label":t.length===1?"Show 1 more crumb":`Show ${t.length} more crumbs`,"aria-haspopup":"menu","aria-expanded":i,"aria-controls":i?`${n}-menu`:void 0,title:t.map(e=>e.label).join(" / "),onClick:()=>d(e=>!e),onKeyDown:e=>{e.key==="ArrowDown"&&!i&&(e.preventDefault(),d(!0))},children:(0,r.jsx)(A,{})}),i&&(0,r.jsx)("div",{ref:f,id:`${n}-menu`,className:"ui-bcr__menu",role:"menu","aria-label":"More crumbs",popover:"manual",onKeyDown:u,children:t.map((e,o)=>{let c=(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{className:"ui-bcr__menu-icon","aria-hidden":"true",children:e.icon!=null?(0,r.jsx)(C,{icon:e.icon}):(0,r.jsx)(z,{})}),(0,r.jsx)("span",{className:"ui-bcr__menu-label",dir:"auto",children:e.label})]}),l={"--depth":Math.min(o,3)};return e.href?(0,r.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:l,href:e.href,title:e.label,onClick:g(e),children:c},o):(0,r.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcr__menu-item",style:l,title:e.label,"aria-disabled":e.onClick?void 0:!0,onClick:e.onClick?g(e):void 0,children:c},o)})})]})}function S(t,n){let b=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight;t.style.maxHeight="";let h=t.offsetWidth,m=t.offsetHeight,u=f-n.bottom-6-8,g=n.top-6-8,e=u>=m||u>=g,o=Math.max(120,Math.min(m,e?u:g)),l=getComputedStyle(t).direction==="rtl"?n.right-h:n.left-4;l=Math.min(Math.max(8,l),b-8-h),t.style.top=`${Math.round(e?n.bottom+6:n.top-6-o)}px`,t.style.left=`${Math.round(l)}px`,m>o&&(t.style.maxHeight=`${o}px`),t.dataset.side=e?"bottom":"top"}var R=t=>Array.isArray(t)&&t.length>0&&t.every(n=>Array.isArray(n)&&typeof n[0]=="string");function C({icon:t}){return R(t)?(0,r.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:t.map(([n,{key:i,...d}],b)=>(0,a.createElement)(n,{...d,key:String(i??b)}))}):(0,r.jsx)(r.Fragment,{children:t})}function W(){return(0,r.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,r.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function A(){return(0,r.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,r.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function z(){return(0,r.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,r.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,r.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var D=`
/* Colors as variables \u2013 override them on .ui-bcr (see Theming in the docs) */
.ui-bcr {
  --ui-bcr-ink: var(--aui-ink, #171717);
  --ui-bcr-muted: var(--aui-muted, #737373);
  --ui-bcr-faint: var(--aui-placeholder, #c4c4c4);
  --ui-bcr-wash: #f0f0f0;
  --ui-bcr-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-bcr-text: var(--aui-ink, #262626);
  --ui-bcr-icon: var(--aui-muted, #8f8f8f);
  --ui-bcr-glow: #f4f4f5;
  --ui-bcr-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-bcr-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-bcr-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-bcr-radius: calc(var(--aui-radius-sm, 5px) + 1px);

  display: block;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-bcr-muted);
  -webkit-font-smoothing: antialiased;
}
.ui-bcr *, .ui-bcr *::before, .ui-bcr *::after { box-sizing: border-box; }

/* One line; the crumbs shorten before anything wraps */
.ui-bcr__list {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  white-space: nowrap;
}
/* The other crumbs keep their names (each capped at 200px, and folded into \u2026 when the row is short); only the
   current page shortens to fit */
.ui-bcr__item { display: flex; flex: none; align-items: center; min-width: 0; }
.ui-bcr__item[data-current] { flex: 0 1 auto; }

.ui-bcr__sep {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 20px;
  padding: 0 2px;
  color: var(--ui-bcr-faint);
  user-select: none;
}
.ui-bcr__sep > svg { display: block; width: 14px; height: 14px; }
.ui-bcr__sep > svg:dir(rtl) { transform: scaleX(-1); }

/* The links: quiet text that turns to ink on hover */
.ui-bcr__link,
.ui-bcr__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcr-radius);
  background: none;
  font: inherit;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.ui-bcr__link { cursor: pointer; transition: color 120ms ease; }
.ui-bcr__link[data-static] { cursor: default; }
.ui-bcr__link:not([data-static]):hover { color: var(--ui-bcr-ink); }
.ui-bcr__link:focus-visible,
.ui-bcr__more:focus-visible { outline: 2px solid var(--ui-bcr-focus); outline-offset: 2px; }
.ui-bcr__current { font-weight: 500; color: var(--ui-bcr-ink); cursor: default; animation: ui-bcr-in 260ms var(--ui-bcr-ease) both; }

/* Long names shorten with \u2026 \u2013 the full one on hover */
.ui-bcr__label { min-width: 0; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-bcr__current .ui-bcr__label { max-width: none; }
.ui-bcr__icon { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-bcr__icon > svg, .ui-bcr__icon > img { display: block; width: 14px; height: 14px; }

/* The \u2026 for the folded crumbs */
.ui-bcr__more {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcr-radius);
  background: none;
  color: var(--ui-bcr-muted);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcr__more:hover, .ui-bcr__more[aria-expanded="true"] { background: var(--ui-bcr-wash); color: var(--ui-bcr-ink); }
.ui-bcr__more > svg { display: block; width: 16px; height: 16px; }

/* The menu with the folded crumbs: the Dropdown Menu's card in the top layer */
.ui-bcr__menu {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  box-sizing: border-box;
  min-width: 180px;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-bcr-surface);
  box-shadow: var(--ui-bcr-shadow);
  color: var(--ui-bcr-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-bcr-menu 220ms var(--ui-bcr-ease) both;
}
.ui-bcr__menu::backdrop { display: none; }
.ui-bcr__menu[data-side="top"] { transform-origin: bottom left; animation-name: ui-bcr-menu-up; }
.ui-bcr__menu-item {
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  margin: 0;
  padding: 0 10px 0 calc(10px + var(--depth, 0) * 12px);
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 5px) + 4px);
  background: none;
  font: inherit;
  color: inherit;
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcr__menu-item:hover:not([aria-disabled]), .ui-bcr__menu-item:focus { background: var(--ui-bcr-glow); color: var(--ui-bcr-ink); outline: none; }
.ui-bcr__menu-item:focus-visible { outline: 2px solid var(--ui-bcr-focus); outline-offset: -2px; }
.ui-bcr__menu-item[aria-disabled] { cursor: default; }
.ui-bcr__menu-icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-bcr-icon); }
.ui-bcr__menu-icon > svg, .ui-bcr__menu-icon > img { display: block; width: 16px; height: 16px; }
.ui-bcr__menu-icon > svg:dir(rtl) { transform: scaleX(-1); }
.ui-bcr__menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

@keyframes ui-bcr-in { from { opacity: 0; transform: translateX(-4px); } }
@keyframes ui-bcr-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-bcr-menu-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: crumbs and rows a finger can hit, without moving the text */
@media (pointer: coarse) {
  .ui-bcr__link:not([data-static]) { position: relative; }
  .ui-bcr__link:not([data-static])::after { content: ""; position: absolute; inset: -10px -4px; }
  .ui-bcr__more::after { content: ""; position: absolute; inset: -8px -6px; }
  .ui-bcr__menu-item { min-height: 42px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-bcr__current, .ui-bcr__menu { animation: none; }
  .ui-bcr__link, .ui-bcr__more, .ui-bcr__menu-item { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bcr {
  --ui-bcr-ink: var(--aui-ink, #ededed);
  --ui-bcr-muted: var(--aui-muted, #8f8f8f);
  --ui-bcr-faint: var(--aui-placeholder, #52525b);
  --ui-bcr-wash: rgba(255, 255, 255, 0.06);
  --ui-bcr-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-bcr-text: var(--aui-ink, #e4e4e7);
  --ui-bcr-icon: var(--aui-muted, #8b8b92);
  --ui-bcr-glow: #26262a;
  --ui-bcr-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-bcr-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{$ as Breadcrumb};
