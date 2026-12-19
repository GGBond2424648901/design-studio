"use client";import{a as S}from"./chunk-FYSIQCEG.js";import{b as g,c as _}from"./chunk-GPAYZRJL.js";var o=g(S()),e=g(_()),b=new Intl.NumberFormat("en"),w=t=>typeof t=="number"&&Number.isFinite(t)?t:0;function R({name:t,email:u,avatar:n,items:d=E,setup:r,className:s}){let l=(0,o.useRef)(null),c=(Array.isArray(d)?d:[]).filter(a=>!!a&&typeof a=="object"),[f,k]=(0,o.useState)(!1),h=typeof t=="string"?t.trim():"",[y,M]=(0,o.useState)(!1),v=(0,o.useRef)(null);(0,o.useEffect)(()=>{let a=v.current;if(!a)return;let i=new IntersectionObserver(([m])=>m.isIntersecting&&(M(!0),i.disconnect()),{threshold:.3});return i.observe(a),()=>i.disconnect()},[]);let N=a=>{let i=[...l.current?.querySelectorAll("button")??[]],m=i.indexOf(document.activeElement),x=a.key==="ArrowDown"?(m+1)%i.length:a.key==="ArrowUp"?(m-1+i.length)%i.length:a.key==="Home"?0:a.key==="End"?i.length-1:null;x!==null&&(a.preventDefault(),i[x]?.focus())};return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("style",{href:"ui-profile-menu",precedence:"default",children:D}),(0,e.jsxs)("section",{ref:v,className:["ui-pm",s].filter(Boolean).join(" "),"data-filled":y||void 0,children:[(0,e.jsxs)("div",{className:"ui-pm__card",children:[(0,e.jsxs)("header",{className:"ui-pm__user",children:[(0,e.jsx)("span",{className:"ui-pm__avatar",onErrorCapture:()=>k(!0),children:n&&!f?n:(0,e.jsx)(z,{})}),(0,e.jsxs)("span",{className:"ui-pm__who",children:[h&&(0,e.jsx)("span",{className:"ui-pm__name",dir:"auto",title:h,children:h}),(0,e.jsx)("span",{className:"ui-pm__email",dir:"auto",title:u,children:u})]})]}),(0,e.jsx)("div",{ref:l,className:"ui-pm__items",role:"menu","aria-label":"Account",onKeyDown:N,children:c.map((a,i)=>(0,e.jsxs)("button",{type:"button",role:"menuitem",className:"ui-pm__item",onClick:a.onSelect,children:[(0,e.jsx)("span",{className:"ui-pm__icon",children:a.icon}),(0,e.jsx)("span",{className:"ui-pm__label",dir:"auto",title:a.label,children:a.label}),a.badge&&(0,e.jsx)("span",{className:"ui-pm__badge",dir:"auto",title:a.badge,children:a.badge})]},`${a.id}-${i}`))})]}),r&&(0,e.jsx)(I,{...r})]})]})}function I({done:t,total:u,next:n,onContinue:d}){let r=Math.max(0,w(u)),s=Math.min(r,Math.max(0,w(t))),l=r>0?s/r:0,c=Math.round(l*100),f=n&&s<r;return(0,e.jsxs)("div",{className:"ui-pm__setup",children:[(0,e.jsxs)("div",{className:"ui-pm__setup-head",children:[(0,e.jsx)("span",{className:"ui-pm__setup-title",children:"Profile setup"}),(0,e.jsxs)("span",{className:"ui-pm__setup-count",children:[b.format(s),"/",b.format(r)]})]}),(0,e.jsx)("span",{className:"ui-pm__track",role:"progressbar","aria-label":"Profile setup","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":c,children:(0,e.jsx)("span",{className:"ui-pm__fill",style:{transform:`scaleX(${l})`}})}),f&&(0,e.jsxs)("button",{type:"button",className:"ui-pm__next",onClick:d,children:[(0,e.jsxs)("span",{className:"ui-pm__next-label",dir:"auto",title:n,children:[(0,e.jsx)("span",{className:"ui-pm__next-hint",children:"Next:"})," ",n]}),(0,e.jsx)(A,{})]})]})}var p=({children:t})=>(0,e.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),P=()=>(0,e.jsxs)(p,{children:[(0,e.jsx)("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),(0,e.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),B=()=>(0,e.jsx)(p,{children:(0,e.jsx)("path",{d:"m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"})}),H=()=>(0,e.jsxs)(p,{children:[(0,e.jsx)("path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),(0,e.jsx)("path",{d:"M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"})]}),L=()=>(0,e.jsxs)(p,{children:[(0,e.jsx)("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),(0,e.jsx)("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),(0,e.jsx)("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"}),(0,e.jsx)("path",{d:"M17.5 3v7M14 6.5h7"})]}),C=()=>(0,e.jsx)(p,{children:(0,e.jsx)("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"})}),z=()=>(0,e.jsxs)("svg",{viewBox:"0 0 40 40","aria-hidden":"true",children:[(0,e.jsx)("circle",{cx:"20",cy:"20",r:"20",fill:"currentColor",opacity:"0.1"}),(0,e.jsx)("circle",{cx:"20",cy:"16",r:"4.75",fill:"currentColor"}),(0,e.jsx)("path",{d:"M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z",fill:"currentColor"})]}),A=()=>(0,e.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,e.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),E=[{id:"settings",label:"Settings",icon:(0,e.jsx)(P,{})},{id:"docs",label:"Docs",icon:(0,e.jsx)(H,{})},{id:"apps",label:"Apps",icon:(0,e.jsx)(L,{}),badge:"New"},{id:"logout",label:"Logout",icon:(0,e.jsx)(C,{})}],D=`
.ui-pm {
  --ui-pm-card: var(--aui-overlay, #ffffff);
  --ui-pm-line: var(--aui-border, #ececec);
  --ui-pm-ink: var(--aui-ink, #171717);
  --ui-pm-text: var(--aui-ink, #404040);
  --ui-pm-muted: var(--aui-muted, #8f8f8f);
  --ui-pm-icon: var(--aui-muted, #737373);
  --ui-pm-hover: var(--aui-subtle, #f5f5f5);
  --ui-pm-off: #f0f0f0;
  --ui-pm-fill: var(--aui-blue, #4fb0fe);
  --ui-pm-badge: #e12a1d;
  --ui-pm-badge-wash: #fff0f3;
  --ui-pm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-pm-tray: #f0f0f0;
  box-sizing: border-box;
  width: 100%;
  max-width: 320px;
  /* Like the Chat Composer: the white menu card sits on a gray tray, the setup progress lives in the tray below */
  background: var(--ui-pm-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-pm-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-pm *, .ui-pm *::before, .ui-pm *::after { box-sizing: border-box; }
.ui-pm__card {
  padding: 16px 8px 8px;
  background: var(--ui-pm-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.ui-pm__user {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 10px 12px;
}
.ui-pm__avatar {
  flex: none;
  width: 42px;
  height: 42px;
  overflow: hidden;
  border-radius: 50%;
  color: var(--ui-pm-fill);
}
.ui-pm__avatar > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.ui-pm__who {
  display: grid;
  min-width: 0;
}
.ui-pm__name {
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
}
.ui-pm__email {
  overflow: hidden;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-pm-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* The column may shrink, so long labels shorten instead of widening the card; a long list scrolls */
.ui-pm__items {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  max-height: 380px;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
}
.ui-pm__item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 5px);
}
.ui-pm__item {
  margin: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  color: var(--ui-pm-text);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-pm__item:hover,
.ui-pm__item:focus-visible {
  background: var(--ui-pm-hover);
  color: var(--ui-pm-ink);
  outline: none;
}
.ui-pm__item:active { background: #efefef; }

.ui-pm__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--ui-pm-icon);
  transition: color 160ms ease;
}
.ui-pm__icon svg { width: 20px; height: 20px; }
.ui-pm__item:hover .ui-pm__icon,
.ui-pm__item:focus-visible .ui-pm__icon { color: var(--ui-pm-ink); }

.ui-pm__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pm__badge {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ui-pm-badge-wash);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-pm-badge);
}

/* Profile setup in the gray extension \u2013 kept to two short lines and a bar */
.ui-pm__setup {
  padding: 10px 18px 12px;
}
.ui-pm__setup-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 13px;
  line-height: 18px;
}
.ui-pm__setup-title { color: var(--ui-pm-text); font-weight: 500; }
.ui-pm__setup-count {
  font-variant-numeric: tabular-nums;
  color: var(--ui-pm-muted);
}
.ui-pm__track {
  display: block;
  height: 4px;
  margin-top: 7px;
  overflow: hidden;
  border-radius: 2px;
  background: rgba(0, 0, 0, 0.07);
}
.ui-pm__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ui-pm-fill);
  transform-origin: left center;
  scale: 0 1;
  transition: scale 900ms var(--ui-pm-ease) 150ms;
}
.ui-pm[data-filled] .ui-pm__fill { scale: 1 1; }
.ui-pm__next {
  display: flex;
  align-items: center;
  gap: 8px;
  width: calc(100% + 16px);
  margin: 6px -8px 0;
  padding: 3px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  font: inherit;
  text-align: left;
  color: var(--ui-pm-ink);
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-pm__next:hover,
.ui-pm__next:focus-visible {
  background: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  outline: none;
}
.ui-pm__next-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pm__next-hint { color: var(--ui-pm-muted); }
.ui-pm__next svg {
  flex: none;
  width: 14px;
  height: 14px;
  color: var(--ui-pm-icon);
  transition: transform 200ms var(--ui-pm-ease), color 160ms ease;
}
.ui-pm__next:hover svg { transform: translateX(2px); color: var(--ui-pm-ink); }

@media (prefers-reduced-motion: reduce) {
  .ui-pm__item, .ui-pm__icon, .ui-pm__fill, .ui-pm__next, .ui-pm__next svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pm {
  --ui-pm-card: var(--aui-overlay, #232326);
  --ui-pm-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pm-ink: var(--aui-ink, #ededed);
  --ui-pm-text: var(--aui-ink, #c4c4c4);
  --ui-pm-muted: var(--aui-muted, #8f8f8f);
  --ui-pm-icon: var(--aui-muted, #8f8f8f);
  --ui-pm-hover: var(--aui-subtle, #2a2a2d);
  --ui-pm-off: #161618;
  --ui-pm-badge: var(--aui-danger, #ff8a7a);
  --ui-pm-badge-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent);
  --ui-pm-tray: #161618;
}
:where(.dark, [data-theme="dark"]) .ui-pm__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-pm__avatar { color: var(--aui-info, #4fb0fe); }
:where(.dark, [data-theme="dark"]) .ui-pm__item:active { background: #313135; }
:where(.dark, [data-theme="dark"]) .ui-pm__track { background: rgba(255, 255, 255, 0.1); }
:where(.dark, [data-theme="dark"]) .ui-pm__next:hover,
:where(.dark, [data-theme="dark"]) .ui-pm__next:focus-visible { background: var(--aui-subtle, rgba(255, 255, 255, 0.06)); }
`;export{L as AppsIcon,H as DocsIcon,B as LanguageIcon,C as LogoutIcon,R as ProfileMenu,P as SettingsIcon};
