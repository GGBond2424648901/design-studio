"use client";import{a as $e}from"./chunk-FYSIQCEG.js";import{b as X,c as ke}from"./chunk-GPAYZRJL.js";var a=X($e()),i=X(ke()),ge=1440,xe=n=>String(n).padStart(2,"0"),F=n=>{let c=typeof n=="string"?n.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!c)return null;let o=Number(c[1]),s=Number(c[2]);return o<24&&s<60?o*60+s:null},be=n=>`${xe(Math.floor(n/60))}:${xe(n%60)}`,L=n=>n.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),He=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],ee=n=>n.replace(/\p{Nd}/gu,c=>{let o=c.codePointAt(0),s=He.find(p=>o>=p&&o<=p+9);return s==null?c:String(o-s)});function Se(n){if(n)try{return Intl.getCanonicalLocales(n)[0]}catch{return}}function ve(n,c,o){let s=ee(n).trim().toLowerCase();if(!s)return null;let p="",b="",u,h=0,m=s.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),d=m?null:s.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(m)[,p,,,b]=m,u=Number(m[2]),h=m[3]?Number(m[3]):0;else if(d)[,p,,b]=d,u=Number(d[2].slice(0,-2)),h=Number(d[2].slice(-2));else return null;let v=L(p),f=L(b);if(v&&f)return null;let w=v||f,_=w?c.has(w)?"am":o.has(w)?"pm":void 0:null;if(_===void 0||h>59)return null;if(_){if(u<1||u>12)return null;u=u%12+(_==="pm"?12:0)}else if(u===24&&h===0)u=0;else if(u>23)return null;return u*60+h}function Fe({value:n,defaultValue:c=null,onChange:o,step:s=15,min:p,max:b,hourCycle:u,locale:h,placeholder:m,label:d,hint:v,error:f,optional:w=!1,size:_="md",disabled:D=!1,name:te,required:we,id:_e,className:ye,"aria-label":ne,ref:E}){let N=(0,a.useId)(),ie=_e??`${N}-input`,ae=`${N}-list`,re=`${N}-label`,oe=`${N}-message`,se=e=>`${N}-option-${e}`,I=Se(h),{format:C,am:ue,pm:le}=(0,a.useMemo)(()=>{let e=u===12||u===24?u===12:/h1[12]/.test(new Intl.DateTimeFormat(I,{hour:"numeric"}).resolvedOptions().hourCycle??""),t=new Intl.DateTimeFormat(I,{hour:e?"numeric":"2-digit",minute:"2-digit",hourCycle:e?"h12":"h23"}),l=M=>{let W=new Intl.DateTimeFormat(I,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,M)).find(Pe=>Pe.type==="dayPeriod");return W?L(W.value):""};return{format:M=>t.format(new Date(2e3,0,1,Math.floor(M/60),M%60)),am:new Set(["a","am",l(1)].filter(Boolean)),pm:new Set(["p","pm",l(13)].filter(Boolean))}},[I,u]),Y=Number.isFinite(s)?Math.min(ge,Math.max(1,Math.round(s))):15,z=F(p)??0,q=F(b),j=q!=null&&q>=z?q:ge-1,k=(0,a.useMemo)(()=>{let e=[];for(let t=z;t<=j;t+=Y)e.push(t);return e},[z,j,Y]),[Me,De]=(0,a.useState)(()=>F(c)),g=n!==void 0?F(n):Me,pe=g!=null?C(g):"",[P,Ne]=(0,a.useState)(pe),[$,H]=(0,a.useState)(!1),[r,U]=(0,a.useState)(!1),[x,S]=(0,a.useState)(-1),[Z,de]=(0,a.useState)(null),T=(0,a.useRef)(!1),R=(0,a.useRef)(!1),G=(0,a.useRef)(null),B=(0,a.useRef)(null),O=(0,a.useRef)(null),Te=$?P:pe,ce=!!f,J=K(f)?f:K(v)?v:null,Le=Re.includes(_)?_:"md",fe=e=>{let t=k.findIndex(l=>l>=e);return t<0?k.length-1:t},Ee=()=>{let e=new Date;return e.getHours()*60+e.getMinutes()},A=e=>{if(D||!k.length)return;let t=g!=null?k.indexOf(g):-1;S(e??(t>=0?t:fe(g??Ee()))),T.current=!1,R.current=!0,U(!0)},y=()=>{U(!1),de(null)},Q=e=>{n===void 0&&De(e),e!==g&&o?.(e==null?null:be(e)),H(!1)},me=e=>{e<0||e>=k.length||(Q(k[e]),y())},he=()=>{if(!$)return;let e=P.trim()?ve(P,ue,le):null;P.trim()?e!=null&&e>=z&&e<=j?Q(e):H(!1):Q(null)},Ie=e=>{if(Ne(e),H(!0),T.current=!1,!k.length)return;let t=e.trim()?ve(e,ue,le):null,l=L(ee(e)),M=t!=null?fe(t):l?k.findIndex(W=>L(ee(C(W))).startsWith(l)):-1;r||(R.current=!0,U(!0)),M>=0&&S(M)};(0,a.useLayoutEffect)(()=>{let e=O.current;if(!r||!e)return;"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover();let t=l=>{l?.type==="scroll"&&l.target instanceof Node&&e.contains(l.target)||B.current&&Be(e,B.current)};return t(),window.addEventListener("resize",t),window.addEventListener("scroll",t,!0),()=>{window.removeEventListener("resize",t),window.removeEventListener("scroll",t,!0),"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}},[r]),(0,a.useLayoutEffect)(()=>{if(!r||x<0)return;let e=O.current,t=e?.querySelector(`[data-index="${x}"]`);!e||!t||(de({top:t.offsetTop,height:t.offsetHeight}),R.current?(e.scrollTop=t.offsetTop-(e.clientHeight-t.offsetHeight)/2,R.current=!1):t.scrollIntoView({block:"nearest"}))},[x,r]),(0,a.useEffect)(()=>{if(!r)return;let e=t=>{let l=t.target;B.current?.contains(l)||O.current?.contains(l)||y()};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[r]);let V=e=>{if(!r)return A();T.current=!0,S(t=>Math.min(k.length-1,Math.max(0,(t<0?0:t)+e)))},Ce=e=>{if(D)return;let t=Math.max(1,Math.round(60/Y));switch(e.key){case"ArrowDown":e.preventDefault(),e.altKey&&!r?A():V(1);break;case"ArrowUp":e.preventDefault(),V(-1);break;case"PageDown":if(!r)return;e.preventDefault(),V(t);break;case"PageUp":if(!r)return;e.preventDefault(),V(-t);break;case"Enter":r&&T.current&&x>=0?(e.preventDefault(),me(x)):($||r)&&(e.preventDefault(),he(),y());break;case"Escape":r?(e.preventDefault(),e.stopPropagation(),y()):$&&(e.preventDefault(),H(!1));break;case"Tab":y();break}},ze=m??C(540);return(0,i.jsxs)("div",{className:["ui-tpk",ye].filter(Boolean).join(" "),"data-size":Le,"data-open":r||void 0,"data-invalid":ce||void 0,"data-disabled":D||void 0,children:[(0,i.jsx)("style",{href:"ui-time-picker",precedence:"default",children:We}),d!=null&&(0,i.jsxs)("div",{className:"ui-tpk__head",children:[(0,i.jsx)("label",{className:"ui-tpk__label",id:re,htmlFor:ie,children:d}),w&&(0,i.jsx)("span",{className:"ui-tpk__optional",children:"Optional"})]}),(0,i.jsxs)("div",{ref:B,className:"ui-tpk__box",onClick:()=>G.current?.focus(),children:[(0,i.jsx)("span",{className:"ui-tpk__icon","aria-hidden":"true",children:(0,i.jsx)(Oe,{})}),(0,i.jsx)("input",{ref:e=>{G.current=e,typeof E=="function"?E(e):E&&(E.current=e)},id:ie,className:"ui-tpk__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":r,"aria-controls":ae,"aria-activedescendant":r&&x>=0?se(x):void 0,"aria-label":ne,"aria-describedby":J?oe:void 0,"aria-invalid":ce||void 0,"aria-required":we||void 0,placeholder:ze,disabled:D,value:Te,onChange:e=>Ie(e.target.value),onKeyDown:Ce,onPointerDown:()=>!r&&A(),onBlur:()=>{he(),y()}}),(0,i.jsx)("button",{type:"button",className:"ui-tpk__toggle",tabIndex:-1,"aria-label":r?"Hide times":"Show times",disabled:D,onPointerDown:e=>e.preventDefault(),onClick:e=>{e.stopPropagation(),G.current?.focus(),r?y():A()},children:(0,i.jsx)(Ae,{})})]}),te&&(0,i.jsx)("input",{type:"hidden",name:te,value:g!=null?be(g):""}),r&&(0,i.jsxs)("div",{ref:O,id:ae,className:"ui-tpk__list",role:"listbox","aria-labelledby":d!=null?re:void 0,"aria-label":d==null?ne??"Times":void 0,popover:"manual",children:[Z&&(0,i.jsx)("span",{className:"ui-tpk__glow","aria-hidden":"true",style:{transform:`translateY(${Z.top}px)`,height:Z.height}}),k.map((e,t)=>(0,i.jsxs)("div",{id:se(t),className:"ui-tpk__option",role:"option","data-index":t,"aria-selected":e===g,"data-active":t===x||void 0,onPointerMove:()=>{T.current=!0,t!==x&&S(t)},onPointerDown:l=>l.preventDefault(),onClick:()=>me(t),children:[(0,i.jsx)("span",{className:"ui-tpk__time",children:C(e)}),(0,i.jsx)("span",{className:"ui-tpk__check","aria-hidden":"true",children:e===g&&(0,i.jsx)(Ve,{})})]},e))]}),J&&(0,i.jsx)("p",{className:"ui-tpk__message",id:oe,"aria-live":K(f)?"polite":void 0,children:J},K(f)?"error":"hint")]})}var Re=["sm","md","lg"],K=n=>n!=null&&typeof n!="boolean"&&n!=="";function Be(n,c){let o=c.getBoundingClientRect(),s=4,p=8,b=document.documentElement.clientWidth||window.innerWidth,u=window.innerHeight,h=Math.min(Math.max(o.width,120),b-2*p);n.style.width=`${h}px`;let m=Math.min(n.scrollHeight,264),d=u-o.bottom-s-p,v=o.top-s-p,f=d<Math.min(m,160)&&v>d,w=Math.max(120,Math.min(264,f?v:d));n.style.maxHeight=`${w}px`;let _=Math.min(m,w);n.style.left=`${Math.round(Math.min(Math.max(p,o.left),b-p-h))}px`,n.style.top=`${Math.round(f?o.top-s-_:o.bottom+s)}px`,n.toggleAttribute("data-up",f)}function Oe(){return(0,i.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,i.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,i.jsx)("path",{d:"M12 8V12L14 14"})]})}function Ae(){return(0,i.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,i.jsx)("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function Ve(){return(0,i.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,i.jsx)("path",{className:"ui-tpk__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}var We=`
/* Colors and motion as variables \u2013 override them on .ui-tpk (see Theming in the docs) */
.ui-tpk {
  --ui-tpk-title: var(--aui-ink, #171717);
  --ui-tpk-ink: var(--aui-ink, #171717);
  --ui-tpk-subtle: var(--aui-muted, #8f8f8f);
  --ui-tpk-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tpk-icon: var(--aui-muted, #8f8f8f);
  --ui-tpk-surface: var(--aui-surface, #ffffff);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-tpk-line: var(--aui-border, #e6e6e8);
  --ui-tpk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tpk-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tpk-glow: #f4f4f5;
  --ui-tpk-readonly: #fafafa;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-tpk-danger: var(--aui-danger, #c4320a);
  --ui-tpk-danger-edge: #ff8a7a;
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tpk-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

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
  color: var(--ui-tpk-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tpk[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-tpk[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tpk { --fs: 16px; }
  .ui-tpk[data-size="sm"] { --h: 36px; }
  .ui-tpk[data-size="md"] { --h: 40px; }
  .ui-tpk[data-size="lg"] { --h: 44px; }
}
.ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { box-sizing: border-box; }

.ui-tpk__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tpk__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tpk-title); overflow-wrap: anywhere; cursor: default; }
.ui-tpk__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tpk-subtle); }

/* The field: white with a 1px gray edge; hover and typing only darken that edge \u2013 no ring on a text field */
.ui-tpk__box {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 6px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-tpk-surface);
  box-shadow: 0 0 0 1px var(--ui-tpk-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-tpk__box:hover { box-shadow: 0 0 0 1px var(--ui-tpk-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk__box:focus-within, .ui-tpk[data-open] .ui-tpk__box { box-shadow: 0 0 0 1px var(--ui-tpk-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-invalid] .ui-tpk__box { background: var(--ui-tpk-danger-wash); box-shadow: 0 0 0 1px var(--ui-tpk-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-disabled] .ui-tpk__box { background: var(--ui-tpk-readonly); box-shadow: 0 0 0 1px var(--ui-tpk-line); cursor: not-allowed; }
.ui-tpk[data-disabled] { opacity: 0.55; }
.ui-tpk__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-icon); }
.ui-tpk__icon svg { display: block; }
.ui-tpk__input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpk-ink);
  text-overflow: ellipsis;
}
.ui-tpk__input::placeholder { color: var(--ui-tpk-faint); opacity: 1; }
.ui-tpk__input:disabled { cursor: not-allowed; }
.ui-tpk__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--ui-tpk-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tpk__toggle svg { display: block; transition: transform 240ms var(--ui-tpk-ease); }
.ui-tpk__toggle:hover:not(:disabled) { background: var(--ui-tpk-glow); color: var(--ui-tpk-ink); }
.ui-tpk__toggle:focus-visible { outline: 2px solid var(--ui-tpk-focus); outline-offset: -2px; }
.ui-tpk__toggle:disabled { cursor: not-allowed; }
.ui-tpk[data-open] .ui-tpk__toggle svg { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-tpk__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-tpk-menu);
  box-shadow: var(--ui-tpk-shadow-menu);
  color: var(--ui-tpk-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-tpk-in 200ms var(--ui-tpk-ease) both;
}
.ui-tpk__list[data-up] { transform-origin: bottom center; animation-name: ui-tpk-in-up; }
.ui-tpk__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-tpk__glow {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 9px;
  background: var(--ui-tpk-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-tpk-ease), height 180ms var(--ui-tpk-ease);
}

.ui-tpk__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 10px;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}
.ui-tpk__time { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tpk__option[aria-selected="true"] .ui-tpk__time { font-weight: 500; }
.ui-tpk__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-ink); }
.ui-tpk__check svg { display: block; }
.ui-tpk__tick { stroke-dasharray: 1; animation: ui-tpk-draw 280ms 40ms var(--ui-tpk-ease) both; }
@media (pointer: coarse) {
  .ui-tpk__option { height: 40px; font-size: 15px; }
  .ui-tpk__toggle { width: 34px; height: 34px; }
}

.ui-tpk__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-tpk-subtle); overflow-wrap: anywhere; animation: ui-tpk-message 260ms var(--ui-tpk-ease); }
.ui-tpk[data-invalid] .ui-tpk__message { color: var(--ui-tpk-danger); }

@keyframes ui-tpk-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-tpk-in-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-tpk-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-tpk-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpk {
  --ui-tpk-title: var(--aui-ink, #ededed);
  --ui-tpk-ink: var(--aui-ink, #ededed);
  --ui-tpk-subtle: var(--aui-muted, #8b8b92);
  --ui-tpk-faint: var(--aui-placeholder, #5c5c63);
  --ui-tpk-icon: var(--aui-muted, #8b8b92);
  --ui-tpk-surface: var(--aui-surface, #19191b);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-tpk-line: var(--aui-border, #2a2a2e);
  --ui-tpk-edge: var(--aui-border-strong, #3a3a40);
  --ui-tpk-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tpk-glow: #26262a;
  --ui-tpk-readonly: #151517;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-tpk-danger: var(--aui-danger, #ff8a7a);
  --ui-tpk-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{Fe as TimePicker};
