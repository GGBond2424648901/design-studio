"use client";import{a as V}from"./chunk-FYSIQCEG.js";import{b as K,c as F}from"./chunk-GPAYZRJL.js";var c=K(V()),r=K(F()),X=500,j=10,G=n=>n.key==="ContextMenu"||n.shiftKey&&n.key==="F10",J='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',O=n=>!!n?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function ae({children:n,items:o,title:L,"aria-label":E="Actions",disabled:h,onOpenChange:T,width:y,menuClassName:v}){let x=(0,c.useId)(),u=(0,c.useRef)(null),[f,b]=(0,c.useState)(null),t=(0,c.useRef)(0),l=(0,c.useRef)(0),p=(0,c.useRef)(null),m=(0,c.useRef)(T);m.current=T;let w=a=>{let s=typeof o=="function"?o(a):o;return Array.isArray(s)?s.filter(Boolean):[]},_=(a,s,g,e)=>{if(h||!w(g).length)return!1;let i=document.activeElement,d=u.current,k=g.closest(J),H=i&&d?.contains(i)?i:k&&d?.contains(k)?k:d&&d.tabIndex>=0?d:null;return b({x:a,y:s,target:g,back:H,keyboard:e,n:++t.current}),m.current?.(!0,g),!0},I=a=>{let s=f?.back??null;a==="now"&&s?.focus({preventScroll:!0}),b(null),m.current?.(!1,null),a===!0&&ee(s)};(0,c.useEffect)(()=>()=>window.clearTimeout(p.current?.timer),[]);let D=()=>{window.clearTimeout(p.current?.timer),p.current=null};if(!(0,c.isValidElement)(n))return(0,r.jsx)(r.Fragment,{children:n});let R=n.props,A=(a,s)=>R[a]?.(s),P=(a,s)=>g=>{A(a,g),g.defaultPrevented||s(g)},B=(0,c.cloneElement)(n,{ref:a=>{u.current=a;let s=R.ref;typeof s=="function"?s(a):s&&(s.current=a)},style:h?R.style:{WebkitTouchCallout:"none",...R.style},onContextMenu:P("onContextMenu",a=>{if(Date.now()-l.current<600)return a.preventDefault();let s=a.target;if(h||O(s))return;let g=!!p.current;D(),_(a.clientX,a.clientY,s,!1)&&(a.preventDefault(),g&&(l.current=Date.now()))}),onKeyDown:P("onKeyDown",a=>{if(!G(a)||h)return;let s=a.target;if(O(s))return;let g=s.getBoundingClientRect(),i=getComputedStyle(s).direction==="rtl"?g.right-Math.min(12,g.width/2):g.left+Math.min(12,g.width/2);_(i,g.top+Math.min(g.height,26),s,!0)&&(a.preventDefault(),l.current=Date.now())}),onPointerDown:P("onPointerDown",a=>{if(D(),a.pointerType!=="touch"||h||O(a.target))return;let s=a.target,{clientX:g,clientY:e}=a;p.current={x:g,y:e,timer:window.setTimeout(()=>{p.current=null,_(g,e,s,!1)&&(l.current=Date.now())},X)}}),onPointerMove:P("onPointerMove",a=>{let s=p.current;s&&Math.hypot(a.clientX-s.x,a.clientY-s.y)>j&&D()}),onPointerUp:P("onPointerUp",D),onPointerCancel:P("onPointerCancel",D),onClickCapture:a=>{Date.now()-l.current<600&&(a.preventDefault(),a.stopPropagation()),A("onClickCapture",a)}}),$=f?w(f.target):[];return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("style",{href:"ui-context-menu",precedence:"default",children:re}),B,f&&$.length>0&&(0,r.jsx)(Q,{id:`${x}-menu`,at:f,items:$,title:L,label:E,width:y,className:v,onClose:I},f.n)]})}function Q({id:n,at:o,items:L,title:E,label:h,width:T,className:y,onClose:v}){let x=(0,c.useRef)(null),u=(0,c.useRef)(v);u.current=v;let f=`${n}-title`;(0,c.useLayoutEffect)(()=>{let t=x.current;if(!t)return;q(t);let l=getComputedStyle(o.target).direction==="rtl",p=()=>Y(t,new DOMRect(o.x,o.y,0,0),"bottom",l?"end":"start",0);p();let m=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return m?.observe(t),()=>{m?.disconnect(),U(t)}},[]),(0,c.useEffect)(()=>{let t=x.current?.querySelector(":scope > .ui-ctx__list");if(t){if(!o.keyboard)return t.focus({preventScroll:!0});S(N(t)[0]??t)}},[]),(0,c.useEffect)(()=>{let t=w=>w instanceof Node&&!!x.current?.contains(w),l=w=>!t(w.target)&&u.current(!1),p=w=>{let _=w.target;t(_)||(_===document||_ instanceof Node&&_.contains(o.target))&&u.current(!1)},m=()=>u.current(!1);return document.addEventListener("pointerdown",l,!0),window.addEventListener("scroll",p,!0),window.addEventListener("resize",m),window.addEventListener("blur",m),()=>{document.removeEventListener("pointerdown",l,!0),window.removeEventListener("scroll",p,!0),window.removeEventListener("resize",m),window.removeEventListener("blur",m)}},[]);let b=t=>t.stopPropagation();return(0,r.jsxs)("div",{ref:x,className:["ui-ctx","ui-ctx__panel",y].filter(Boolean).join(" "),popover:"manual",style:T!=null?{width:T,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:b,onDoubleClick:b,onPointerDown:b,onMouseDown:b,onContextMenu:t=>{t.preventDefault(),t.stopPropagation()},children:[E&&(0,r.jsx)("span",{className:"ui-ctx__title",id:f,children:E}),(0,r.jsx)(W,{id:n,items:L,labelledBy:E?f:void 0,label:E?void 0:h,onPick:()=>v(!0),onClose:v})]})}function W({id:n,items:o,empty:L,labelledBy:E,label:h,onPick:T,onClose:y,onBack:v}){let x=(0,c.useId)(),u=(0,c.useRef)(null),[f,b]=(0,c.useState)(null),[t,l]=(0,c.useState)(null),p=(0,c.useRef)(0),m=(0,c.useRef)(null),w=(0,c.useRef)({text:"",at:0});(0,c.useEffect)(()=>()=>window.clearTimeout(p.current),[]);let _=()=>{window.clearTimeout(p.current),m.current=null},I=(e,i,d)=>{window.clearTimeout(p.current),m.current=d,p.current=window.setTimeout(()=>{m.current=null,e()},i)},D=e=>u.current?.querySelector(`:scope > [data-index="${e}"]`)??null,R=(e,i)=>{_(),l(d=>d?.index===e?i?{index:e,focus:i}:d:{index:e,focus:i}),i&&t?.index===e&&S(N(document.getElementById(`${x}-sub`)?.querySelector(".ui-ctx__list")??null)[0])},A=()=>{let e=t?.index;l(null),e!=null&&S(D(e))},P=(e,i)=>{let d=o[e];if(!(!d||d.disabled)){if(d.submenu){!i&&t?.index===e&&!t.focus?l(null):R(e,i);return}d.onSelect?.(),d.keepOpen||T()}},B=e=>{let i=Date.now();w.current.text=i-w.current.at>700?e:w.current.text+e,w.current.at=i;let d=w.current.text.toLowerCase(),k=N(u.current),H=k.indexOf(document.activeElement),M=d.length===1?H+1:Math.max(H,0);for(let C=0;C<k.length;C++){let z=k[(M+C)%k.length];if((o[Number(z.dataset.index)]?.label??"").toLowerCase().startsWith(d))return S(z)}},$=e=>{let i=N(u.current),d=i.indexOf(document.activeElement),k=d>=0?Number(i[d].dataset.index):-1,H=k>=0?o[k]:void 0,M=()=>{e.preventDefault(),e.stopPropagation()},C=z=>{M(),t&&l(null),i.length&&S(i[(z+i.length)%i.length])};switch(e.key){case"ArrowDown":return C(d+1);case"ArrowUp":return C(d<0?-1:d-1);case"Home":case"PageUp":return C(0);case"End":case"PageDown":return C(-1);case"ArrowRight":H?.submenu&&(M(),R(k,!0));return;case"ArrowLeft":v&&(M(),v());return;case"Escape":return M(),v?v():y("now");case"Enter":case" ":return M(),e.key===" "&&Date.now()-w.current.at<700?B(" "):P(k,!0);case"Tab":return y("now");default:e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(M(),B(e.key))}},a=e=>{let i=e.target;if(i===u.current||i.parentElement!==u.current)return b(null);b({top:i.offsetTop,height:i.offsetHeight,danger:i.hasAttribute("data-danger")})},s=e=>{let i=e.relatedTarget;(!i||i.parentElement!==u.current)&&b(null)},g=t?o[t.index]?.submenu:void 0;return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{ref:u,id:n,className:"ui-ctx__list",role:"menu","aria-orientation":"vertical","aria-labelledby":E,"aria-label":h,tabIndex:-1,onKeyDown:$,onFocus:a,onBlur:s,onPointerLeave:()=>{_(),u.current?.contains(document.activeElement)&&document.activeElement!==u.current&&u.current?.focus({preventScroll:!0})},children:[f&&(0,r.jsx)("span",{className:"ui-ctx__glow","aria-hidden":"true","data-danger":f.danger||void 0,style:{transform:`translateY(${f.top}px)`,height:f.height}}),o.length===0&&(0,r.jsx)("span",{className:"ui-ctx__empty",children:L}),o.map((e,i)=>{let d=e.checked!==void 0&&!e.submenu,k=d?e.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",H=t?.index===i;return(0,r.jsxs)(c.Fragment,{children:[e.divider&&i>0&&(0,r.jsx)("span",{className:"ui-ctx__sep",role:"separator"}),(0,r.jsxs)("div",{className:"ui-ctx__item",role:k,tabIndex:-1,"data-index":i,"aria-checked":d?!!e.checked:void 0,"aria-disabled":e.disabled||void 0,"aria-haspopup":e.submenu?"menu":void 0,"aria-expanded":e.submenu?H:void 0,"aria-controls":e.submenu&&H?`${x}-sub-list`:void 0,"data-danger":e.danger||void 0,"data-rich":e.description?"":void 0,"data-open":H||void 0,onPointerDown:M=>M.preventDefault(),onPointerMove:M=>{let C=M.currentTarget;if(e.disabled){document.activeElement!==u.current&&u.current?.focus({preventScroll:!0});return}document.activeElement!==C&&C.focus({preventScroll:!0}),e.submenu?H?_():m.current!==i&&I(()=>R(i,!1),90,i):t?m.current!==-1&&I(()=>l(null),220,-1):_()},onClick:M=>P(i,M.detail===0),children:[(e.logo||e.icon)&&(0,r.jsx)("span",{className:"ui-ctx__icon","data-logo":e.logo?"":void 0,"aria-hidden":"true",children:e.logo??(0,r.jsx)(ne,{icon:e.icon})}),(0,r.jsxs)("span",{className:"ui-ctx__label",children:[(0,r.jsx)("span",{className:"ui-ctx__text",title:e.label,children:e.label}),e.description&&(0,r.jsx)("span",{className:"ui-ctx__desc",title:e.description,children:e.description})]}),e.shortcut&&(0,r.jsx)("kbd",{className:"ui-ctx__kbd",children:e.shortcut}),e.submenu&&(0,r.jsx)("span",{className:"ui-ctx__more","aria-hidden":"true",children:(0,r.jsx)(oe,{})}),d&&(0,r.jsx)("span",{className:"ui-ctx__check","aria-hidden":"true",children:e.checked&&(0,r.jsx)(ie,{})})]})]},`${i}-${e.label}`)})]}),t&&g&&(0,r.jsx)(Z,{id:`${x}-sub`,listId:`${x}-sub-list`,row:()=>D(t.index),items:g,focus:t.focus,label:o[t.index]?.label,onEnter:()=>_(),onBack:A,onPick:T,onClose:y})]})}function Z({id:n,listId:o,row:L,items:E,focus:h,label:T,onEnter:y,onBack:v,onPick:x,onClose:u}){let f=(0,c.useRef)(null);return(0,c.useLayoutEffect)(()=>{let b=f.current;if(!b)return;q(b);let t=()=>{let l=L()?.getBoundingClientRect();l&&Y(b,new DOMRect(l.left-4,l.top-4,l.width+8,l.height+8),"right","start",4)};return t(),window.addEventListener("resize",t),window.addEventListener("scroll",t,!0),()=>{window.removeEventListener("resize",t),window.removeEventListener("scroll",t,!0),U(b)}},[]),(0,c.useEffect)(()=>{h&&S(N(f.current?.querySelector(".ui-ctx__list")??null)[0])},[h]),(0,r.jsx)("div",{ref:f,id:n,className:"ui-ctx__panel","data-sub":"",popover:"manual",onPointerEnter:y,children:(0,r.jsx)(W,{id:o,items:E,label:T,onPick:x,onClose:u,onBack:v})})}var N=n=>n?[...n.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function S(n){n&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest"}))}var ee=n=>window.setTimeout(()=>{let o=document.activeElement;n?.isConnected&&(!o||o===document.body)&&n.focus({preventScroll:!0})});function q(n){"showPopover"in n&&!n.matches(":popover-open")&&n.showPopover()}function U(n){"hidePopover"in n&&n.isConnected&&n.matches(":popover-open")&&n.hidePopover()}function Y(n,o,L,E,h){let y=document.documentElement.clientWidth||window.innerWidth,v=window.innerHeight;n.style.maxHeight="";let x=n.offsetWidth,u=n.offsetHeight,f={bottom:v-o.bottom-h-8,top:o.top-h-8,right:y-o.right-h-8,left:o.left-h-8},b={top:"bottom",bottom:"top",left:"right",right:"left"},t=L,l=E,p,m,w=t==="top"||t==="bottom";if(f[t]<(w?u:x)&&f[b[t]]>f[t]&&(t=b[t]),!w&&f[t]<x)t="bottom",p=o.bottom-2,m=Math.min(Math.max(8,o.left+16),y-8-x),n.style.maxHeight=`${Math.max(120,v-p-8)}px`;else if(t==="top"||t==="bottom"){let _=Math.min(u,Math.max(120,f[t]));p=t==="bottom"?o.bottom+h:o.top-h-_,m=l==="start"?o.left:o.right-x,l==="start"&&m+x>y-8&&o.right-x>=8?(l="end",m=o.right-x):l==="end"&&m<8&&o.left+x<=y-8&&(l="start",m=o.left),m=Math.min(Math.max(8,m),y-8-x),u>_&&(n.style.maxHeight=`${_}px`)}else m=t==="right"?o.right+h:o.left-h-x,p=l==="start"?o.top:o.bottom-u,p+u>v-8&&(p=Math.max(8,v-8-u)),p<8&&(p=8),u>v-16&&(n.style.maxHeight=`${v-16}px`);n.style.top=`${Math.round(p)}px`,n.style.left=`${Math.round(m)}px`,n.dataset.side=t,n.dataset.align=l}var te=n=>Array.isArray(n)&&n.length>0&&n.every(o=>Array.isArray(o)&&typeof o[0]=="string");function ne({icon:n}){return te(n)?(0,r.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:n.map(([o,{key:L,...E}],h)=>(0,c.createElement)(o,{...E,key:String(L??h)}))}):(0,r.jsx)(r.Fragment,{children:n})}function oe(){return(0,r.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,r.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function ie(){return(0,r.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,r.jsx)("path",{className:"ui-ctx__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var re=`
/* Colors and motion as variables \u2013 override them on .ui-ctx (see Theming in the docs) */
.ui-ctx {
  --ui-ctx-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-ctx-ink: var(--aui-ink, #171717);
  --ui-ctx-text: var(--aui-ink, #262626);
  --ui-ctx-icon: var(--aui-muted, #8f8f8f);
  --ui-ctx-faint: var(--aui-placeholder, #a3a3a3);
  --ui-ctx-line: var(--aui-border, #ececec);
  --ui-ctx-glow: #f4f4f5;
  --ui-ctx-danger: var(--aui-danger, #d92d20);
  --ui-ctx-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-ctx-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-ctx-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ctx-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-ctx-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  --ui-ctx-row-radius: calc(var(--aui-radius-sm, 5px) + 4px);
}

/* The menu: a white card in the top layer, a 1px edge and a deeper drop */
.ui-ctx__panel {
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
  border-radius: var(--ui-ctx-radius);
  background: var(--ui-ctx-surface);
  box-shadow: var(--ui-ctx-shadow);
  color: var(--ui-ctx-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-ctx-in 220ms var(--ui-ctx-ease) both;
}
.ui-ctx__panel::backdrop { display: none; }
.ui-ctx__panel[data-align="end"] { transform-origin: top right; }
.ui-ctx__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-ctx-in-up; }
.ui-ctx__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-ctx__panel[data-side="right"] { transform-origin: top left; animation-name: ui-ctx-in-side; animation-duration: 160ms; }
.ui-ctx__panel[data-side="left"] { transform-origin: top right; animation-name: ui-ctx-in-side; animation-duration: 160ms; }

.ui-ctx__title { display: block; flex: none; padding: 7px 10px 5px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-ctx-icon); }

/* The rows; a long menu scrolls inside the card */
.ui-ctx__list {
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
.ui-ctx__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-ctx__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-ctx-row-radius);
  background: var(--ui-ctx-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-ctx-ease), height 180ms var(--ui-ctx-ease), background-color 120ms ease;
}
.ui-ctx__glow[data-danger] { background: var(--ui-ctx-danger-glow); }

.ui-ctx__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  padding: 0 10px;
  border-radius: var(--ui-ctx-row-radius);
  color: var(--ui-ctx-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-ctx__item[data-rich] { min-height: 46px; padding: 7px 10px; }
.ui-ctx__item:focus { outline: none; color: var(--ui-ctx-ink); }
.ui-ctx__item:focus-visible { outline: 2px solid var(--ui-ctx-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-ctx__item[data-open] { color: var(--ui-ctx-ink); }
.ui-ctx__item[data-open]:not(:focus) { background: var(--ui-ctx-glow); }
.ui-ctx__item[aria-checked="true"] { color: var(--ui-ctx-ink); font-weight: 500; }
.ui-ctx__item[data-danger], .ui-ctx__item[data-danger]:focus { color: var(--ui-ctx-danger); }
.ui-ctx__item[aria-disabled="true"] { color: var(--ui-ctx-faint); cursor: default; }

.ui-ctx__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-ctx-icon); transition: color 120ms ease; }
.ui-ctx__icon > svg { display: block; width: 16px; height: 16px; }
.ui-ctx__icon[data-logo] > svg, .ui-ctx__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-ctx__item:focus .ui-ctx__icon:not([data-logo]), .ui-ctx__item[data-open] .ui-ctx__icon:not([data-logo]) { color: var(--ui-ctx-ink); }
.ui-ctx__item[data-danger] .ui-ctx__icon { color: var(--ui-ctx-danger); }
.ui-ctx__item[aria-disabled="true"] .ui-ctx__icon { opacity: 0.5; color: var(--ui-ctx-icon); }

/* Long names stay on one line \u2013 the full name on hover */
.ui-ctx__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-ctx__text, .ui-ctx__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctx__desc { font-size: 12.5px; line-height: 17px; font-weight: 400; color: var(--ui-ctx-icon); }

.ui-ctx__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-ctx-faint); }
.ui-ctx__more, .ui-ctx__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-ctx__more { color: var(--ui-ctx-faint); }
.ui-ctx__check { color: var(--ui-ctx-ink); }
.ui-ctx__more > svg, .ui-ctx__check > svg { display: block; width: 14px; height: 14px; }
.ui-ctx__tick { stroke-dasharray: 1; animation: ui-ctx-draw 280ms 40ms var(--ui-ctx-ease) both; }

.ui-ctx__sep { display: block; height: 1px; margin: 5px 4px; background: var(--ui-ctx-line); }
.ui-ctx__empty { display: block; padding: 6px 8px; color: var(--ui-ctx-faint); }

@keyframes ui-ctx-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ctx-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-ctx-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-ctx-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-ctx__item { min-height: 40px; }
  .ui-ctx__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ctx__panel, .ui-ctx__tick { animation-duration: 1ms; }
  .ui-ctx__glow, .ui-ctx__item, .ui-ctx__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctx {
  --ui-ctx-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-ctx-ink: var(--aui-ink, #ededed);
  --ui-ctx-text: var(--aui-ink, #e4e4e7);
  --ui-ctx-icon: var(--aui-muted, #8b8b92);
  --ui-ctx-faint: var(--aui-placeholder, #5c5c63);
  --ui-ctx-line: var(--aui-border, #2a2a2e);
  --ui-ctx-glow: #26262a;
  --ui-ctx-danger: var(--aui-danger, #ff8a7a);
  --ui-ctx-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-ctx-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-ctx-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{ae as ContextMenu};
