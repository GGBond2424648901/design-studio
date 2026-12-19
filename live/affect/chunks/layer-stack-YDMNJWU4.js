"use client";import{a as T}from"./chunk-FYSIQCEG.js";import{b as c,c as b}from"./chunk-GPAYZRJL.js";var l=c(T()),e=c(b()),w=[{title:"Triggered by events",hint:"Webhooks",icon:"bolt"},{title:"Grounded in your data",hint:"Context",icon:"database"},{title:"Connected to your apps",hint:"APIs",icon:"plug"},{title:"Works with any model",hint:"Routing",icon:"spark"},{title:"Traced at every step",hint:"Logs",icon:"pulse"}],a=104,$=26,k=34,A=24,x=9,E=168,P=109;function Z({items:u=w,defaultIndex:N=0,interval:y=2600,onChange:I,className:L}){let d="ui-lyr"+(0,l.useId)().replace(/[^a-zA-Z0-9_-]/g,""),i=(u.length?u:w).slice(0,5),[o,f]=(0,l.useState)(Math.min(N,i.length-1)),[p,n]=(0,l.useState)(!1),h=(0,l.useRef)(!1);(0,l.useEffect)(()=>{if(p||h.current||i.length<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let r=window.setInterval(()=>f(t=>(t+1)%i.length),y);return()=>window.clearInterval(r)},[p,y,i.length]);let g=r=>{h.current=!0,f(r),I?.(r)},M=i.length-1,S=r=>P+r*$-(r<o?k+A:r===o&&o<M?k:0);return(0,e.jsxs)("div",{className:["ui-lyr",L].filter(Boolean).join(" "),onMouseEnter:()=>n(!0),onMouseLeave:()=>n(!1),onFocus:()=>n(!0),onBlur:()=>n(!1),children:[(0,e.jsx)("style",{href:"ui-layer-stack",precedence:"default",children:C}),(0,e.jsxs)("svg",{className:"ui-lyr-stack",viewBox:"0 0 600 400","aria-hidden":"true",children:[(0,e.jsx)("defs",{children:(0,e.jsx)("filter",{id:`${d}-glow`,x:"-60%",y:"-120%",width:"220%",height:"340%",children:(0,e.jsx)("feGaussianBlur",{stdDeviation:"14"})})}),i.map((r,t)=>(0,e.jsxs)("g",{className:"ui-lyr-layer","data-active":t===o?"":void 0,"data-above":t<o?"":void 0,style:{transform:`translate(${E}px, ${S(t)}px)`},children:[(0,e.jsx)("ellipse",{className:"ui-lyr-glow",cx:0,cy:a/2+x+18,rx:70,ry:24,filter:`url(#${d}-glow)`}),(0,e.jsxs)("g",{transform:`translate(0 ${x}) matrix(1 0.5 -1 0.5 0 0)`,children:[(0,e.jsx)("rect",{className:"ui-lyr-side",width:a,height:a,rx:9}),(0,e.jsx)("rect",{className:"ui-lyr-side-on",width:a,height:a,rx:9})]}),(0,e.jsxs)("g",{transform:"matrix(1 0.5 -1 0.5 0 0)",children:[(0,e.jsx)("rect",{className:"ui-lyr-face",width:a,height:a,rx:9}),(0,e.jsx)("rect",{className:"ui-lyr-face-on",width:a,height:a,rx:9}),(0,e.jsx)("g",{className:"ui-lyr-icon",transform:`translate(${a/2-18} ${a/2-18}) scale(1.5)`,children:z[r.icon??"bolt"]})]})]},t)).reverse()]}),(0,e.jsxs)("div",{className:"ui-lyr-menu",role:"tablist","aria-label":"Layers","aria-orientation":"vertical",children:[(0,e.jsx)("span",{className:"ui-lyr-pill","aria-hidden":"true",style:{transform:`translateY(calc(${o} * var(--ui-lyr-row)))`}}),i.map((r,t)=>(0,e.jsxs)("button",{type:"button",role:"tab","aria-selected":t===o,tabIndex:t===o?0:-1,className:"ui-lyr-row",onClick:()=>g(t),onKeyDown:s=>{let v=s.key==="ArrowDown"?t+1:s.key==="ArrowUp"?t-1:null;if(v===null)return;s.preventDefault();let m=(v+i.length)%i.length;g(m),s.currentTarget.parentElement?.children[m+1]?.focus()},children:[(0,e.jsx)("span",{className:"ui-lyr-title",children:r.title}),r.hint&&(0,e.jsx)("span",{className:"ui-lyr-hint",children:r.hint})]},t))]})]})}var z={bolt:(0,e.jsx)("path",{d:"M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"}),database:(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("ellipse",{cx:"12",cy:"6",rx:"7",ry:"3"}),(0,e.jsx)("path",{d:"M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"})]}),plug:(0,e.jsx)("path",{d:"M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8ZM12 16.5V21"}),spark:(0,e.jsx)("path",{d:"M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7ZM18.5 15.5c.2 1.5.8 2.1 2.3 2.3-1.5.2-2.1.8-2.3 2.3-.2-1.5-.8-2.1-2.3-2.3 1.5-.2 2.1-.8 2.3-2.3Z"}),pulse:(0,e.jsx)("path",{d:"M3 12h4l2.5-6 5 12 2.5-6h4"})},C=`
.ui-lyr {
  /* 1 unit of the 600 \xD7 400 layout grid */
  --u: calc(100cqw / 600);
  --ui-lyr-row: calc(52 * var(--u));
  /* The accent blue used across the library */
  --ui-lyr-accent: #2f6bff;
  --ui-lyr-accent-deep: #2557d9;
  --ui-lyr-tint: #e9f0ff;
  --ui-lyr-glow: rgba(47, 107, 255, 0.28);
  --ui-lyr-face: rgba(255, 255, 255, 0.6);
  --ui-lyr-edge: rgba(10, 10, 10, 0.11);
  --ui-lyr-side: #ececef;
  --ui-lyr-face-above: rgba(255, 255, 255, 0.3);
  --ui-lyr-side-above: rgba(236, 236, 239, 0.55);
  --ui-lyr-panel: #f5f5f5;
  --ui-lyr-pill: #ffffff;
  --ui-lyr-pill-ring: #e5e5e5;
  --ui-lyr-text: #171717;
  --ui-lyr-muted: #8f8f8f;
  --ui-lyr-ease: cubic-bezier(0.65, 0, 0.25, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  container-type: inline-size;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ui-lyr *, .ui-lyr *::before, .ui-lyr *::after { box-sizing: border-box; }

/* ---------- Stack ---------- */

.ui-lyr-stack { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ui-lyr-layer { transition: transform 560ms var(--ui-lyr-ease); }
.ui-lyr-glow {
  fill: var(--ui-lyr-glow);
  opacity: 0;
  transition: opacity 420ms ease;
}
.ui-lyr-layer[data-active] .ui-lyr-glow { opacity: 1; }
.ui-lyr-side-on {
  fill: var(--ui-lyr-accent-deep);
  opacity: 0;
  transition: opacity 360ms ease;
}
.ui-lyr-side {
  fill: var(--ui-lyr-side);
  stroke: var(--ui-lyr-edge);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  transition: fill 360ms ease, stroke 360ms ease;
}
.ui-lyr-face {
  fill: var(--ui-lyr-face);
  stroke: var(--ui-lyr-edge);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  transition: fill 360ms ease, stroke 360ms ease;
}
.ui-lyr-face-on {
  fill: var(--ui-lyr-tint);
  stroke: var(--ui-lyr-accent);
  opacity: 0;
  stroke-width: 1.6;
  vector-effect: non-scaling-stroke;
  transition: opacity 360ms ease;
}
.ui-lyr-icon {
  fill: none;
  stroke: var(--ui-lyr-accent);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transition: opacity 300ms ease;
}
/* Layers above the chosen one turn more glassy, so its color shows through */
.ui-lyr-layer[data-above] .ui-lyr-face { fill: var(--ui-lyr-face-above); }
.ui-lyr-layer[data-above] .ui-lyr-side { fill: var(--ui-lyr-side-above); }
.ui-lyr-layer[data-active] .ui-lyr-side-on { opacity: 1; }
.ui-lyr-layer[data-active] .ui-lyr-face-on { opacity: 1; }
.ui-lyr-layer[data-active] .ui-lyr-icon { opacity: 1; transition-delay: 120ms; }

/* ---------- Menu ---------- */

.ui-lyr-menu {
  position: absolute;
  left: calc(326 * var(--u));
  top: 50%;
  width: calc(248 * var(--u));
  padding: calc(8 * var(--u));
  transform: translateY(-50%);
  border-radius: calc(18 * var(--u));
  background: var(--ui-lyr-panel);
}
/* White card that glides behind the chosen row */
.ui-lyr-pill {
  position: absolute;
  left: calc(8 * var(--u));
  right: calc(8 * var(--u));
  top: calc(8 * var(--u));
  height: var(--ui-lyr-row);
  border-radius: calc(12 * var(--u));
  background: var(--ui-lyr-pill);
  box-shadow: 0 0 0 1px var(--ui-lyr-pill-ring), 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: transform 460ms var(--ui-lyr-ease);
}
.ui-lyr-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(10 * var(--u));
  width: 100%;
  height: var(--ui-lyr-row);
  margin: 0;
  padding: 0 calc(14 * var(--u));
  border: 0;
  border-radius: calc(12 * var(--u));
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-lyr-row:focus-visible { outline: 2px solid var(--ui-lyr-accent); outline-offset: -2px; }
.ui-lyr-title {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: calc(14 * var(--u));
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--ui-lyr-text);
  transition: color 300ms ease;
}
.ui-lyr-hint {
  /* The title comes first \u2013 the hint gives way and ends in \u2026 */
  flex: 0 10000 auto;
  min-width: 0;
  max-width: 45%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: calc(12 * var(--u));
  line-height: 1.3;
  color: var(--ui-lyr-muted);
}
.ui-lyr-row[aria-selected="true"] .ui-lyr-title { color: var(--ui-lyr-accent); }

@media (prefers-reduced-motion: reduce) {
  .ui-lyr-layer, .ui-lyr-glow, .ui-lyr-pill { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lyr {
  --ui-lyr-accent: #6b95ff;
  --ui-lyr-accent-deep: #2f6bff;
  --ui-lyr-tint: #1f2c4d;
  --ui-lyr-glow: rgba(47, 107, 255, 0.3);
  --ui-lyr-face: rgba(255, 255, 255, 0.04);
  --ui-lyr-edge: rgba(255, 255, 255, 0.13);
  --ui-lyr-side: #26262a;
  --ui-lyr-face-above: rgba(255, 255, 255, 0.025);
  --ui-lyr-side-above: rgba(38, 38, 42, 0.5);
  --ui-lyr-panel: #161618;
  --ui-lyr-pill: #232326;
  --ui-lyr-pill-ring: rgba(255, 255, 255, 0.08);
  --ui-lyr-text: #ededed;
  --ui-lyr-muted: #8f8f8f;
}
`;export{Z as LayerStack};
