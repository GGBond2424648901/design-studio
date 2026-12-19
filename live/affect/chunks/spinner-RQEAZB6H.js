"use client";import{b as t,c as r}from"./chunk-GPAYZRJL.js";var e=t(r());function l({size:i=14,label:n,className:s,...o}){return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("style",{href:"ui-spinner",precedence:"default",children:p}),(0,e.jsxs)("svg",{...o,className:["ui-spn",s].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:i,height:i,...n?{role:"status","aria-label":n}:{"aria-hidden":!0},children:[(0,e.jsx)("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.2",strokeWidth:"2"}),(0,e.jsx)("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})]})}var p=`
/* One turn every --ui-spn-speed \u2013 override it on .ui-spn (see Theming in the docs) */
.ui-spn {
  --ui-spn-speed: 750ms;
  display: inline-block;
  flex: none;
  vertical-align: middle;
  animation: ui-spn-turn var(--ui-spn-speed) linear infinite;
}
@keyframes ui-spn-turn { to { rotate: 360deg; } }

/* Reduced motion: it still turns \u2013 it is the only sign that work goes on \u2013 but slowly */
@media (prefers-reduced-motion: reduce) {
  .ui-spn { --ui-spn-speed: 2400ms; }
}
`;export{l as Spinner};
