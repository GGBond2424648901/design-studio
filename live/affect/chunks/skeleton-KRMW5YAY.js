"use client";import{b as d,c as u}from"./chunk-GPAYZRJL.js";var e=d(u());function h({width:a="100%",height:i=12,radius:t,line:s,className:n,style:r,...l}){let o=(0,e.jsx)("span",{...s?{}:l,className:["ui-skl",s?null:n].filter(Boolean).join(" "),style:{width:a,height:i,borderRadius:t,...s?null:r},"aria-hidden":"true"});return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("style",{href:"ui-skeleton",precedence:"default",children:p}),s?(0,e.jsx)("span",{...l,className:["ui-skl__line",n].filter(Boolean).join(" "),style:{height:s===!0?"1lh":s,...r},"aria-hidden":"true",children:o}):o]})}function k({label:a="Loading",className:i,children:t,...s}){return(0,e.jsxs)("div",{...s,className:["ui-skl-loading",i].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":a,children:[(0,e.jsx)("style",{href:"ui-skeleton",precedence:"default",children:p}),t]})}var p=`
/* Colors and motion as variables \u2013 override them on .ui-skl (see Theming in the docs) */
.ui-skl {
  --ui-skl-fill: #efefef;
  --ui-skl-sheen: rgba(255, 255, 255, 0.8);
  --ui-skl-speed: 1.6s;
  --ui-skl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  position: relative;
  display: block;
  flex: none;
  box-sizing: border-box;
  max-width: 100%;
  overflow: hidden;
  border-radius: var(--aui-radius-sm, 6px);
  background: var(--ui-skl-fill);
}
/* The sheen: every skeleton sweeps at the same time, so a whole list breathes as one */
.ui-skl::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--ui-skl-sheen), transparent);
  translate: -100% 0;
  animation: ui-skl-sweep var(--ui-skl-speed) var(--ui-skl-ease) infinite;
}
@keyframes ui-skl-sweep { 60%, 100% { translate: 100% 0; } }

/* line: a box one text line tall, the shape centered in it */
.ui-skl__line { display: flex; align-items: center; min-width: 0; max-width: 100%; }

/* The wrapper fades in a beat late \u2013 a load under 150ms never shows the skeletons at all */
.ui-skl-loading { --ui-skl-delay: 150ms; animation: ui-skl-in 300ms ease var(--ui-skl-delay) both; }
@keyframes ui-skl-in { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .ui-skl::after { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-skl {
  --ui-skl-fill: #242428;
  --ui-skl-sheen: rgba(255, 255, 255, 0.05);
}
`;export{k as Loading,h as Skeleton};
