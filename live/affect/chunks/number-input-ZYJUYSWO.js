"use client";import{a as zi}from"./chunk-FYSIQCEG.js";import{b as O,c as di}from"./chunk-GPAYZRJL.js";var r=O(zi()),n=O(di());function Ri({value:t,defaultValue:s=null,onValueChange:d,min:mi,max:ci,step:$=1,largeStep:L,unit:M,prefix:z,locale:Y,formatOptions:F,label:S,hint:q,error:k,optional:pi=!1,size:Z="md",className:fi,inputClassName:hi,id:bi,name:G,form:J,disabled:b,readOnly:N,placeholder:C,onKeyDown:gi,onBlur:xi,ref:P,"aria-describedby":vi,...m}){let Q=(0,r.useId)(),B=bi??`${Q}-input`,X=`${Q}-message`,g=(0,r.useRef)(null),[wi,_i]=(0,r.useState)(s),ii=t!==void 0,H=ii?t:wi,o=H!=null&&Number.isFinite(H)?H:null,[c,x]=(0,r.useState)(null),l=$>0&&Number.isFinite($)?$:1,ei=L&&L>0?L:l*10,u=mi??-1/0,v=ci??1/0,D=(0,r.useMemo)(()=>{try{return new Intl.NumberFormat(Y,F)}catch{return new Intl.NumberFormat(void 0,F)}},[Y,F]),ni=F?.style==="percent",I=(0,r.useMemo)(()=>Pi(D),[D]),ai=c??(o===null?"":D.format(o)),ti=!!k||m["aria-invalid"]===!0||m["aria-invalid"]==="true",U=R(k)?k:R(q)?q:null,yi=Fi.includes(Z)?Z:"md",ki=S==null&&!m["aria-label"]&&!m["aria-labelledby"]&&typeof C=="string"?C:void 0,T=i=>Math.min(v,Math.max(u,i)),w=i=>{ii||_i(i),i!==o&&d?.(i)},ri=i=>{let e=i.replace(/[\s  ]/g,"");if(e==="")return null;I.group&&(e=e.split(I.group).join("")),I.decimal!=="."&&(e=e.split(I.decimal).join("."));let a=/^[-−]|[-−]$|^\(.*\)$/.test(e);if(e=e.replace(/[^\d.]/g,""),e===""||e==="."||(e.match(/\./g)?.length??0)>1)return NaN;let h=Number(e)*(a?-1:1);return ni?h/100:h},oi=()=>{if(c===null)return;let i=ri(c);if(x(null),i===null)return w(null);Number.isFinite(i)&&w(T(V(i,l)))},p=(i,e=l)=>{if(b||N)return;let a=c!==null?ri(c):o,h=a!==null&&Number.isFinite(a)?a:null,E=Number.isFinite(u)?u:0,y;if(h===null)y=T(Number.isFinite(u)?u:0);else if(e!==l)y=T(V(E+Math.round((h+i*e-E)/l)*l,l));else{let li=(h-E)/e,Mi=i>0?Math.floor(li+1e-9)+1:Math.ceil(li-1e-9)-1;y=T(V(E+Mi*e,e))}if(x(null),y===h){c!==null&&w(y);return}w(y),K(g.current,i)},W=o!==null&&o<=u,j=o!==null&&o>=v,f=(0,r.useRef)(null),_=()=>{f.current&&window.clearTimeout(f.current.timer),f.current=null},A=(0,r.useRef)(p);A.current=p;let Ni=i=>{_(),A.current(i);let e=a=>{f.current={dir:i,timer:window.setTimeout(()=>{A.current(i),e(a>=400?120:Math.max(40,a*.9))},a)}};e(400)};(0,r.useEffect)(()=>_,[]),(0,r.useEffect)(()=>{f.current&&(f.current.dir>0&&j||f.current.dir<0&&W)&&_()},[j,W]);let ui=typeof M=="string"?M:"",Ii=o===null?void 0:`${typeof z=="string"?z:""}${D.format(o)}${ui?` ${ui}`:""}`,si=i=>{let e=b||N||(i>0?j:W);return(0,n.jsx)("button",{type:"button",className:"ui-nmi__step",tabIndex:-1,"aria-label":i>0?"Increase":"Decrease","aria-controls":B,"aria-disabled":e||void 0,disabled:b,onPointerDown:a=>{a.button===0&&(a.preventDefault(),e||Ni(i))},onPointerUp:_,onPointerLeave:_,onPointerCancel:_,onContextMenu:a=>a.preventDefault(),onClick:a=>{a.detail===0&&!e&&p(i)},children:i>0?(0,n.jsx)(Ti,{}):(0,n.jsx)(Di,{})})};return(0,n.jsxs)("div",{className:["ui-nmi",fi].filter(Boolean).join(" "),"data-size":yi,"data-invalid":ti||void 0,"data-disabled":b||void 0,"data-readonly":N||void 0,children:[(0,n.jsx)("style",{href:"ui-number-input",precedence:"default",children:Ei}),S!=null&&(0,n.jsxs)("div",{className:"ui-nmi__head",children:[(0,n.jsx)("label",{className:"ui-nmi__label",htmlFor:B,children:S}),pi&&(0,n.jsx)("span",{className:"ui-nmi__optional",children:"Optional"})]}),(0,n.jsxs)("div",{className:"ui-nmi__box",onPointerDown:i=>{i.target===g.current||i.target.closest("button")||(i.preventDefault(),g.current?.focus())},children:[z!=null&&(0,n.jsx)("span",{className:"ui-nmi__affix","data-side":"start",children:z}),(0,n.jsx)("input",{...m,ref:i=>{g.current=i,typeof P=="function"?P(i):P&&(P.current=i)},id:B,className:["ui-nmi__input",hi].filter(Boolean).join(" "),type:"text",inputMode:u<0?"text":!Number.isInteger(l)||I.decimals||ni?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:ai,placeholder:C,disabled:b,readOnly:N,form:J,"aria-label":m["aria-label"]??ki,"aria-valuenow":o??void 0,"aria-valuemin":Number.isFinite(u)?u:void 0,"aria-valuemax":Number.isFinite(v)?v:void 0,"aria-valuetext":Ii,"aria-invalid":ti||void 0,"aria-describedby":[vi,U?X:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(ai||C||"").length)}ch + 2px)`,...m.style},onChange:i=>x(i.target.value.replace(Ci,"")),onBlur:i=>{oi(),xi?.(i)},onKeyDown:i=>{if(gi?.(i),i.defaultPrevented||i.nativeEvent.isComposing)return;let e={ArrowUp:()=>p(1),ArrowDown:()=>p(-1),PageUp:()=>p(1,ei),PageDown:()=>p(-1,ei),Enter:()=>oi(),Escape:()=>x(null)};Number.isFinite(u)&&(e.Home=()=>(x(null),w(u),K(g.current,-1))),Number.isFinite(v)&&(e.End=()=>(x(null),w(v),K(g.current,1)));let a=e[i.key];!a||N||i.key==="Escape"&&c===null||(i.key!=="Enter"&&i.preventDefault(),a())}}),M!=null&&(0,n.jsx)("span",{className:"ui-nmi__affix","data-side":"end",children:M}),(0,n.jsxs)("span",{className:"ui-nmi__steps",children:[si(-1),si(1)]})]}),G&&(0,n.jsx)("input",{type:"hidden",name:G,form:J,value:o??"",disabled:b}),U&&(0,n.jsx)("p",{className:"ui-nmi__message",id:X,dir:"auto","aria-live":R(k)?"polite":void 0,children:U},R(k)?"error":"hint")]})}var Fi=["sm","md","lg"],Ci=/[^\d.,'’\s  \-−%]/g,R=t=>t!=null&&typeof t!="boolean"&&t!=="";function Pi(t){let s=t.formatToParts(-12345.6789);return{group:s.find(d=>d.type==="group")?.value??"",decimal:s.find(d=>d.type==="decimal")?.value??".",decimals:(t.resolvedOptions().minimumFractionDigits??0)>0}}function V(t,s){let d=Math.max(10,(String(s).split(".")[1]??"").length);return Number(t.toFixed(Math.min(d,15)))}function K(t,s){!t||typeof t.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||t.animate([{transform:`translateY(${s*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Di(){return(0,n.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,n.jsx)("path",{d:"M20 12H4"})})}function Ti(){return(0,n.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,n.jsx)("path",{d:"M12 4v16M20 12H4"})})}var Ei=`
/* Colors and motion as variables \u2013 override them on .ui-nmi (see Theming in the docs) */
.ui-nmi {
  --ui-nmi-title: var(--aui-ink, #171717);
  --ui-nmi-ink: var(--aui-ink, #171717);
  --ui-nmi-subtle: var(--aui-muted, #8f8f8f);
  --ui-nmi-faint: var(--aui-placeholder, #b5b5b5);
  --ui-nmi-icon: var(--aui-muted, #8f8f8f);
  --ui-nmi-surface: var(--aui-surface, #ffffff);
  --ui-nmi-wash: #f4f4f5;
  --ui-nmi-press: #ebebed;
  --ui-nmi-readonly: #fafafa;
  --ui-nmi-line: var(--aui-border, #e6e6e8);
  --ui-nmi-shadow: 0 0 0 1px var(--ui-nmi-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-nmi-shadow-hover: 0 0 0 1px var(--aui-border-strong, #d4d4d8), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-nmi-shadow-focus: 0 0 0 1px var(--aui-border-strong, #b4b4bb), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-nmi-danger: var(--aui-danger, #c4320a);
  --ui-nmi-danger-edge: #ff8a7a;
  --ui-nmi-danger-edge-focus: #f04438;
  --ui-nmi-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-nmi-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmi-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-nmi-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmi[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-nmi[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmi { --fs: 16px; }
  .ui-nmi[data-size="sm"] { --h: 36px; }
  .ui-nmi[data-size="md"] { --h: 40px; }
  .ui-nmi[data-size="lg"] { --h: 44px; }
}

.ui-nmi__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-nmi__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-nmi-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmi__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmi-subtle); }

/* The box: white with a 1px gray edge; hover and focus only darken that edge \u2013 no ring */
.ui-nmi__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 5px;
  border-radius: var(--radius);
  background: var(--ui-nmi-surface);
  box-shadow: var(--ui-nmi-shadow);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-nmi__box:hover { box-shadow: var(--ui-nmi-shadow-hover); }
.ui-nmi__box:has(.ui-nmi__input:focus) { box-shadow: var(--ui-nmi-shadow-focus); }
.ui-nmi[data-invalid] .ui-nmi__box { background: var(--ui-nmi-danger-wash); box-shadow: 0 0 0 1px var(--ui-nmi-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-nmi[data-invalid] .ui-nmi__box:has(.ui-nmi__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmi-danger-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-nmi[data-readonly] .ui-nmi__box { background: var(--ui-nmi-readonly); box-shadow: 0 0 0 1px var(--ui-nmi-line); cursor: default; }
.ui-nmi[data-disabled] .ui-nmi__box { background: var(--ui-nmi-readonly); box-shadow: 0 0 0 1px var(--ui-nmi-line); cursor: not-allowed; }
.ui-nmi[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmi__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmi-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmi__input::placeholder { color: var(--ui-nmi-faint); opacity: 1; }
.ui-nmi__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmi__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmi-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmi__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmi__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmi-icon); }

/* \u2212 and +: two small buttons at the end */
.ui-nmi__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmi__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 10px);
  height: calc(var(--h) - 10px);
  max-width: 28px;
  max-height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 4px);
  background: transparent;
  color: var(--ui-nmi-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmi__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmi-wash); color: var(--ui-nmi-ink); }
.ui-nmi__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmi-press); }
.ui-nmi__step:focus-visible { outline: 2px solid var(--ui-nmi-focus); outline-offset: -2px; }
.ui-nmi__step[aria-disabled], .ui-nmi__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmi__step svg { display: block; transition: transform 120ms var(--ui-nmi-ease); }
.ui-nmi__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmi[data-readonly] .ui-nmi__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmi__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmi__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmi__message {
  margin: 0;
  padding: 0 2px;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-nmi-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmi-message 260ms var(--ui-nmi-ease);
}
.ui-nmi[data-invalid] .ui-nmi__message { color: var(--ui-nmi-danger); }

@keyframes ui-nmi-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmi * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmi__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmi {
  --ui-nmi-title: var(--aui-ink, #ededed);
  --ui-nmi-ink: var(--aui-ink, #ededed);
  --ui-nmi-subtle: var(--aui-muted, #8b8b92);
  --ui-nmi-faint: var(--aui-placeholder, #5c5c63);
  --ui-nmi-icon: var(--aui-muted, #8b8b92);
  --ui-nmi-surface: var(--aui-surface, #19191b);
  --ui-nmi-wash: #26262a;
  --ui-nmi-press: #2e2e33;
  --ui-nmi-readonly: #151517;
  --ui-nmi-line: var(--aui-border, #2a2a2e);
  --ui-nmi-shadow: 0 0 0 1px var(--ui-nmi-line);
  --ui-nmi-shadow-hover: 0 0 0 1px var(--aui-border-strong, #3a3a40);
  --ui-nmi-shadow-focus: 0 0 0 1px var(--aui-border-strong, #4e4e55);
  --ui-nmi-danger: var(--aui-danger, #ff8a7a);
  --ui-nmi-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-nmi-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmi-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-nmi-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;export{Ri as NumberInput};
