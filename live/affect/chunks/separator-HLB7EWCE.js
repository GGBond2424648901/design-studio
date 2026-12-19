"use client";import{b as n,c as o}from"./chunk-GPAYZRJL.js";var e=n(o());function u({orientation:r="horizontal",decorative:s=!0,label:i,className:l,...d}){let t=r==="vertical",a=!t&&i!=null&&i!==!1&&i!=="",p=a&&(typeof i=="string"||typeof i=="number")?String(i):void 0,h=s?a?{}:{role:"none"}:{role:"separator","aria-orientation":t?"vertical":void 0,"aria-label":p};return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("style",{href:"ui-separator",precedence:"default",children:c}),(0,e.jsx)("div",{className:["ui-sep",l].filter(Boolean).join(" "),"data-orientation":t?"vertical":"horizontal","data-label":a?"":void 0,...h,...d,children:a&&(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{className:"ui-sep__line","aria-hidden":"true"}),(0,e.jsx)("span",{className:"ui-sep__label",children:i}),(0,e.jsx)("span",{className:"ui-sep__line","aria-hidden":"true"})]})})]})}var c=`
/* Colors as variables \u2013 override them on .ui-sep (see Theming in the docs) */
.ui-sep {
  --ui-sep-line: var(--aui-border, #ececec);
  --ui-sep-text: var(--aui-muted, #8f8f8f);
  --ui-sep-weight: 1px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sep[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sep-weight) solid var(--ui-sep-line);
}

/* Upright between tools: 18px high, centred in its row \u2013 set height to change it */
.ui-sep[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 18px;
  border-inline-start: var(--ui-sep-weight) solid var(--ui-sep-line);
}

/* With a label: line \xB7 word \xB7 line, the word in the middle */
.ui-sep[data-label] {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-sep-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sep__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sep-weight) solid var(--ui-sep-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sep__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sep { --ui-sep-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sep {
  --ui-sep-line: var(--aui-border, #2a2a2e);
  --ui-sep-text: var(--aui-muted, #8b8b92);
}
`;export{u as Separator};
