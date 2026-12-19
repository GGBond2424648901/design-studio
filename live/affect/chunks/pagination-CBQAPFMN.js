"use client";import{a as D}from"./chunk-FYSIQCEG.js";import{b as N,c as I}from"./chunk-GPAYZRJL.js";var a=N(D()),e=N(I()),s=new Intl.NumberFormat("en-US");function V({page:u,onPageChange:t,total:o,pageSize:f=20,pageCount:g,pageSizes:h,onPageSizeChange:x,siblings:C=1,compact:m=!1,disabled:c=!1,className:T,"aria-label":$="Pagination",ref:_,...z}){let E=(0,a.useId)(),d=Math.max(1,Math.floor(f)||1),p=o!=null&&Number.isFinite(o)?Math.max(0,Math.floor(o)):null,l=Math.max(1,p!=null?Math.ceil(p/d):Math.floor(g??1)||1),i=Math.min(l,Math.max(1,Math.floor(u)||1)),P=Math.max(0,Math.floor(C)||0),b=(0,a.useRef)(null),[S,w]=(0,a.useState)(!1),W=(0,a.useRef)(0),k=`${l}|${P}|${m}`,[j,B]=(0,a.useState)(k);j!==k&&(B(k),w(!1)),(0,a.useLayoutEffect)(()=>{let n=b.current;!n||S||m||n.scrollWidth>n.clientWidth+1&&(W.current=n.clientWidth,w(!0))}),(0,a.useEffect)(()=>{let n=b.current;if(!n||typeof ResizeObserver>"u")return;let r=new ResizeObserver(()=>{n.clientWidth>W.current+1&&w(!1)});return r.observe(n),()=>r.disconnect()},[]);let y=(0,a.useRef)(!1);(0,a.useLayoutEffect)(()=>{y.current&&(y.current=!1,b.current?.querySelector(`[data-page="${i}"]`)?.focus({preventScroll:!0}))},[i]);let M=(n,r=!1)=>{if(c)return;let v=Math.min(l,Math.max(1,n));v!==i&&(y.current=r&&!!b.current?.contains(document.activeElement),t(v))},O=p===0?0:(i-1)*d+1,q=p==null?0:Math.min(i*d,p),A=!m&&!S,R=h?.length?[...new Set([...h,d])].filter(n=>n>0).sort((n,r)=>n-r):null;return(0,e.jsxs)("nav",{...z,ref:n=>{b.current=n,typeof _=="function"?_(n):_&&(_.current=n)},"aria-label":$,className:["ui-pgn",T].filter(Boolean).join(" "),"data-disabled":c||void 0,style:{...z.style,"--ui-pgn-digits":s.format(l).length},children:[(0,e.jsx)("style",{href:"ui-pagination",precedence:"default",children:U}),(0,e.jsxs)("div",{className:"ui-pgn__info",children:[R&&(0,e.jsxs)("label",{className:"ui-pgn__size",children:[(0,e.jsx)("span",{className:"ui-pgn__size-label",children:"Rows per page"}),(0,e.jsxs)("span",{className:"ui-pgn__select",children:[(0,e.jsx)("select",{id:`${E}-size`,value:d,disabled:c,onChange:n=>{let r=Number(n.target.value);x?.(r);let v=Math.floor((i-1)*d/r)+1;v!==i&&t(v)},children:R.map(n=>(0,e.jsx)("option",{value:n,children:s.format(n)},n))}),(0,e.jsx)(H,{})]})]}),(0,e.jsx)("span",{className:"ui-pgn__range","aria-live":"polite","aria-atomic":"true",children:p!=null?p===0?"0 of 0":(0,e.jsxs)(e.Fragment,{children:[s.format(O),"\u2013",s.format(q)," ",(0,e.jsx)("span",{className:"ui-pgn__of",children:"of"})," ",s.format(p)]}):(0,e.jsxs)(e.Fragment,{children:["Page ",s.format(i)," ",(0,e.jsx)("span",{className:"ui-pgn__of",children:"of"})," ",s.format(l)]})})]}),(0,e.jsxs)("ul",{className:"ui-pgn__pages",children:[(0,e.jsx)("li",{children:(0,e.jsx)("button",{type:"button",className:"ui-pgn__step","aria-label":"Previous page","aria-disabled":c||i<=1||void 0,onClick:()=>M(i-1),children:(0,e.jsx)(L,{dir:"left"})})}),A&&F(i,l,P).map((n,r)=>n===0?(0,e.jsx)("li",{className:"ui-pgn__gap","aria-hidden":"true",children:"\u2026"},r):(0,e.jsx)("li",{children:(0,e.jsx)("button",{type:"button",className:"ui-pgn__num","data-page":n,"aria-label":`Page ${s.format(n)}`,"aria-current":n===i?"page":void 0,"aria-disabled":c||void 0,onClick:()=>M(n,!0),children:s.format(n)})},r)),(0,e.jsx)("li",{children:(0,e.jsx)("button",{type:"button",className:"ui-pgn__step","aria-label":"Next page","aria-disabled":c||i>=l||void 0,onClick:()=>M(i+1),children:(0,e.jsx)(L,{dir:"right"})})})]})]})}function F(u,t,o){let f=2*o+5,g=(h,x)=>Array.from({length:x-h+1},(C,m)=>h+m);return t<=f?g(1,t):u-o<=3?[...g(1,f-2),0,t]:u+o>=t-2?[1,0,...g(t-(f-3),t)]:[1,0,...g(u-o,u+o),0,t]}function L({dir:u}){return(0,e.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,e.jsx)("path",{d:u==="left"?"M15 6s-6 4.42-6 6 6 6 6 6":"M9 6s6 4.42 6 6-6 6-6 6"})})}function H(){return(0,e.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,e.jsx)("path",{d:"M18 9s-4.42 6-6 6-6-6-6-6"})})}var U=`
/* Colors as variables \u2013 override them on .ui-pgn (see Theming in the docs) */
.ui-pgn {
  --ui-pgn-ink: var(--aui-ink, #171717);
  --ui-pgn-text: #404040;
  --ui-pgn-muted: var(--aui-muted, #737373);
  --ui-pgn-faint: var(--aui-placeholder, #a3a3a3);
  --ui-pgn-wash: #f0f0f0;
  --ui-pgn-active: var(--aui-subtle, #ebebeb);
  --ui-pgn-surface: var(--aui-surface, #ffffff);
  --ui-pgn-surface-hover: #fafafa;
  --ui-pgn-line: var(--aui-border, #e5e5e5);
  --ui-pgn-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-pgn-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pgn-radius: calc(var(--aui-radius, 12px) - 2px);
  --ui-pgn-h: 32px;

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--ui-pgn-muted);
  white-space: nowrap;
  -webkit-font-smoothing: antialiased;
}
.ui-pgn *, .ui-pgn *::before, .ui-pgn *::after { box-sizing: border-box; }
.ui-pgn svg { display: block; flex: none; }

.ui-pgn__info { display: flex; align-items: center; gap: 16px; min-width: 0; }
.ui-pgn__range { color: var(--ui-pgn-text); }
.ui-pgn__of { color: var(--ui-pgn-muted); }

/* Rows per page: a quiet label and a small white field \u2013 the browser's own list opens from it */
.ui-pgn__size { display: inline-flex; align-items: center; gap: 8px; cursor: default; }
.ui-pgn__select { position: relative; display: inline-flex; align-items: center; }
.ui-pgn__select > select {
  appearance: none;
  height: var(--ui-pgn-h);
  margin: 0;
  padding: 0 28px 0 11px;
  border: 1px solid var(--ui-pgn-line);
  border-radius: var(--ui-pgn-radius);
  background: var(--ui-pgn-surface);
  box-shadow: var(--ui-pgn-shadow);
  font: inherit;
  font-weight: 500;
  color: var(--ui-pgn-ink);
  cursor: pointer;
  transition: background-color 140ms ease;
}
.ui-pgn__select > select:hover:not(:disabled) { background: var(--ui-pgn-surface-hover); }
.ui-pgn__select > svg { position: absolute; right: 9px; width: 14px; height: 14px; color: var(--ui-pgn-muted); pointer-events: none; }
.ui-pgn__select > select:dir(rtl) { padding: 0 11px 0 28px; }
.ui-pgn__select > select:dir(rtl) + svg { right: auto; left: 9px; }

/* The arrows and the numbers: one row, every number as wide as the longest */
.ui-pgn__pages { display: flex; align-items: center; gap: 4px; margin: 0 0 0 auto; padding: 0; list-style: none; }
.ui-pgn__pages > li { display: flex; }
.ui-pgn__num,
.ui-pgn__step {
  position: relative;
  display: inline-grid;
  place-items: center;
  height: var(--ui-pgn-h);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-pgn-radius);
  background: none;
  font: inherit;
  color: var(--ui-pgn-text);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-pgn__num { min-width: max(var(--ui-pgn-h), calc(var(--ui-pgn-digits, 1) * 1ch + 16px)); padding: 0 8px; }
.ui-pgn__step { width: var(--ui-pgn-h); border: 1px solid var(--ui-pgn-line); background: var(--ui-pgn-surface); box-shadow: var(--ui-pgn-shadow); color: var(--ui-pgn-muted); }
.ui-pgn__step > svg { width: 16px; height: 16px; }
.ui-pgn__step > svg:dir(rtl) { transform: scaleX(-1); }
.ui-pgn__num:hover:not([aria-disabled]) { background: var(--ui-pgn-wash); color: var(--ui-pgn-ink); }
.ui-pgn__step:hover:not([aria-disabled]) { background: var(--ui-pgn-surface-hover); color: var(--ui-pgn-ink); }
/* The page you're on: a gray fill, like an active tab */
.ui-pgn__num[aria-current="page"],
.ui-pgn__num[aria-current="page"]:hover { background: var(--ui-pgn-active); color: var(--ui-pgn-ink); font-weight: 500; cursor: default; }
.ui-pgn__step[aria-disabled] { opacity: 0.45; box-shadow: none; cursor: default; }
.ui-pgn__num:focus-visible,
.ui-pgn__step:focus-visible,
.ui-pgn__select > select:focus-visible { outline: 2px solid var(--ui-pgn-focus); outline-offset: 2px; }
.ui-pgn__select > select:focus:not(:focus-visible) { outline: none; }
.ui-pgn__gap { display: grid; place-items: center; min-width: 20px; height: var(--ui-pgn-h); color: var(--ui-pgn-faint); user-select: none; }

/* While rows load: everything stays, nothing can be pressed */
.ui-pgn[data-disabled] .ui-pgn__pages,
.ui-pgn[data-disabled] .ui-pgn__size { opacity: 0.5; }
.ui-pgn[data-disabled] button { cursor: default; }
.ui-pgn[data-disabled] .ui-pgn__num[aria-current="page"] { background: var(--ui-pgn-active); }

/* Touch screens: every number and arrow a finger can hit */
@media (pointer: coarse) {
  .ui-pgn { --ui-pgn-h: 40px; font-size: 15px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pgn__num, .ui-pgn__step, .ui-pgn__select > select { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pgn {
  --ui-pgn-ink: var(--aui-ink, #ededed);
  --ui-pgn-text: #d4d4d8;
  --ui-pgn-muted: var(--aui-muted, #8f8f8f);
  --ui-pgn-faint: var(--aui-placeholder, #5c5c63);
  --ui-pgn-wash: rgba(255, 255, 255, 0.06);
  --ui-pgn-active: var(--aui-subtle, rgba(255, 255, 255, 0.1));
  --ui-pgn-surface: var(--aui-surface, #232326);
  --ui-pgn-surface-hover: #2a2a2d;
  --ui-pgn-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-pgn-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-pgn-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{V as Pagination};
