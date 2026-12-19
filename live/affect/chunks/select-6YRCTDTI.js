"use client";import{a as pe}from"./chunk-FYSIQCEG.js";import{b as R,c as X}from"./chunk-GPAYZRJL.js";var s=R(pe()),a=R(X());function ve({options:t,value:E,defaultValue:ee=null,onChange:ie,placeholder:K="Choose\u2026",label:m,hint:$,error:v,optional:ae=!1,size:B="md",disabled:_=!1,name:O,required:te,id:ne,className:se,"aria-label":D,ref:y}){let b=(0,s.useId)(),L=ne??`${b}-trigger`,A=`${b}-list`,I=`${b}-label`,q=`${b}-message`,U=e=>`${b}-option-${e}`,[re,le]=(0,s.useState)(ee),c=E!==void 0?E:re,p=t.find(e=>e.value===c)??null,[r,W]=(0,s.useState)(!1),[o,u]=(0,s.useState)(-1),[l,Y]=(0,s.useState)(null),[H,V]=(0,s.useState)(null),k=(0,s.useRef)(null),x=(0,s.useRef)(null),f=(0,s.useRef)({text:"",at:0}),j=!!v,M=z(v)?v:z($)?$:null,oe=fe.includes(B)?B:"md",C=e=>e>=0&&e<t.length&&!t[e].disabled,F=()=>t.findIndex(e=>!e.disabled),ue=()=>{for(let e=t.length-1;e>=0;e--)if(!t[e].disabled)return e;return-1},G=(e,i)=>{for(let n=e+i;n>=0&&n<t.length;n+=i)if(!t[n].disabled)return n;return e},Z=e=>{if(_||!t.length)return;let i=t.findIndex(n=>n.value===c);u(e??(C(i)?i:F())),W(!0)},w=(e=!0)=>{W(!1),V(null),Y(null),e&&k.current?.focus({preventScroll:!0})},S=e=>{if(!C(e))return;let i=t[e];E===void 0&&le(i.value),i.value!==c&&ie?.(i.value,i),w()},J=()=>{let e=k.current;if(!e)return;let i=e.getBoundingClientRect(),n=4,h=8,N=window.innerHeight-i.bottom-n-h,g=i.top-n-h,d=Math.min(x.current?.scrollHeight??280,288),P=N<Math.min(d,160)&&g>N,Q=Math.max(i.width,180),ce=Math.min(Math.max(h,i.left),window.innerWidth-Q-h);Y({top:P?i.top-n:i.bottom+n,left:ce,width:Q,maxHeight:Math.max(120,Math.min(288,P?g:N)),up:P})};(0,s.useLayoutEffect)(()=>{if(!r)return;let e=x.current;e&&"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover(),J();let i=()=>J();return window.addEventListener("resize",i),window.addEventListener("scroll",i,!0),()=>{window.removeEventListener("resize",i),window.removeEventListener("scroll",i,!0),e&&"hidePopover"in e&&e.matches(":popover-open")&&e.hidePopover()}},[r]),(0,s.useEffect)(()=>{if(!r)return;let e=i=>{let n=i.target;k.current?.contains(n)||x.current?.contains(n)||w(!1)};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[r]),(0,s.useLayoutEffect)(()=>{if(!r||o<0)return;let e=x.current?.querySelector(`[data-index="${o}"]`);e&&(V({top:e.offsetTop,height:e.offsetHeight}),e.scrollIntoView({block:"nearest"}))},[o,r,l]);let T=e=>{let i=Date.now();f.current.text=i-f.current.at>700?e:f.current.text+e,f.current.at=i;let n=f.current.text.toLowerCase(),h=r?o:t.findIndex(d=>d.value===c),g=[...t.keys()].map(d=>(d+h+(n.length===1?1:0)+t.length)%t.length).find(d=>C(d)&&t[d].label.toLowerCase().startsWith(n));g!==void 0&&(r?u(g):S(g))},de=e=>{if(!_){if(!r){e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Enter"||e.key===" "?(e.preventDefault(),Z()):e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&T(e.key);return}switch(e.key){case"ArrowDown":e.preventDefault(),u(i=>G(i,1));break;case"ArrowUp":e.preventDefault(),u(i=>G(i,-1));break;case"Home":case"PageUp":e.preventDefault(),u(F());break;case"End":case"PageDown":e.preventDefault(),u(ue());break;case"Enter":case" ":e.preventDefault(),e.key===" "&&Date.now()-f.current.at<700?T(" "):S(o);break;case"Escape":e.preventDefault(),w();break;case"Tab":w(!1);break;default:e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&T(e.key)}}};return(0,a.jsxs)("div",{className:["ui-sel",se].filter(Boolean).join(" "),"data-size":oe,"data-open":r||void 0,"data-invalid":j||void 0,"data-disabled":_||void 0,children:[(0,a.jsx)("style",{href:"ui-select",precedence:"default",children:me}),m!=null&&(0,a.jsxs)("div",{className:"ui-sel__head",children:[(0,a.jsx)("label",{className:"ui-sel__label",id:I,htmlFor:L,children:m}),ae&&(0,a.jsx)("span",{className:"ui-sel__optional",children:"Optional"})]}),(0,a.jsxs)("button",{ref:e=>{k.current=e,typeof y=="function"?y(e):y&&(y.current=e)},id:L,type:"button",className:"ui-sel__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":r,"aria-controls":A,"aria-activedescendant":r&&o>=0?U(o):void 0,"aria-label":D,"aria-labelledby":D?void 0:m!=null?`${I} ${L}`:void 0,"aria-describedby":M?q:void 0,"aria-invalid":j||void 0,"aria-required":te||void 0,disabled:_,onClick:()=>r?w():Z(),onKeyDown:de,children:[p?.icon&&(0,a.jsx)("span",{className:"ui-sel__icon","aria-hidden":"true",children:p.icon}),(0,a.jsx)("span",{className:"ui-sel__value","data-empty":p?void 0:"",title:p?.label,children:p?p.label:K}),(0,a.jsx)("span",{className:"ui-sel__chevron","aria-hidden":"true",children:(0,a.jsx)(he,{})})]}),O&&(0,a.jsx)("input",{type:"hidden",name:O,value:c??""}),r&&(0,a.jsxs)("div",{ref:x,id:A,className:"ui-sel__list",role:"listbox","aria-labelledby":m!=null?I:void 0,"aria-label":m==null?D??K:void 0,popover:"manual","data-up":l?.up||void 0,style:l?{top:l.up?void 0:l.top,bottom:l.up?window.innerHeight-l.top:void 0,left:l.left,width:l.width,maxHeight:l.maxHeight}:void 0,onPointerLeave:()=>u(-1),children:[H&&(0,a.jsx)("span",{className:"ui-sel__glow","aria-hidden":"true",style:{transform:`translateY(${H.top}px)`,height:H.height}}),t.map((e,i)=>(0,a.jsxs)("div",{id:U(i),className:"ui-sel__option",role:"option","data-index":i,"aria-selected":e.value===c,"aria-disabled":e.disabled||void 0,"data-active":i===o||void 0,onPointerMove:()=>e.disabled||i===o||u(i),onPointerDown:n=>n.preventDefault(),onClick:()=>S(i),children:[e.icon&&(0,a.jsx)("span",{className:"ui-sel__icon","aria-hidden":"true",children:e.icon}),(0,a.jsxs)("span",{className:"ui-sel__text",children:[(0,a.jsx)("span",{className:"ui-sel__option-label",children:e.label}),e.description&&(0,a.jsx)("span",{className:"ui-sel__option-hint",children:e.description})]}),(0,a.jsx)("span",{className:"ui-sel__check","aria-hidden":"true",children:e.value===c&&(0,a.jsx)(ge,{})})]},e.value))]}),M&&(0,a.jsx)("p",{className:"ui-sel__message",id:q,"aria-live":z(v)?"polite":void 0,children:M},z(v)?"error":"hint")]})}var fe=["sm","md","lg"],z=t=>t!=null&&typeof t!="boolean"&&t!=="";function he(){return(0,a.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,a.jsx)("path",{d:"m7 10 5 5 5-5"})})}function ge(){return(0,a.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,a.jsx)("path",{className:"ui-sel__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var me=`
/* Colors and motion as variables \u2013 override them on .ui-sel (see Theming in the docs) */
.ui-sel {
  --ui-sel-title: var(--aui-ink, #171717);
  --ui-sel-ink: var(--aui-ink, #171717);
  --ui-sel-subtle: var(--aui-muted, #8f8f8f);
  --ui-sel-faint: var(--aui-placeholder, #b5b5b5);
  --ui-sel-icon: var(--aui-muted, #8f8f8f);
  --ui-sel-surface: var(--aui-surface, #ffffff);
  --ui-sel-menu: var(--aui-surface, #ffffff);
  --ui-sel-line: var(--aui-border, #e6e6e8);
  --ui-sel-edge: var(--aui-border-strong, #d4d4d8);
  --ui-sel-edge-open: var(--aui-border-strong, #b4b4bb);
  --ui-sel-glow: #f4f4f5;
  --ui-sel-readonly: #fafafa;
  --ui-sel-shadow-menu: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06);
  --ui-sel-danger: var(--aui-danger, #c4320a);
  --ui-sel-danger-edge: #ff8a7a;
  --ui-sel-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-sel-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sel-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-sel-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-sel[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-sel[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-sel { --fs: 16px; }
  .ui-sel[data-size="sm"] { --h: 36px; }
  .ui-sel[data-size="md"] { --h: 40px; }
  .ui-sel[data-size="lg"] { --h: 44px; }
}

.ui-sel__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-sel__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-sel-title); overflow-wrap: anywhere; cursor: default; }
.ui-sel__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-sel-subtle); }

/* The field: the Text Field's look \u2013 white with a 1px gray edge that darkens on hover and while open */
.ui-sel__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-sel-surface);
  box-shadow: 0 0 0 1px var(--ui-sel-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-sel-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-sel__trigger:hover { box-shadow: 0 0 0 1px var(--ui-sel-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel[data-open] .ui-sel__trigger { box-shadow: 0 0 0 1px var(--ui-sel-edge-open), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel__trigger:focus-visible { outline: 2px solid var(--ui-sel-focus); outline-offset: 2px; }
.ui-sel[data-invalid] .ui-sel__trigger { background: var(--ui-sel-danger-wash); box-shadow: 0 0 0 1px var(--ui-sel-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel__trigger:disabled { background: var(--ui-sel-readonly); box-shadow: 0 0 0 1px var(--ui-sel-line); cursor: not-allowed; }
.ui-sel[data-disabled] { opacity: 0.55; }

.ui-sel__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-sel__value[data-empty] { color: var(--ui-sel-faint); }
.ui-sel__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-icon); }
.ui-sel__icon > svg, .ui-sel__icon > img { display: block; width: 16px; height: 16px; }
.ui-sel__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-icon); transition: transform 240ms var(--ui-sel-ease); }
.ui-sel[data-open] .ui-sel__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-sel__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-sel-menu);
  box-shadow: var(--ui-sel-shadow-menu);
  color: var(--ui-sel-ink);
  font: inherit;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-sel-in 200ms var(--ui-sel-ease) both;
}
.ui-sel__list[data-up] { transform-origin: bottom center; }
.ui-sel__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-sel__glow {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 9px;
  background: var(--ui-sel-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-sel-ease), height 180ms var(--ui-sel-ease);
}

.ui-sel__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 7px 10px;
  box-sizing: border-box;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-sel__option[aria-disabled] { color: var(--ui-sel-faint); cursor: default; }
.ui-sel__option[aria-disabled] .ui-sel__icon { opacity: 0.5; }
.ui-sel__text { display: grid; flex: 1; min-width: 0; }
.ui-sel__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-sel__option[aria-selected="true"] .ui-sel__option-label { font-weight: 500; }
.ui-sel__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-sel-subtle); }
.ui-sel__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-ink); }
.ui-sel__tick { stroke-dasharray: 1; animation: ui-sel-draw 280ms 40ms var(--ui-sel-ease) both; }
@media (pointer: coarse) {
  .ui-sel__option { min-height: 40px; font-size: 15px; }
}

.ui-sel__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-sel-subtle); overflow-wrap: anywhere; animation: ui-sel-message 260ms var(--ui-sel-ease); }
.ui-sel[data-invalid] .ui-sel__message { color: var(--ui-sel-danger); }

@keyframes ui-sel-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-sel__list[data-up] { animation-name: ui-sel-in-up; }
@keyframes ui-sel-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-sel-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-sel-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sel *, .ui-sel__list { animation-duration: 1ms !important; }
  .ui-sel__glow, .ui-sel__chevron, .ui-sel__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sel {
  --ui-sel-title: var(--aui-ink, #ededed);
  --ui-sel-ink: var(--aui-ink, #ededed);
  --ui-sel-subtle: var(--aui-muted, #8b8b92);
  --ui-sel-faint: var(--aui-placeholder, #5c5c63);
  --ui-sel-icon: var(--aui-muted, #8b8b92);
  --ui-sel-surface: var(--aui-surface, #19191b);
  --ui-sel-menu: var(--aui-surface, #19191b);
  --ui-sel-line: var(--aui-border, #2a2a2e);
  --ui-sel-edge: var(--aui-border-strong, #3a3a40);
  --ui-sel-edge-open: var(--aui-border-strong, #4e4e55);
  --ui-sel-glow: #26262a;
  --ui-sel-readonly: #151517;
  --ui-sel-shadow-menu: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6);
  --ui-sel-danger: var(--aui-danger, #ff8a7a);
  --ui-sel-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-sel-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-sel-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;export{ve as Select};
