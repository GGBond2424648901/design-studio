"use client";import{a as I}from"./chunk-FYSIQCEG.js";import{b as N,c as B}from"./chunk-GPAYZRJL.js";var s=N(I()),H=N(B()),j=(0,s.createContext)(null),R=.01,A="data-rsz-panel";function F({direction:i="horizontal",onLayout:u,keyboardStep:_=5,className:k,style:g,children:p,ref:z,...M}){let a=(0,s.useRef)(null),h=(0,s.useRef)(new Map).current,[v,w]=(0,s.useState)({}),e=(0,s.useRef)(v);e.current=v;let[f,x]=(0,s.useState)(0),P=(0,s.useRef)(u);P.current=u;let C=(0,s.useRef)(0),E=(0,s.useCallback)(()=>a.current?[...a.current.children].filter(l=>l.hasAttribute(A)).map(l=>l.getAttribute(A)):[],[]);(0,s.useLayoutEffect)(()=>{let l=E(),t=e.current;if(!l.length)return;for(let r of[...h.keys()])l.includes(r)||h.delete(r);let n=l.filter(r=>t[r]!=null||h.get(r)?.initial!=null),o=n.reduce((r,y)=>r+(t[y]??h.get(y).initial),0),d=l.length>n.length?Math.max(0,100-o)/(l.length-n.length):0,c=l.map(r=>t[r]??h.get(r)?.initial??d),b=c.reduce((r,y)=>r+y,0)||1;c=c.map(r=>r*100/b),l.length===Object.keys(t).length&&l.every((r,y)=>Math.abs((t[r]??-1)-c[y])<R)||w(Object.fromEntries(l.map((r,y)=>[r,c[y]])))},[f,E,h]);let S=(0,s.useCallback)(()=>(x(l=>l+1),()=>x(l=>l+1)),[]),W=(0,s.useMemo)(()=>({direction:i,sizes:v,configs:h,step:_,register:S,read:()=>E().map(l=>e.current[l]??0),dragging:l=>a.current?.toggleAttribute("data-resizing",l),resize:(l,t,n)=>{let o=E(),d=O(l),c=d?o.indexOf(d):-1;if(c<0||c>=o.length-1)return;let b=o.map(T=>e.current[T]??0),m=t(b,o.map(T=>h.get(T)??{min:0,max:100,collapsible:!1,collapsed:0}),c);if(!m||m.every((T,K)=>Math.abs(T-b[K])<R))return;let r=a.current;r&&n&&(r.setAttribute("data-snap",""),window.clearTimeout(C.current),C.current=window.setTimeout(()=>r.removeAttribute("data-snap"),240));let y=Object.fromEntries(o.map((T,K)=>[T,m[K]]));e.current=y,w(y),P.current?.(m.map(T=>Math.round(T*100)/100))}}),[i,v,h,_,S,E]),G=(0,s.useCallback)(l=>{a.current=l,X(z,l)},[z]);return(0,H.jsxs)(j.Provider,{value:W,children:[(0,H.jsx)("style",{href:"ui-resizable",precedence:"default",children:Y}),(0,H.jsx)("div",{ref:G,className:["ui-rsz",k].filter(Boolean).join(" "),"data-direction":i,style:g,...M,children:p})]})}function $({defaultSize:i,minSize:u=0,maxSize:_=100,collapsible:k=!1,collapsedSize:g=0,id:p,className:z,style:M,children:a,...h}){let v=(0,s.useContext)(j),w=(0,s.useId)(),e=p??w,f=L(u,0,100);v?.configs.set(e,{min:f,max:L(_,f,100),collapsible:k,collapsed:L(g,0,f),initial:i}),(0,s.useLayoutEffect)(()=>{if(v)return v.register()},[e]);let x=v?.sizes[e]??i,P=v?.configs.get(e),C=!!P?.collapsible&&x!=null&&x<=P.collapsed+R,E=C&&x<=R;return(0,H.jsx)("div",{id:e,className:["ui-rsz__panel",z].filter(Boolean).join(" "),[A]:e,"data-collapsed":C?"":void 0,inert:E||void 0,style:{flex:`${x??1} 1 0px`,...M},...h,children:a})}function q({withHandle:i=!1,className:u,"aria-label":_,...k}){let g=(0,s.useContext)(j),p=(0,s.useRef)(null),z=(0,s.useRef)(null),M=(0,s.useRef)({}),[a,h]=(0,s.useState)({}),[v,w]=(0,s.useState)(!1),e=(g?.direction??"horizontal")==="horizontal";if((0,s.useLayoutEffect)(()=>{let t=p.current;if(!t)return;let n=O(t)??void 0,o=U(t)??void 0;(n!==a.before||o!==a.after)&&h({before:n,after:o})}),!g)return null;let f=a.before?g.configs.get(a.before):void 0,x=a.before?g.sizes[a.before]:void 0,P=()=>e&&!!p.current&&getComputedStyle(p.current).direction==="rtl",C=t=>{let n=p.current,o=n?.parentElement;if(t.button!==0||!n||!o)return;t.preventDefault(),n.focus({preventScroll:!0});let d=o.getBoundingClientRect(),c=e?d.width/(o.offsetWidth||1):d.height/(o.offsetHeight||1),b=[...o.children].filter(m=>m.hasAttribute(A)).reduce((m,r)=>m+(e?r.offsetWidth:r.offsetHeight),0)*(c||1);z.current={pos:e?t.clientX:t.clientY,px:Math.max(1,b),sizes:g.read(),sign:P()?-1:1},n.setPointerCapture(t.pointerId),w(!0),g.dragging(!0)},E=t=>{let n=z.current;if(!n||!p.current||!n.sizes.length)return;let o=((e?t.clientX:t.clientY)-n.pos)/n.px*100*n.sign;g.resize(p.current,(d,c,b)=>D(n.sizes,c,b,o))},S=()=>{z.current&&(z.current=null,w(!1),g.dragging(!1))},W=()=>{let t=p.current;t&&g.resize(t,(n,o,d)=>{let c=o[d].collapsible?d:o[d+1].collapsible?d+1:-1;if(c<0)return null;let b=o[c],m=c===d?a.before:a.after,r=c===d?1:-1;if(n[c]<=b.collapsed+R){let y=L(M.current[m??""]??b.initial??b.min,b.min,b.max);return D(n,o,d,(y-n[c])*r,!0)}return m&&(M.current[m]=n[c]),D(n,o,d,(b.collapsed-n[c])*r)},!0)},G=t=>{let n=p.current;if(!n)return;let o=g.step*(t.shiftKey?2:1),d=e?P()?"ArrowRight":"ArrowLeft":"ArrowUp",c=e?P()?"ArrowLeft":"ArrowRight":"ArrowDown";t.key===d||t.key===c?(t.preventDefault(),g.resize(n,(b,m,r)=>D(b,m,r,t.key===c?o:-o,!0),!0)):t.key==="Home"||t.key==="End"?(t.preventDefault(),g.resize(n,(b,m,r)=>D(b,m,r,(t.key==="Home"?m[r].min:m[r].max)-b[r],!0),!0)):t.key==="Enter"&&(t.preventDefault(),W())},l=()=>{let t=p.current;t&&g.resize(t,(n,o,d)=>o[d].initial==null?null:D(n,o,d,o[d].initial-n[d],!0),!0)};return(0,H.jsx)("div",{ref:p,className:["ui-rsz__handle",u].filter(Boolean).join(" "),role:"separator",tabIndex:0,"aria-orientation":e?"vertical":"horizontal","aria-label":_??"Resize","aria-controls":a.before,"aria-valuenow":x!=null?Math.round(x):void 0,"aria-valuemin":f?Math.round(f.collapsible?f.collapsed:f.min):0,"aria-valuemax":f?Math.round(f.max):100,"data-dragging":v||void 0,onPointerDown:C,onPointerMove:E,onPointerUp:S,onPointerCancel:S,onLostPointerCapture:S,onDoubleClick:l,onKeyDown:G,...k,children:i&&(0,H.jsx)("span",{className:"ui-rsz__grip","aria-hidden":"true"})})}var L=(i,u,_)=>Math.min(_,Math.max(u,i));function O(i){let u=i.previousElementSibling;for(;u&&!u.hasAttribute(A);)u=u.previousElementSibling;return u?.getAttribute(A)??null}function U(i){let u=i.nextElementSibling;for(;u&&!u.hasAttribute(A);)u=u.nextElementSibling;return u?.getAttribute(A)??null}function D(i,u,_,k,g=!1){let p=i.slice();if(Math.abs(k)<R)return p;let z=k>0?_:_+1,M=[];if(k>0)for(let e=_+1;e<i.length;e++)M.push(e);else for(let e=_;e>=0;e--)M.push(e);let a=u[z],h=Math.abs(k),v=a.collapsible&&i[z]<=a.collapsed+R&&a.min>a.collapsed;if(v){if(!g&&h<(a.min-a.collapsed)/2)return p;h=Math.max(h,a.min-a.collapsed)}if(h=Math.min(h,a.max-i[z]),h<=R)return p;let w=0;for(let e of M){let f=u[e],x=h-w;if(x<=R)break;let P=Math.max(0,i[e]-f.min),C=!(f.collapsible&&i[e]<=f.collapsed+R);if(e===M[0]&&f.collapsible&&C&&x>P+(f.min-f.collapsed)/2&&i[z]+(i[e]-f.collapsed)<=a.max+R){w+=i[e]-f.collapsed,p[e]=f.collapsed;break}if(!C)continue;let E=Math.min(P,x);p[e]=i[e]-E,w+=E}return v&&w<a.min-a.collapsed-R?i.slice():(p[z]=i[z]+w,p)}function X(i,u){typeof i=="function"?i(u):i&&(i.current=u)}var Y=`
/* Colors as variables \u2013 override them on .ui-rsz (see Theming in the docs) */
.ui-rsz {
  --ui-rsz-line: var(--aui-border, #ececec);
  --ui-rsz-line-active: #c4c4c8;
  --ui-rsz-grip: var(--aui-surface, #ffffff);
  --ui-rsz-grip-edge: #e1e1e4;
  --ui-rsz-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rsz-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rsz[data-direction="vertical"] { flex-direction: column; }
.ui-rsz *, .ui-rsz *::before, .ui-rsz *::after { box-sizing: border-box; }
.ui-rsz[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rsz[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rsz[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rsz[data-resizing] > .ui-rsz__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rsz__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rsz[data-snap] > .ui-rsz__panel { transition: flex-grow 220ms var(--ui-rsz-ease); }

/* The handle: a 1px line in the layout, a 12px grab strip over it */
.ui-rsz__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rsz-line);
  transition: border-color 150ms ease;
}
.ui-rsz[data-direction="horizontal"] > .ui-rsz__handle { width: 0; border-inline-start-width: 1px; cursor: col-resize; }
.ui-rsz[data-direction="vertical"] > .ui-rsz__handle { height: 0; border-top-width: 1px; cursor: row-resize; }
.ui-rsz__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rsz[data-direction="horizontal"] > .ui-rsz__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rsz[data-direction="vertical"] > .ui-rsz__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rsz__handle:hover { border-color: var(--ui-rsz-line-active); transition-delay: 120ms; }
.ui-rsz__handle[data-dragging], .ui-rsz__handle:focus-visible { border-color: var(--ui-rsz-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rsz__handle:focus-visible::after { outline: 2px solid var(--ui-rsz-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line, a 1px edge */
.ui-rsz__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rsz-grip);
  box-shadow: 0 0 0 1px var(--ui-rsz-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rsz[data-direction="horizontal"] .ui-rsz__grip { width: 8px; height: 28px; }
.ui-rsz[data-direction="vertical"] .ui-rsz__grip { width: 28px; height: 8px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rsz[data-direction="horizontal"] > .ui-rsz__handle::after { left: -12px; right: -12px; }
  .ui-rsz[data-direction="vertical"] > .ui-rsz__handle::after { top: -12px; bottom: -12px; }
  .ui-rsz[data-direction="horizontal"] .ui-rsz__grip { width: 10px; height: 36px; }
  .ui-rsz[data-direction="vertical"] .ui-rsz__grip { width: 36px; height: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rsz[data-snap] > .ui-rsz__panel { transition: none; }
  .ui-rsz__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rsz__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rsz {
  --ui-rsz-line: var(--aui-border, #26262a);
  --ui-rsz-line-active: #4a4a50;
  --ui-rsz-grip: var(--aui-surface, #1c1c1e);
  --ui-rsz-grip-edge: #34343a;
  --ui-rsz-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;export{q as ResizableHandle,$ as ResizablePanel,F as ResizablePanelGroup};
