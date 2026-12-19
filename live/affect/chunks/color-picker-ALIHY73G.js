"use client";import{a as oe}from"./chunk-FYSIQCEG.js";import{b as W,c as ae}from"./chunk-GPAYZRJL.js";var g=W(oe()),l=W(ae()),X="#0190fe";function ce({value:e,defaultValue:r,onValueChange:i,alpha:u,presets:t,open:h,defaultOpen:c=!1,onOpenChange:p,label:s="Color",showValue:d=!0,size:m="md",side:f="bottom",align:b="start",name:M,className:k,disabled:v,ref:S,onClick:K,...L}){let[P,R]=Y(e,r??X,i),[_,z]=Y(h,c,p),D=(0,g.useId)(),A=(0,g.useRef)(null),a=(0,g.useRef)(null),n=(0,g.useRef)(null),w=(0,g.useRef)(z);w.current=z;let C=(0,g.useRef)(!_);_||(C.current=!0);let y=T(P),B=y?H(y,!1).toUpperCase():P,O=y&&u&&y.a<1?`${Math.round(y.a*100)}%`:null,U=o=>!!o&&(!!n.current?.contains(o)||!!A.current?.contains(o));return(0,g.useLayoutEffect)(()=>{let o=n.current;if(!_||!o)return;"showPopover"in o&&!o.matches(":popover-open")&&o.showPopover();let E=()=>{a.current&&se(o,a.current.getBoundingClientRect(),f,b)};E(),window.addEventListener("resize",E),window.addEventListener("scroll",E,!0);let I=typeof ResizeObserver>"u"?null:new ResizeObserver(E);return I?.observe(o),()=>{window.removeEventListener("resize",E),window.removeEventListener("scroll",E,!0),I?.disconnect(),"hidePopover"in o&&o.isConnected&&o.matches(":popover-open")&&o.hidePopover()}},[_,f,b]),(0,g.useEffect)(()=>{let o=n.current;if(!_||!o)return;C.current&&!o.contains(document.activeElement)&&o.querySelector("[role=slider]")?.focus({preventScroll:!0}),C.current=!1;let E=()=>w.current(!1),I=o.contains(document.activeElement),J=()=>I=!0,Q=x=>I=!!x.relatedTarget&&o.contains(x.relatedTarget);o.addEventListener("focusin",J),o.addEventListener("focusout",Q);let Z=x=>{U(x.target)||E()},ee=x=>{if(x.key!=="Escape"||x.defaultPrevented)return;x.preventDefault(),x.stopPropagation();let $=U(document.activeElement);E(),$&&a.current?.focus({preventScroll:!0})},te=x=>{let $=x.relatedTarget;U(x.target)&&$&&!U($)&&E()};return document.addEventListener("pointerdown",Z,!0),window.addEventListener("keydown",ee,!0),document.addEventListener("focusout",te),()=>{document.removeEventListener("pointerdown",Z,!0),window.removeEventListener("keydown",ee,!0),document.removeEventListener("focusout",te),o.removeEventListener("focusin",J),o.removeEventListener("focusout",Q);let x=a.current;I&&window.setTimeout(()=>{let $=document.activeElement;x?.isConnected&&(!$||$===document.body)&&x.focus({preventScroll:!0})})}},[_]),(0,l.jsxs)("span",{ref:A,className:["ui-clp",k].filter(Boolean).join(" "),"data-size":m==="sm"?"sm":"md",children:[(0,l.jsx)("style",{href:"ui-color-picker",precedence:"default",children:ne}),(0,l.jsxs)("button",{...L,ref:o=>{a.current=o,typeof S=="function"?S(o):S&&(S.current=o)},type:"button",className:"ui-clp__trigger","data-bare":!d||void 0,disabled:v,"aria-haspopup":"dialog","aria-expanded":_,"aria-controls":_?`${D}-card`:void 0,onClick:o=>{K?.(o),o.defaultPrevented||z(!_)},children:[(0,l.jsx)("span",{className:"ui-clp__swatch",style:{"--ui-clp-c":y?G(y):P},"aria-hidden":"true"}),(0,l.jsxs)("span",{className:d?"ui-clp__value":"ui-clp__sr",children:[(0,l.jsxs)("span",{className:"ui-clp__sr",children:[s,": "]}),B,O&&(0,l.jsxs)("span",{className:"ui-clp__alpha",children:[" ",O]})]})]}),M&&(0,l.jsx)("input",{type:"hidden",name:M,value:y?H(y,!!u):P}),_&&(0,l.jsx)("div",{ref:n,id:`${D}-card`,className:"ui-clp__pop",role:"dialog","aria-label":s,popover:"manual","data-side":f,"data-align":b,children:(0,l.jsx)(ie,{value:P,onChange:R,alpha:u,presets:t})})]})}function de({value:e,defaultValue:r,onValueChange:i,alpha:u,presets:t,className:h,...c}){let[p,s]=Y(e,r??X,i);return(0,l.jsxs)("div",{...c,className:["ui-clp","ui-clp--inline",h].filter(Boolean).join(" "),children:[(0,l.jsx)("style",{href:"ui-color-picker",precedence:"default",children:ne}),(0,l.jsx)(ie,{value:p,onChange:s,alpha:u,presets:t})]})}function ie({value:e,onChange:r,alpha:i,presets:u}){let[t,h]=(0,g.useState)(()=>F(T(e)??T(X),0,i)),[c,p]=(0,g.useState)(e),[s,d]=(0,g.useState)(null),m=(0,g.useRef)(null),f=(0,g.useRef)(null),b=(0,g.useRef)(null);if(e!==c){p(e);let a=T(e);a&&H(a,!!i)!==H(q(t),!!i)&&h(F(a,t.h,i,t.s))}let M=q(t),k=H(M,!!i),v=a=>{h(a);let n=H(q(a),!!i);n!==e&&r(n)},S=Math.round(t.s*100),K=Math.round(t.v*100),L=Math.round(t.h),P=Math.round(t.a*100),R=(u??[]).map(a=>typeof a=="string"?{value:a,label:a.toUpperCase()}:a),_=R.findIndex(a=>{let n=T(a.value);return!!n&&H(n,!!i)===k}),[z,D]=(0,g.useState)(!1),A=a=>{let n=T(a);return n&&v(F(i?n:{...n,a:1},t.h,i,t.s)),!!n};return(0,l.jsxs)("div",{className:"ui-clp__panel",style:{"--ui-clp-c":G(M),"--ui-clp-solid":G({...M,a:1}),"--ui-clp-hue":`hsl(${L} 100% 50%)`},children:[(0,l.jsx)("div",{ref:m,className:"ui-clp__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":S,"aria-valuetext":`Saturation ${S}%, brightness ${K}%`,...j(m,(a,n)=>v({...t,s:a,v:1-n}),!0),onKeyDown:a=>{let n=a.shiftKey?10:1,C={ArrowRight:[n,0],ArrowLeft:[-n,0],ArrowUp:[0,n],ArrowDown:[0,-n],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[a.key];C&&(a.preventDefault(),v({...t,s:N(S+C[0],0,100)/100,v:N(K+C[1],0,100)/100}))},children:(0,l.jsx)("span",{className:"ui-clp__thumb",style:{left:`${t.s*100}%`,top:`${(1-t.v)*100}%`}})}),(0,l.jsx)("div",{ref:f,className:"ui-clp__slider ui-clp__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":L,"aria-valuetext":`${L}\xB0, ${ue(L)}`,...j(f,a=>v({...t,h:a*360})),onKeyDown:a=>{let n=re(a,L,360);n!=null&&v({...t,h:n})},children:(0,l.jsx)("span",{className:"ui-clp__knob",style:{"--p":t.h/360,background:`hsl(${L} 100% 50%)`}})}),i&&(0,l.jsx)("div",{ref:b,className:"ui-clp__slider ui-clp__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":P,"aria-valuetext":`${P}%`,...j(b,a=>v({...t,a:Math.round(a*100)/100})),onKeyDown:a=>{let n=re(a,P,100);n!=null&&v({...t,a:n/100})},children:(0,l.jsx)("span",{className:"ui-clp__knob",style:{"--p":t.a}})}),(0,l.jsxs)("div",{className:"ui-clp__fields",children:[(0,l.jsx)("span",{className:"ui-clp__preview","aria-hidden":"true"}),(0,l.jsxs)("label",{className:"ui-clp__hex","data-invalid":z||void 0,children:[(0,l.jsx)("span",{className:"ui-clp__hash","aria-hidden":"true",children:"#"}),(0,l.jsx)("input",{className:"ui-clp__input",value:s??k.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":z||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:a=>{let n=a.target.value;d(n),D(!1),le.test(n.trim())&&A(n)},onBlur:()=>{s!=null&&A(s),d(null),D(!1)},onKeyDown:a=>{a.key!=="Enter"||s==null||(a.preventDefault(),A(s)?d(null):D(!0))}})]}),i&&(0,l.jsxs)("span",{className:"ui-clp__pct",children:[P,"%"]})]}),R.length>0&&(0,l.jsx)("div",{className:"ui-clp__presets",role:"radiogroup","aria-label":"Presets",children:R.map((a,n)=>(0,l.jsx)("button",{type:"button",role:"radio",className:"ui-clp__preset","aria-checked":n===_,"aria-label":a.label,title:a.label,tabIndex:n===(_>=0?_:0)?0:-1,style:{"--ui-clp-p":a.value},onClick:()=>{let w=T(a.value);w&&v(F(i?w:{...w,a:1},t.h,i,t.s))},onKeyDown:w=>{let C=getComputedStyle(w.currentTarget).direction==="rtl",y={ArrowRight:C?-1:1,ArrowDown:1,ArrowLeft:C?1:-1,ArrowUp:-1}[w.key],B=w.key==="Home"?0:w.key==="End"?R.length-1:y!=null?(n+y+R.length)%R.length:null;if(B==null)return;w.preventDefault();let O=w.currentTarget.parentElement?.children[B];O?.focus(),O?.click()}},`${a.value}-${n}`))})]})}function j(e,r,i=!1){let u=t=>{let h=e.current;if(!h)return;let c=h.getBoundingClientRect(),p=i?0:c.height/2,s=N((t.clientX-c.left-p)/Math.max(1,c.width-p*2),0,1),d=N((t.clientY-c.top)/Math.max(1,c.height),0,1);r(s,d)};return{onPointerDown:t=>{t.button===0&&(e.current?.setPointerCapture(t.pointerId),e.current?.focus({preventScroll:!0}),t.preventDefault(),u(t))},onPointerMove:t=>{e.current?.hasPointerCapture(t.pointerId)&&u(t)},onPointerUp:t=>{e.current?.hasPointerCapture(t.pointerId)&&e.current.releasePointerCapture(t.pointerId)}}}function re(e,r,i){let u=e.shiftKey?10:1,t={ArrowRight:r+u,ArrowUp:r+u,ArrowLeft:r-u,ArrowDown:r-u,PageUp:r+10,PageDown:r-10,Home:0,End:i};return e.key in t?(e.preventDefault(),N(t[e.key],0,i)):null}function Y(e,r,i){let[u,t]=(0,g.useState)(r),h=e!==void 0;return[h?e:u,p=>{h||t(p),i?.(p)}]}function se(e,r,i,u){let c=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";let s=e.offsetWidth,d=e.offsetHeight,m={bottom:p-r.bottom-6-8,top:r.top-6-8},f=i;m[f]<d&&m[f==="top"?"bottom":"top"]>m[f]&&(f=f==="top"?"bottom":"top");let b=Math.min(d,Math.max(160,m[f])),M=f==="bottom"?r.bottom+6:r.top-6-b,k=u,v=k==="start"?r.left:r.right-s;k==="start"&&v+s>c-8&&r.right-s>=8?(k="end",v=r.right-s):k==="end"&&v<8&&r.left+s<=c-8&&(k="start",v=r.left),v=Math.min(Math.max(8,v),c-8-s),d>b&&(e.style.maxHeight=`${b}px`),e.style.top=`${Math.round(M)}px`,e.style.left=`${Math.round(v)}px`,e.dataset.side=f,e.dataset.align=k}var N=(e,r,i)=>Math.min(i,Math.max(r,e)),V=e=>Math.round(N(e,0,255)).toString(16).padStart(2,"0"),le=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,pe=/^-?(\d+\.?\d*|\.\d+)%?$/;function T(e){let r=String(e??"").trim().toLowerCase(),i=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(r)?.[1];if(i){let p=i.length<=4?[...i].map(d=>d+d).join(""):i,s=d=>parseInt(p.slice(d,d+2),16);return{r:s(0),g:s(2),b:s(4),a:p.length===8?s(6)/255:1}}let u=/^rgba?\(([^)]*)\)$/.exec(r)?.[1];if(u==null)return null;let t=u.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(t.length!==3&&t.length!==4||!t.every(p=>pe.test(p)))return null;let h=p=>N(Math.round(p.endsWith("%")?parseFloat(p)*2.55:parseFloat(p)),0,255),c=t[3]==null?1:N(t[3].endsWith("%")?parseFloat(t[3])/100:parseFloat(t[3]),0,1);return{r:h(t[0]),g:h(t[1]),b:h(t[2]),a:c}}var H=(e,r)=>`#${V(e.r)}${V(e.g)}${V(e.b)}${r&&e.a<1?V(e.a*255):""}`,G=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function q({h:e,s:r,v:i,a:u}){let t=h=>{let c=(h+e/60)%6;return Math.round((i-i*r*Math.max(0,Math.min(c,4-c,1)))*255)};return{r:t(5),g:t(3),b:t(1),a:u}}function F({r:e,g:r,b:i,a:u},t,h,c=0){let p=e/255,s=r/255,d=i/255,m=Math.max(p,s,d),f=m-Math.min(p,s,d),b=t;return f>0&&(b=m===p?(s-d)/f%6:m===s?(d-p)/f+2:(p-s)/f+4,b=(b*60+360)%360),{h:b,s:m===0?c:f/m,v:m,a:h?u:1}}var ue=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",ne=`
/* Colors and motion as variables \u2013 override them on .ui-clp (see Theming in the docs) */
.ui-clp {
  --ui-clp-ink: var(--aui-ink, #171717);
  --ui-clp-strong: var(--aui-ink, #171717);
  --ui-clp-muted: var(--aui-muted, #8f8f8f);
  --ui-clp-surface: var(--aui-surface, #ffffff);
  --ui-clp-overlay: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-clp-hover: rgba(0, 0, 0, 0.04);
  --ui-clp-hairline: rgba(0, 0, 0, 0.08);
  --ui-clp-check: #e6e6e6;
  --ui-clp-shadow: 0 0 0 1px var(--aui-border, #e6e6e8), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-clp-shadow-hover: 0 0 0 1px var(--aui-border-strong, #d4d4d8), 0 1px 2px rgba(0, 0, 0, 0.05);
  --ui-clp-edge-focus: 0 0 0 1px var(--aui-border-strong, #b4b4bb), 0 1px 2px rgba(0, 0, 0, 0.05);
  --ui-clp-danger-edge: #f04438;
  --ui-clp-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-clp-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-clp-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-clp-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;

  --h: 32px;
  --radius: var(--aui-radius, 9px);

  position: relative;
  display: inline-flex;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-clp-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-clp[data-size="sm"] { --h: 28px; --radius: calc(var(--aui-radius, 9px) - 1px); }
.ui-clp--inline { display: block; }
.ui-clp *, .ui-clp *::before, .ui-clp *::after { box-sizing: border-box; }
.ui-clp__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* The button: white with a 1px edge, the swatch and the hex in a fixed-width face, so it never jumps */
.ui-clp__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: var(--h);
  margin: 0;
  padding: 0 12px 0 8px;
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-clp-surface);
  box-shadow: var(--ui-clp-shadow);
  font: inherit;
  color: var(--ui-clp-strong);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease;
}
.ui-clp[data-size="sm"] .ui-clp__trigger { padding: 0 10px 0 6px; }
.ui-clp__trigger[data-bare] { justify-content: center; width: var(--h); padding: 0; }
.ui-clp__trigger:hover:not(:disabled), .ui-clp__trigger[aria-expanded="true"] { box-shadow: var(--ui-clp-shadow-hover); }
.ui-clp__trigger:disabled { opacity: 0.5; cursor: not-allowed; }
.ui-clp__trigger:focus-visible { outline: 2px solid var(--ui-clp-focus); outline-offset: 2px; }

/* A swatch over a checkerboard, so a see-through color reads as see-through */
.ui-clp__swatch, .ui-clp__preview {
  flex: none;
  background: linear-gradient(var(--ui-clp-c), var(--ui-clp-c)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clp-hairline);
}
.ui-clp__swatch { width: 18px; height: 18px; border-radius: 6px; }
.ui-clp[data-size="sm"] .ui-clp__swatch { width: 16px; height: 16px; border-radius: 5px; }
.ui-clp__value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--ui-clp-mono); font-size: 12px; font-weight: 500; letter-spacing: 0; }
.ui-clp__alpha { color: var(--ui-clp-muted); }

/* The card in the top layer: a 1px edge and a deeper drop */
.ui-clp__pop {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 14px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-clp-overlay);
  box-shadow: var(--ui-clp-pop-shadow);
  color: var(--ui-clp-ink);
  font: inherit;
  overflow: auto;
  overscroll-behavior: contain;
  transform-origin: top left;
  animation: ui-clp-in 220ms var(--ui-clp-ease) both;
}
.ui-clp__pop::backdrop { display: none; }
.ui-clp__pop[data-align="end"] { transform-origin: top right; }
.ui-clp__pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-clp-in-up; }
.ui-clp__pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }

.ui-clp__panel { display: grid; gap: 14px; width: 236px; max-width: 100%; }
.ui-clp--inline .ui-clp__panel { width: 100%; }

/* Saturation left to right, brightness bottom to top, over the hue */
.ui-clp__area {
  position: relative;
  height: 152px;
  border-radius: calc(var(--radius) + 1px);
  background: linear-gradient(to top, #000, rgba(0, 0, 0, 0)), linear-gradient(to right, #fff, rgba(255, 255, 255, 0)), var(--ui-clp-hue);
  box-shadow: inset 0 0 0 1px var(--ui-clp-hairline);
  cursor: crosshair;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.ui-clp__thumb, .ui-clp__knob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  box-shadow: 0 0 0 2px #fff, 0 0 0 2.5px rgba(0, 0, 0, 0.18), 0 1px 4px 1px rgba(0, 0, 0, 0.24);
}
.ui-clp__thumb { width: 12px; height: 12px; margin: -6px 0 0 -6px; background: var(--ui-clp-solid); }

/* The sliders: a 12px rail, the knob stops half its height from each end */
.ui-clp__slider { position: relative; height: 12px; border-radius: 999px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: inset 0 0 0 1px var(--ui-clp-hairline); }
.ui-clp__slider--hue { background: linear-gradient(to right, #f00 0%, #ff0 16.67%, #0f0 33.33%, #0ff 50%, #00f 66.67%, #f0f 83.33%, #f00 100%); }
.ui-clp__slider--alpha { background: linear-gradient(to right, transparent, var(--ui-clp-solid)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px; }
.ui-clp__knob { top: 50%; left: calc(6px + (100% - 12px) * var(--p)); width: 16px; height: 16px; margin: -8px 0 0 -8px; background: transparent; }
.ui-clp__slider--alpha .ui-clp__knob { background: linear-gradient(var(--ui-clp-c), var(--ui-clp-c)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 6px 6px; }
.ui-clp__area:focus-visible, .ui-clp__slider:focus-visible { outline: 2px solid var(--ui-clp-focus); outline-offset: 2px; }

/* The hex field: no ring, only its edge firms up */
.ui-clp__fields { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-clp__preview { width: 32px; height: 32px; border-radius: var(--radius); }
.ui-clp__hex {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--radius);
  background: var(--ui-clp-surface);
  box-shadow: var(--ui-clp-shadow);
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-clp__hex:hover { box-shadow: var(--ui-clp-shadow-hover); }
.ui-clp__hex:focus-within { box-shadow: var(--ui-clp-edge-focus); }
.ui-clp__hex[data-invalid] { box-shadow: 0 0 0 1px var(--ui-clp-danger-edge); }
.ui-clp__hash { flex: none; font-family: var(--ui-clp-mono); font-size: 12px; color: var(--ui-clp-muted); }
.ui-clp__input {
  flex: 1 1 auto;
  width: 0;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font-family: var(--ui-clp-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-clp-strong);
}
.ui-clp__pct { flex: none; width: 36px; font-size: 12px; line-height: 16px; text-align: end; font-variant-numeric: tabular-nums; color: var(--ui-clp-muted); }

/* Presets: round swatches; the chosen one gets a ring in its own color */
.ui-clp__presets { display: flex; flex-wrap: wrap; gap: 8px; padding: 2px; }
.ui-clp__preset {
  flex: none;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(var(--ui-clp-p), var(--ui-clp-p)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clp-hairline);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 140ms var(--ui-clp-ease), box-shadow 140ms ease;
}
.ui-clp__preset:hover { transform: scale(1.1); }
.ui-clp__preset[aria-checked="true"] { box-shadow: inset 0 0 0 0.5px var(--ui-clp-hairline), 0 0 0 2px var(--ui-clp-overlay), 0 0 0 3.5px var(--ui-clp-p); }
.ui-clp__preset:focus-visible { outline: 2px solid var(--ui-clp-focus); outline-offset: 2px; }

@keyframes ui-clp-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-clp-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: a bigger button, thumbs and swatches, and 16px in the field so iOS doesn't zoom in */
@media (pointer: coarse) {
  .ui-clp { --h: 40px; }
  .ui-clp[data-size="sm"] { --h: 36px; }
  .ui-clp__area { height: 176px; }
  .ui-clp__slider { height: 14px; }
  .ui-clp__knob { left: calc(7px + (100% - 14px) * var(--p)); width: 20px; height: 20px; margin: -10px 0 0 -10px; }
  .ui-clp__thumb { width: 16px; height: 16px; margin: -8px 0 0 -8px; }
  .ui-clp__panel { gap: 14px; }
  .ui-clp__hex, .ui-clp__preview { height: 40px; }
  .ui-clp__preview { width: 40px; }
  .ui-clp__input { font-size: 16px; }
  .ui-clp__presets { gap: 10px; }
  .ui-clp__preset { width: 28px; height: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-clp__pop { animation-duration: 1ms; }
  .ui-clp__preset { transition: none; }
  .ui-clp__preset:hover { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-clp {
  --ui-clp-ink: var(--aui-ink, #ededed);
  --ui-clp-strong: var(--aui-ink, #ededed);
  --ui-clp-muted: var(--aui-muted, #8b8b92);
  --ui-clp-surface: var(--aui-surface, #1c1c1e);
  --ui-clp-overlay: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-clp-hover: rgba(255, 255, 255, 0.06);
  --ui-clp-hairline: rgba(255, 255, 255, 0.1);
  --ui-clp-shadow: 0 0 0 1px var(--aui-border, #2a2a2e);
  --ui-clp-shadow-hover: 0 0 0 1px var(--aui-border-strong, #3a3a40);
  --ui-clp-edge-focus: 0 0 0 1px var(--aui-border-strong, #4a4a52);
  --ui-clp-danger-edge: rgba(255, 99, 105, 0.8);
  --ui-clp-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-clp-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{ce as ColorPicker,de as ColorPickerPanel};
