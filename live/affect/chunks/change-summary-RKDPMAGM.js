"use client";import{b as n,c as d}from"./chunk-GPAYZRJL.js";var e=n(d());function m({title:i="What's changed",period:r,icon:c,changes:s,className:u}){return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("style",{href:"ui-change-summary",precedence:"default",children:g}),(0,e.jsxs)("section",{className:["ui-cs",u].filter(Boolean).join(" "),"aria-label":i,children:[(0,e.jsxs)("header",{className:"ui-cs__head",children:[(0,e.jsxs)("span",{className:"ui-cs__title",children:[(0,e.jsx)("span",{className:"ui-cs__icon",children:c??(0,e.jsx)(h,{})}),(0,e.jsx)("span",{className:"ui-cs__title-text",dir:"auto",title:i,children:i})]}),r&&(0,e.jsx)("span",{className:"ui-cs__period",dir:"auto",title:r,children:r})]}),s.length>0&&(0,e.jsx)("dl",{className:"ui-cs__card",children:s.map((a,o)=>{let t=a.tone==="good"||a.tone==="bad"?a.tone:"neutral",l=a.direction??(t==="bad"?"down":"up");return(0,e.jsxs)("div",{className:"ui-cs__row",style:{animationDelay:`${120+Math.min(o,12)*70}ms`},children:[(0,e.jsx)("dt",{className:"ui-cs__label",dir:"auto",title:a.label,children:a.label}),(0,e.jsxs)("dd",{className:"ui-cs__change",children:[(0,e.jsx)("span",{className:"ui-cs__trend","data-tone":t,"aria-hidden":"true",children:t==="neutral"?(0,e.jsx)(f,{}):(0,e.jsx)(p,{down:l==="down"})}),(0,e.jsx)("span",{className:"ui-cs__text",dir:"auto",title:a.change,children:a.change})]})]},`${o}-${a.label}`)})})]})]})}var h=()=>(0,e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:(0,e.jsx)("path",{d:"M2.5 4h4M2.5 8h8M6.5 12h7M9.5 4h1"})}),p=({down:i})=>(0,e.jsx)("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i?(0,e.jsx)("path",{d:"M6 2.5v7M3 6.5l3 3 3-3"}):(0,e.jsx)("path",{d:"M6 9.5v-7M3 5.5l3-3 3 3"})}),f=()=>(0,e.jsx)("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round","aria-hidden":"true",children:(0,e.jsx)("path",{d:"M3 6h6"})}),g=`
.ui-cs {
  --ui-cs-tray: var(--aui-subtle, #f0f0f0);
  --ui-cs-card: var(--aui-surface, #ffffff);
  --ui-cs-line: var(--aui-border, #f0f0f0);
  --ui-cs-ink: var(--aui-ink, #171717);
  --ui-cs-muted: var(--aui-muted, #737373);
  --ui-cs-accent: var(--aui-blue, #4fb0fe);
  --ui-cs-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  container-type: inline-size;
  /* Like the Chat Composer: a gray tray with the heading, the white card sits on top of it */
  background: var(--ui-cs-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-cs-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-cs *, .ui-cs *::before, .ui-cs *::after { box-sizing: border-box; }

.ui-cs__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 18px 10px;
  font-size: 14px;
  line-height: 20px;
}
.ui-cs__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 500;
  color: var(--ui-cs-accent);
}
.ui-cs__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; overflow: hidden; }
/* A custom icon \u2013 an image too \u2013 fits the 16px tile */
.ui-cs__icon > :is(img, svg) { display: block; width: 16px; height: 16px; object-fit: contain; }
.ui-cs__title-text { min-width: 0; overflow-wrap: anywhere; }
/* The period shortens before it squeezes the title */
.ui-cs__period { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; font-size: 13px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-cs-muted); }

.ui-cs__card {
  margin: 0;
  overflow: hidden;
  background: var(--ui-cs-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.ui-cs__row {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 16px;
  min-height: 52px;
  padding: 0 20px;
  animation: ui-cs-in 520ms var(--ui-cs-ease) both;
  transition: background-color 140ms ease;
}
.ui-cs__row + .ui-cs__row { border-top: 1px solid var(--ui-cs-line); }
.ui-cs__row:hover { background: var(--aui-subtle, #fafafa); }
.ui-cs__label {
  overflow: hidden;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
  text-align: start;
}
.ui-cs__change {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: var(--ui-cs-muted);
}
/* The change keeps its numbers: it wraps up to three lines instead of being cut off */
.ui-cs__text { display: -webkit-box; overflow: hidden; white-space: pre-line; overflow-wrap: anywhere; text-align: start; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }
/* Narrow: each metric stacks above its change, so the text wraps instead of being cut off */
@container (max-width: 400px) {
  .ui-cs__row { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 11px 16px; }
  .ui-cs__label { white-space: normal; }
  .ui-cs__change { align-items: flex-start; }
}
.ui-cs__trend {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 6px;
}
.ui-cs__trend[data-tone="good"] { background: #eef9f3; color: var(--aui-success, #1e8a4f); }
.ui-cs__trend[data-tone="bad"] { background: #fff0f0; color: var(--aui-red, #f04438); }
.ui-cs__trend[data-tone="neutral"] { background: var(--aui-subtle, #f5f5f5); color: var(--aui-muted, #8f8f8f); }

@keyframes ui-cs-in {
  from { opacity: 0; transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-cs__row { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cs {
  --ui-cs-tray: var(--aui-subtle, #161618);
  --ui-cs-card: var(--aui-surface, #232326);
  --ui-cs-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-cs-ink: var(--aui-ink, #ededed);
  --ui-cs-muted: var(--aui-muted, #8f8f8f);
  --ui-cs-accent: var(--aui-blue, #4fb0fe);
}
:where(.dark, [data-theme="dark"]) .ui-cs__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-cs__row:hover { background: var(--aui-subtle, #2a2a2d); }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="good"] { background: color-mix(in srgb, var(--aui-green, #7dcf9f) 18%, transparent); color: #41bd74; }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="bad"] { background: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent); color: var(--aui-red, #ff6b5f); }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="neutral"] { background: var(--aui-subtle, #2a2a2d); color: var(--aui-muted, #8f8f8f); }
`;export{m as ChangeSummary};
