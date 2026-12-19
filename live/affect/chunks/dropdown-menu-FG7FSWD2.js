"use client";import{a as V}from"./chunk-FYSIQCEG.js";import{b as K,c as F}from"./chunk-GPAYZRJL.js";var d=K(V()),a=K(F());function ie({trigger:n,items:o,align:y="start",side:_="bottom",title:c,header:N,open:x,defaultOpen:w=!1,onOpenChange:p,menuClassName:u,width:v,empty:k="Nothing here yet",className:r,"aria-label":l}){let h=(0,d.useId)(),m=`${h}-trigger`,M=`${h}-menu`,L=`${h}-title`,[C,B]=(0,d.useState)(w),f=x??C,H=(0,d.useRef)(null),D=(0,d.useRef)(null),S=(0,d.useRef)("first"),$=(0,d.useRef)(!f);f||($.current=!0);let O=(0,d.useRef)(m),z=Array.isArray(o)?o.filter(Boolean):[],P=t=>{t!==f&&(x===void 0&&B(t),p?.(t))},e=()=>Q(H.current,D.current),i=t=>{t==="now"&&e()?.focus({preventScroll:!0}),P(!1),t===!0&&X(e())},s=t=>{S.current=t?.detail?"menu":"first",P(!f)};(0,d.useEffect)(()=>{let t=e();t&&(t.id||(t.id=m),t.hasAttribute("aria-haspopup")||t.setAttribute("aria-haspopup","menu"),O.current=t.id)},[]),(0,d.useLayoutEffect)(()=>{let t=D.current;if(!f||!t)return;W(t);let g=()=>H.current&&j(t,H.current.getBoundingClientRect(),_,y,6);g(),window.addEventListener("resize",g),window.addEventListener("scroll",g,!0);let I=typeof ResizeObserver>"u"?null:new ResizeObserver(g);return I?.observe(t),()=>{window.removeEventListener("resize",g),window.removeEventListener("scroll",g,!0),I?.disconnect(),U(t)}},[f,_,y]),(0,d.useEffect)(()=>{if(!f)return;let t=D.current?.querySelector(":scope > .ui-dm__list"),g=S.current;if(!t||!$.current)return;if(g==="menu")return t.focus({preventScroll:!0});let I=A(t),Y=I.find(G=>G.getAttribute("aria-checked")==="true");R((g==="last"?I[I.length-1]:Y??I[0])??t)},[f]),(0,d.useEffect)(()=>{if(!f)return;let t=g=>{H.current?.contains(g.target)||i(!1)};return document.addEventListener("pointerdown",t,!0),()=>document.removeEventListener("pointerdown",t,!0)});let E=t=>{f||t.key!=="ArrowDown"&&t.key!=="ArrowUp"||D.current?.contains(t.target)||(t.preventDefault(),S.current=t.key==="ArrowUp"?"last":"first",P(!0))},T=t=>{let g=t.relatedTarget;f&&g&&!H.current?.contains(g)&&i(!1)},b={id:m,"aria-haspopup":"menu","aria-expanded":f,"aria-controls":f?M:void 0,onClick:s};return(0,a.jsxs)("span",{ref:H,className:["ui-dm",r].filter(Boolean).join(" "),onKeyDown:E,onBlur:T,children:[(0,a.jsx)("style",{href:"ui-dropdown-menu",precedence:"default",children:oe}),n({open:f,toggle:s,triggerProps:b}),f&&(0,a.jsxs)("div",{ref:D,className:["ui-dm__panel",u].filter(Boolean).join(" "),popover:"manual","data-side":_,"data-align":y,style:v!=null?{width:v,maxWidth:"calc(100vw - 16px)"}:void 0,children:[N,c&&(0,a.jsx)("span",{className:"ui-dm__title",id:L,children:c}),(0,a.jsx)(q,{id:M,items:z,empty:k,labelledBy:c?L:l?void 0:O.current,label:c?void 0:l,onPick:()=>i(!0),onClose:i})]})]})}function q({id:n,items:o,empty:y,labelledBy:_,label:c,onPick:N,onClose:x,onBack:w}){let p=(0,d.useId)(),u=(0,d.useRef)(null),[v,k]=(0,d.useState)(null),[r,l]=(0,d.useState)(null),h=(0,d.useRef)(0),m=(0,d.useRef)(null),M=(0,d.useRef)({text:"",at:0});(0,d.useEffect)(()=>()=>window.clearTimeout(h.current),[]);let L=()=>{window.clearTimeout(h.current),m.current=null},C=(e,i,s)=>{window.clearTimeout(h.current),m.current=s,h.current=window.setTimeout(()=>{m.current=null,e()},i)},B=e=>u.current?.querySelector(`:scope > [data-index="${e}"]`)??null,f=(e,i)=>{L(),l(s=>s?.index===e?i?{index:e,focus:i}:s:{index:e,focus:i}),i&&r?.index===e&&R(A(document.getElementById(`${p}-sub`)?.querySelector(".ui-dm__list")??null)[0])},H=()=>{let e=r?.index;l(null),e!=null&&R(B(e))},D=(e,i)=>{let s=o[e];if(!(!s||s.disabled)){if(s.submenu){!i&&r?.index===e&&!r.focus?l(null):f(e,i);return}s.onSelect?.(),s.keepOpen||N()}},S=e=>{let i=Date.now();M.current.text=i-M.current.at>700?e:M.current.text+e,M.current.at=i;let s=M.current.text.toLowerCase(),E=A(u.current),T=E.indexOf(document.activeElement),b=s.length===1?T+1:Math.max(T,0);for(let t=0;t<E.length;t++){let g=E[(b+t)%E.length];if((o[Number(g.dataset.index)]?.label??"").toLowerCase().startsWith(s))return R(g)}},$=e=>{let i=A(u.current),s=i.indexOf(document.activeElement),E=s>=0?Number(i[s].dataset.index):-1,T=E>=0?o[E]:void 0,b=()=>{e.preventDefault(),e.stopPropagation()},t=g=>{b(),r&&l(null),i.length&&R(i[(g+i.length)%i.length])};switch(e.key){case"ArrowDown":return t(s+1);case"ArrowUp":return t(s<0?-1:s-1);case"Home":case"PageUp":return t(0);case"End":case"PageDown":return t(-1);case"ArrowRight":T?.submenu&&(b(),f(E,!0));return;case"ArrowLeft":w&&(b(),w());return;case"Escape":return b(),w?w():x("now");case"Enter":case" ":return b(),e.key===" "&&Date.now()-M.current.at<700?S(" "):D(E,!0);case"Tab":return x("now");default:e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(b(),S(e.key))}},O=e=>{let i=e.target;if(i===u.current||i.parentElement!==u.current)return k(null);k({top:i.offsetTop,height:i.offsetHeight,danger:i.hasAttribute("data-danger")})},z=e=>{let i=e.relatedTarget;(!i||i.parentElement!==u.current)&&k(null)},P=r?o[r.index]?.submenu:void 0;return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{ref:u,id:n,className:"ui-dm__list",role:"menu","aria-orientation":"vertical","aria-labelledby":_,"aria-label":c,tabIndex:-1,onKeyDown:$,onFocus:O,onBlur:z,onPointerLeave:()=>{L(),u.current?.contains(document.activeElement)&&document.activeElement!==u.current&&u.current?.focus({preventScroll:!0})},children:[v&&(0,a.jsx)("span",{className:"ui-dm__glow","aria-hidden":"true","data-danger":v.danger||void 0,style:{transform:`translateY(${v.top}px)`,height:v.height}}),o.length===0&&(0,a.jsx)("span",{className:"ui-dm__empty",children:y}),o.map((e,i)=>{let s=e.checked!==void 0&&!e.submenu,E=s?e.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",T=r?.index===i;return(0,a.jsxs)(d.Fragment,{children:[e.divider&&i>0&&(0,a.jsx)("span",{className:"ui-dm__sep",role:"separator"}),(0,a.jsxs)("div",{className:"ui-dm__item",role:E,tabIndex:-1,"data-index":i,"aria-checked":s?!!e.checked:void 0,"aria-disabled":e.disabled||void 0,"aria-haspopup":e.submenu?"menu":void 0,"aria-expanded":e.submenu?T:void 0,"aria-controls":e.submenu&&T?`${p}-sub-list`:void 0,"data-danger":e.danger||void 0,"data-rich":e.description?"":void 0,"data-open":T||void 0,onPointerDown:b=>b.preventDefault(),onPointerMove:b=>{let t=b.currentTarget;if(e.disabled){document.activeElement!==u.current&&u.current?.focus({preventScroll:!0});return}document.activeElement!==t&&t.focus({preventScroll:!0}),e.submenu?T?L():m.current!==i&&C(()=>f(i,!1),90,i):r?m.current!==-1&&C(()=>l(null),220,-1):L()},onClick:b=>D(i,b.detail===0),children:[(e.logo||e.icon)&&(0,a.jsx)("span",{className:"ui-dm__icon","data-logo":e.logo?"":void 0,"aria-hidden":"true",children:e.logo??(0,a.jsx)(ee,{icon:e.icon})}),(0,a.jsxs)("span",{className:"ui-dm__label",children:[(0,a.jsx)("span",{className:"ui-dm__text",title:e.label,children:e.label}),e.description&&(0,a.jsx)("span",{className:"ui-dm__desc",title:e.description,children:e.description})]}),e.shortcut&&(0,a.jsx)("kbd",{className:"ui-dm__kbd",children:e.shortcut}),e.submenu&&(0,a.jsx)("span",{className:"ui-dm__more","aria-hidden":"true",children:(0,a.jsx)(te,{})}),s&&(0,a.jsx)("span",{className:"ui-dm__check","aria-hidden":"true",children:e.checked&&(0,a.jsx)(ne,{})})]})]},`${i}-${e.label}`)})]}),r&&P&&(0,a.jsx)(J,{id:`${p}-sub`,listId:`${p}-sub-list`,row:()=>B(r.index),items:P,focus:r.focus,label:o[r.index]?.label,onEnter:()=>L(),onBack:H,onPick:N,onClose:x})]})}function J({id:n,listId:o,row:y,items:_,focus:c,label:N,onEnter:x,onBack:w,onPick:p,onClose:u}){let v=(0,d.useRef)(null);return(0,d.useLayoutEffect)(()=>{let k=v.current;if(!k)return;W(k);let r=()=>{let l=y()?.getBoundingClientRect();l&&j(k,new DOMRect(l.left-4,l.top-4,l.width+8,l.height+8),"right","start",4)};return r(),window.addEventListener("resize",r),window.addEventListener("scroll",r,!0),()=>{window.removeEventListener("resize",r),window.removeEventListener("scroll",r,!0),U(k)}},[]),(0,d.useEffect)(()=>{c&&R(A(v.current?.querySelector(".ui-dm__list")??null)[0])},[c]),(0,a.jsx)("div",{ref:v,id:n,className:"ui-dm__panel","data-sub":"",popover:"manual",onPointerEnter:x,children:(0,a.jsx)(q,{id:o,items:_,label:N,onPick:p,onClose:u,onBack:w})})}var A=n=>n?[...n.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function R(n){n&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}function Q(n,o){if(!n)return null;let y=n.querySelectorAll("button, [href], input, [tabindex]");for(let _ of y)if(!o?.contains(_))return _;return null}var X=n=>window.setTimeout(()=>{let o=document.activeElement;n?.isConnected&&(!o||o===document.body)&&n.focus({preventScroll:!0})});function W(n){"showPopover"in n&&!n.matches(":popover-open")&&n.showPopover()}function U(n){"hidePopover"in n&&n.isConnected&&n.matches(":popover-open")&&n.hidePopover()}function j(n,o,y,_,c){n.style.setProperty("--ui-dm-trigger-w",`${Math.round(o.width)}px`);let x=document.documentElement.clientWidth||window.innerWidth,w=window.innerHeight;n.style.maxHeight="";let p=n.offsetWidth,u=n.offsetHeight,v={bottom:w-o.bottom-c-8,top:o.top-c-8,right:x-o.right-c-8,left:o.left-c-8},k={top:"bottom",bottom:"top",left:"right",right:"left"},r=y,l=_,h,m,M=r==="top"||r==="bottom";if(v[r]<(M?u:p)&&v[k[r]]>v[r]&&(r=k[r]),!M&&v[r]<p)r="bottom",h=o.bottom-2,m=Math.min(Math.max(8,o.left+16),x-8-p),n.style.maxHeight=`${Math.max(120,w-h-8)}px`;else if(r==="top"||r==="bottom"){let L=Math.min(u,Math.max(120,v[r]));h=r==="bottom"?o.bottom+c:o.top-c-L,m=l==="start"?o.left:o.right-p,l==="start"&&m+p>x-8&&o.right-p>=8?(l="end",m=o.right-p):l==="end"&&m<8&&o.left+p<=x-8&&(l="start",m=o.left),m=Math.min(Math.max(8,m),x-8-p),u>L&&(n.style.maxHeight=`${L}px`)}else m=r==="right"?o.right+c:o.left-c-p,h=l==="start"?o.top:o.bottom-u,h+u>w-8&&(h=Math.max(8,w-8-u)),h<8&&(h=8),u>w-16&&(n.style.maxHeight=`${w-16}px`);n.style.top=`${Math.round(h)}px`,n.style.left=`${Math.round(m)}px`,n.dataset.side=r,n.dataset.align=l}var Z=n=>Array.isArray(n)&&n.length>0&&n.every(o=>Array.isArray(o)&&typeof o[0]=="string");function ee({icon:n}){return Z(n)?(0,a.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:n.map(([o,{key:y,..._}],c)=>(0,d.createElement)(o,{..._,key:String(y??c)}))}):(0,a.jsx)(a.Fragment,{children:n})}function te(){return(0,a.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,a.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function ne(){return(0,a.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,a.jsx)("path",{className:"ui-dm__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var oe=`
/* Colors and motion as variables \u2013 override them on .ui-dm (see Theming in the docs) */
.ui-dm {
  --ui-dm-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dm-ink: var(--aui-ink, #171717);
  --ui-dm-text: var(--aui-ink, #262626);
  --ui-dm-icon: var(--aui-muted, #8f8f8f);
  --ui-dm-faint: var(--aui-placeholder, #a3a3a3);
  --ui-dm-line: var(--aui-border, #ececec);
  --ui-dm-glow: #f4f4f5;
  --ui-dm-danger: var(--aui-danger, #d92d20);
  --ui-dm-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-dm-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dm-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  --ui-dm-row-radius: calc(var(--aui-radius-sm, 5px) + 4px);

  position: relative;
  display: inline-flex;
  min-width: 0;
}

/* The menu: a white card in the top layer, a 1px edge and a deeper drop */
.ui-dm__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 180px;
  /* Fits its content up to 320px \u2013 long items shorten with \u2026 (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: var(--ui-dm-radius);
  background: var(--ui-dm-surface);
  box-shadow: var(--ui-dm-shadow);
  color: var(--ui-dm-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-dm-in 220ms var(--ui-dm-ease) both;
}
.ui-dm__panel::backdrop { display: none; }
.ui-dm__panel[data-align="end"] { transform-origin: top right; }
.ui-dm__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-dm-in-up; }
.ui-dm__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-dm__panel[data-side="right"] { transform-origin: top left; animation-name: ui-dm-in-side; animation-duration: 160ms; }
.ui-dm__panel[data-side="left"] { transform-origin: top right; animation-name: ui-dm-in-side; animation-duration: 160ms; }

.ui-dm__title { display: block; flex: none; padding: 7px 10px 5px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-dm-icon); }

/* The rows; a long menu scrolls inside the card */
.ui-dm__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-dm__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-dm__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-dm-row-radius);
  background: var(--ui-dm-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-dm-ease), height 180ms var(--ui-dm-ease), background-color 120ms ease;
}
.ui-dm__glow[data-danger] { background: var(--ui-dm-danger-glow); }

.ui-dm__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  padding: 0 10px;
  border-radius: var(--ui-dm-row-radius);
  color: var(--ui-dm-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-dm__item[data-rich] { min-height: 46px; padding: 7px 10px; }
.ui-dm__item:focus { outline: none; color: var(--ui-dm-ink); }
.ui-dm__item:focus-visible { outline: 2px solid var(--ui-dm-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-dm__item[data-open] { color: var(--ui-dm-ink); }
.ui-dm__item[data-open]:not(:focus) { background: var(--ui-dm-glow); }
.ui-dm__item[aria-checked="true"] { color: var(--ui-dm-ink); font-weight: 500; }
.ui-dm__item[data-danger], .ui-dm__item[data-danger]:focus { color: var(--ui-dm-danger); }
.ui-dm__item[aria-disabled="true"] { color: var(--ui-dm-faint); cursor: default; }

.ui-dm__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dm-icon); transition: color 120ms ease; }
.ui-dm__icon > svg { display: block; width: 16px; height: 16px; }
.ui-dm__icon[data-logo] > svg, .ui-dm__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-dm__item:focus .ui-dm__icon:not([data-logo]), .ui-dm__item[data-open] .ui-dm__icon:not([data-logo]) { color: var(--ui-dm-ink); }
.ui-dm__item[data-danger] .ui-dm__icon { color: var(--ui-dm-danger); }
.ui-dm__item[aria-disabled="true"] .ui-dm__icon { opacity: 0.5; color: var(--ui-dm-icon); }

/* Long names stay on one line \u2013 the full name on hover */
.ui-dm__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-dm__text, .ui-dm__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-dm__desc { font-size: 12.5px; line-height: 17px; font-weight: 400; color: var(--ui-dm-icon); }

.ui-dm__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-dm-faint); }
.ui-dm__more, .ui-dm__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-dm__more { color: var(--ui-dm-faint); }
.ui-dm__check { color: var(--ui-dm-ink); }
.ui-dm__more > svg, .ui-dm__check > svg { display: block; width: 14px; height: 14px; }
.ui-dm__tick { stroke-dasharray: 1; animation: ui-dm-draw 280ms 40ms var(--ui-dm-ease) both; }

.ui-dm__sep { display: block; height: 1px; margin: 5px 4px; background: var(--ui-dm-line); }
.ui-dm__empty { display: block; padding: 6px 8px; color: var(--ui-dm-faint); }

@keyframes ui-dm-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-dm-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-dm-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dm-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-dm__item { min-height: 40px; }
  .ui-dm__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dm__panel, .ui-dm__tick { animation-duration: 1ms; }
  .ui-dm__glow, .ui-dm__item, .ui-dm__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dm {
  --ui-dm-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-dm-ink: var(--aui-ink, #ededed);
  --ui-dm-text: var(--aui-ink, #e4e4e7);
  --ui-dm-icon: var(--aui-muted, #8b8b92);
  --ui-dm-faint: var(--aui-placeholder, #5c5c63);
  --ui-dm-line: var(--aui-border, #2a2a2e);
  --ui-dm-glow: #26262a;
  --ui-dm-danger: var(--aui-danger, #ff8a7a);
  --ui-dm-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-dm-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-dm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{ie as DropdownMenu};
