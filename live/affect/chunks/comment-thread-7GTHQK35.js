"use client";import{a as H}from"./chunk-FYSIQCEG.js";import{b as x,c as T}from"./chunk-GPAYZRJL.js";var a=x(H()),t=x(T());function I(i,r){let s=Math.max(0,Math.round((r-i)/1e3));if(s<45)return"just now";let n=Math.round(s/60);if(n<60)return`${n}min ago`;let d=Math.round(n/60);if(d<24)return`${d}h ago`;let c=Math.round(d/24);return c<30?`${c}d ago`:c<365?`${Math.round(c/30)}mo ago`:`${Math.round(c/365)}y ago`}var L=new Intl.NumberFormat("en"),E=i=>i.split(/\s+/).map(r=>Array.from(r).find(s=>/[\p{L}\p{N}]/u.test(s))).filter(Boolean).slice(0,2).join("").toUpperCase();function P({title:i="Comment",messages:r,currentUser:s,assistant:n,onReply:d,onClose:c,className:f}){let[p,v]=(0,a.useState)(r),[M]=(0,a.useState)(()=>new Set(r.filter(e=>e.author.assistant).map(e=>e.id))),[A,C]=(0,a.useState)(new Set),[g,w]=(0,a.useState)(""),[h,y]=(0,a.useState)(!1),[S,b]=(0,a.useState)(()=>Date.now()),l=(0,a.useRef)(null),D=O(l);(0,a.useEffect)(()=>{let e=window.setInterval(()=>b(Date.now()),3e4);return()=>window.clearInterval(e)},[]),(0,a.useEffect)(()=>{l.current?.scrollTo({top:l.current.scrollHeight,behavior:"smooth"})},[p.length,h]);let R=async()=>{let e=g.trim();if(!e||h)return;w(""),b(Date.now()),k(!0),v(u=>[...u,{id:`m-${Date.now()}`,author:s,createdAt:Date.now(),text:e}]);let o=d?.(e);if(o){y(!0);try{let u=await o;u&&v(_=>[..._,{...u,createdAt:Date.now()}])}finally{y(!1),b(Date.now())}}},k=e=>{let o=l.current;o&&(o.style.maxHeight=e?`${o.offsetHeight}px`:"")},$=e=>{k(!1),C(o=>{let u=new Set(o);return u.has(e)?u.delete(e):u.add(e),u})};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{href:"ui-comment-thread",precedence:"default",children:j}),(0,t.jsxs)("section",{className:["ui-ct",f].filter(Boolean).join(" "),"aria-label":i,children:[(0,t.jsxs)("header",{className:"ui-ct__head",children:[(0,t.jsx)("h3",{className:"ui-ct__title",title:i,dir:"auto",children:i}),(0,t.jsxs)("span",{className:"ui-ct__count",children:[L.format(p.length)," ",p.length===1?"message":"messages"]}),c&&(0,t.jsx)("button",{type:"button",className:"ui-ct__icon-btn","aria-label":"Close comment",onClick:c,children:(0,t.jsx)(m,{d:"m4 4 8 8M12 4l-8 8"})})]}),(0,t.jsx)("div",{className:"ui-ct__card ui-ct__morph",ref:D,children:(0,t.jsxs)("div",{className:"ui-ct__scroll",ref:l,"aria-live":"polite",children:[p.map(e=>{let o=A.has(e.id),u=/^\/edit\b/i.test(e.text.trim());return(0,t.jsxs)("article",{className:"ui-ct__msg","data-delayed":M.has(e.id)||void 0,children:[(0,t.jsxs)("div",{className:"ui-ct__meta",children:[(0,t.jsx)(z,{author:e.author}),(0,t.jsx)("span",{className:"ui-ct__name",title:e.author.name,dir:"auto",children:e.author.name}),(0,t.jsx)("time",{className:"ui-ct__time",dateTime:new Date(e.createdAt).toISOString(),children:I(+e.createdAt,S)})]}),e.text&&(0,t.jsx)("p",{className:"ui-ct__text",dir:"auto",children:u?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"ui-ct__command",children:"/Edit"})," ",e.text.trim().replace(/^\/edit\s*/i,"")]}):e.text}),e.status&&(0,t.jsxs)("div",{className:"ui-ct__status",children:[(0,t.jsxs)("button",{type:"button",className:"ui-ct__status-btn","aria-expanded":o,disabled:!e.details?.length,onClick:()=>$(e.id),children:[(0,t.jsx)("span",{className:"ui-ct__check",children:(0,t.jsx)(m,{d:"m4 8.3 2.6 2.6L12 5.4",size:12})}),(0,t.jsx)("span",{className:"ui-ct__status-text",title:e.status,dir:"auto",children:e.status}),!!e.details?.length&&(0,t.jsx)("span",{className:"ui-ct__chevron",children:(0,t.jsx)(m,{d:"m4.5 6.25 3.5 3.5 3.5-3.5",size:14})})]}),!!e.details?.length&&(0,t.jsx)("div",{className:"ui-ct__details","data-open":o||void 0,inert:!o,children:(0,t.jsx)("ul",{children:e.details.map((_,N)=>(0,t.jsx)("li",{dir:"auto",style:{"--i":N},children:_},N))})})]})]},e.id)}),h&&n&&(0,t.jsxs)("article",{className:"ui-ct__msg","aria-label":`${n.name} is thinking`,children:[(0,t.jsxs)("div",{className:"ui-ct__meta",children:[(0,t.jsx)(z,{author:n}),(0,t.jsx)("span",{className:"ui-ct__name",children:n.name})]}),(0,t.jsx)("p",{className:"ui-ct__thinking",children:"Thinking\u2026"})]})]})}),(0,t.jsxs)("form",{className:"ui-ct__composer",onSubmit:e=>{e.preventDefault(),R()},children:[(0,t.jsx)("input",{className:"ui-ct__input",value:g,onChange:e=>w(e.target.value),placeholder:n?`Reply, or ask @${n.name}\u2026`:"Add comment\u2026","aria-label":"Reply"}),(0,t.jsx)("button",{type:"submit",className:"ui-ct__send","aria-label":"Send reply",disabled:!g.trim()||h,children:(0,t.jsx)(m,{d:"M8 13V3M3.5 7.5 8 3l4.5 4.5",size:14})})]})]})]})}function z({author:i}){let[r,s]=(0,a.useState)(!1);return i.avatar&&typeof i.avatar!="string"?(0,t.jsx)("span",{className:"ui-ct__avatar",children:i.avatar}):typeof i.avatar=="string"&&!r?(0,t.jsx)("img",{className:"ui-ct__avatar",src:i.avatar,alt:"",width:24,height:24,loading:"lazy",onError:()=>s(!0)}):(0,t.jsx)("span",{className:"ui-ct__avatar ui-ct__avatar--initials","aria-hidden":"true",children:E(i.name)})}function U(){let i=(0,a.useId)();return(0,t.jsxs)("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[(0,t.jsx)("defs",{children:(0,t.jsxs)("linearGradient",{id:`${i}-fill`,x1:"3",y1:"3",x2:"21",y2:"21",gradientUnits:"userSpaceOnUse",children:[(0,t.jsx)("stop",{offset:"0",stopColor:"#5b9dff"}),(0,t.jsx)("stop",{offset:"0.5",stopColor:"#2f6bff"}),(0,t.jsx)("stop",{offset:"1",stopColor:"#8b5cf6"})]})}),(0,t.jsx)("circle",{cx:"12",cy:"12",r:"12",fill:`url(#${i}-fill)`})]})}var m=({d:i,size:r=16})=>(0,t.jsx)("svg",{viewBox:"0 0 16 16",width:r,height:r,fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,t.jsx)("path",{d:i})});function O(i){let r=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{let s=r.current,n=i.current;if(!s||!n)return;let d=()=>{s.style.height=`${n.offsetHeight}px`};d();let c=new ResizeObserver(d);c.observe(n);let f=requestAnimationFrame(()=>s.setAttribute("data-smooth",""));return()=>{c.disconnect(),cancelAnimationFrame(f)}},[i]),r}var j=`
.ui-ct {
  --ui-ct-tray: var(--aui-subtle, #f0f0f0);
  --ui-ct-card: var(--aui-surface, #ffffff);
  --ui-ct-ink: var(--aui-ink, #171717);
  --ui-ct-text: var(--aui-ink, #404040);
  --ui-ct-muted: var(--aui-muted, #8f8f8f);
  --ui-ct-accent: var(--aui-blue, #4fb0fe);
  --ui-ct-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ct-ok: var(--aui-success, #1e8a4f);
  --ui-ct-accent-text: var(--aui-blue, #4fb0fe);
  --ui-ct-border: var(--aui-border, #e5e5e5);
  --ui-ct-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-ct-hover: var(--aui-subtle, rgba(0, 0, 0, 0.05));
  --ui-ct-row-hover: var(--aui-subtle, #f5f5f5);
  --ui-ct-initials: #eef7ff;
  --ui-ct-dot: #d4d4d4;
  --ui-ct-subtle: var(--aui-placeholder, #a3a3a3);
  --ui-ct-avatar-ring: rgba(0, 0, 0, 0.06);
  --ui-ct-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 420px;
  /* Like the Chat Composer: a gray tray with heading and reply field, the white card sits on top of it */
  background: var(--ui-ct-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-ct-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-ct *, .ui-ct *::before, .ui-ct *::after { box-sizing: border-box; }
.ui-ct button { margin: 0; font: inherit; color: inherit; cursor: pointer; }
.ui-ct button:focus-visible { outline: 2px solid var(--ui-ct-focus); outline-offset: 2px; }

.ui-ct__head {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding: 6px 10px 6px 18px;
}
/* A long title takes two lines at most \u2013 the count and close stay in place */
.ui-ct__title { display: -webkit-box; min-width: 0; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; margin: 0; font-size: 15px; font-weight: 500; line-height: 22px; }
.ui-ct__count { flex: none; margin-right: auto; white-space: nowrap; font-size: 12.5px; color: var(--ui-ct-muted); }
.ui-ct__icon-btn {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  color: var(--ui-ct-muted) !important;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-ct__icon-btn:hover { background: var(--ui-ct-hover); color: var(--ui-ct-ink) !important; }

.ui-ct__card {
  background: var(--ui-ct-card);
  border: 1px solid var(--ui-ct-border);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: var(--ui-ct-shadow);
}
.ui-ct__scroll {
  display: grid;
  gap: 18px;
  align-content: start;
  min-height: var(--ui-ct-min-height, 0px);
  max-height: var(--ui-ct-max-height, 340px);
  padding: 16px 18px 18px;
  overflow-y: auto;
  scrollbar-width: thin;
}
/* Each message builds up piece by piece: name row, text, status \u2013 the assistant's first reply a beat later */
.ui-ct__msg { --ui-ct-d: 0ms; min-width: 0; }
.ui-ct__msg[data-delayed] { --ui-ct-d: 700ms; }
.ui-ct__msg > * { animation: ui-ct-in 420ms var(--ui-ct-ease) both; animation-delay: var(--ui-ct-d); }
.ui-ct__msg > :nth-child(2) { animation-delay: calc(var(--ui-ct-d) + 80ms); }
.ui-ct__msg > :nth-child(3) { animation-delay: calc(var(--ui-ct-d) + 160ms); }
.ui-ct__meta { display: flex; align-items: center; gap: 9px; min-width: 0; }
.ui-ct__avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  overflow: hidden;
}
img.ui-ct__avatar { box-shadow: 0 0 0 1px var(--ui-ct-avatar-ring); }
.ui-ct__avatar svg { width: 100%; height: 100%; }
.ui-ct__avatar--initials { background: var(--ui-ct-initials); font-size: 9px; font-weight: 600; color: var(--ui-ct-accent-text); }
.ui-ct__name { min-width: 0; overflow: hidden; font-size: 14px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; }
.ui-ct__time { flex: none; margin-left: auto; white-space: nowrap; font-size: 12.5px; color: var(--ui-ct-muted); font-variant-numeric: tabular-nums; }
.ui-ct__text { margin: 8px 0 0; font-size: 14px; line-height: 21px; overflow-wrap: anywhere; white-space: pre-line; text-align: start; color: var(--ui-ct-text); }
.ui-ct__command { color: var(--ui-ct-muted); }

.ui-ct__status { margin-top: 8px; }
.ui-ct__status-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  height: 26px;
  padding: 0 6px 0 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  font-size: 14px !important;
  transition: background-color 140ms ease;
}
/* The global button reset sets margin: 0 \u2013 shift the row so the check icon sits centered under the avatars */
.ui-ct .ui-ct__status-btn { margin-left: -4px; }
.ui-ct__status-btn:hover:not(:disabled) { background: var(--ui-ct-row-hover); }
.ui-ct__status-btn:disabled { cursor: default; }
.ui-ct__status-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ct__check, .ui-ct__chevron { flex: none; }
.ui-ct__check {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--ui-ct-ok);
  color: #fff;
}
.ui-ct__chevron { display: grid; color: var(--ui-ct-muted); transition: transform 260ms var(--ui-ct-ease); }
.ui-ct__status-btn[aria-expanded="true"] .ui-ct__chevron { transform: rotate(180deg); }
.ui-ct__details {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-ct-ease);
}
.ui-ct__details[data-open] { grid-template-rows: 1fr; }
.ui-ct__details ul {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 0 0 28px;
  list-style: none;
}
.ui-ct__details li {
  position: relative;
  margin-top: 6px;
  font-size: 13px;
  line-height: 19px;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-ct-muted);
  /* Closing: lines fade out quickly while the box folds */
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 160ms ease, transform 220ms var(--ui-ct-ease);
}
/* Opening: lines come in one after another */
.ui-ct__details[data-open] li {
  opacity: 1;
  transform: none;
  transition-duration: 320ms, 420ms;
  transition-delay: calc(60ms + var(--i, 0) * 60ms);
}
/* Tree lines instead of dots: each line gets its own corner \u2013 down on the axis of the check icon, then a rounded turn right */
.ui-ct__details li:first-child { margin-top: 5px; }
.ui-ct__details li::before {
  content: "";
  position: absolute;
  left: -16.625px;
  top: -3px;
  width: 10.5px;
  height: 13px;
  border-left: 1.25px solid var(--ui-ct-dot);
  border-bottom: 1.25px solid var(--ui-ct-dot);
  border-bottom-left-radius: 5px;
}
/* The first branch starts with a small gap under the check icon */
.ui-ct__details li:first-child::before {
  top: -5px;
  height: 15px;
}

.ui-ct__thinking {
  display: inline-block;
  margin: 8px 0 0;
  font-size: 14px;
  background: linear-gradient(90deg, var(--ui-ct-subtle) 0%, var(--ui-ct-subtle) 35%, rgba(255, 255, 255, 0.9) 50%, var(--ui-ct-subtle) 65%, var(--ui-ct-subtle) 100%);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ui-ct-shine 1.6s linear infinite;
}

.ui-ct__composer {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 9px 9px 18px;
}
.ui-ct__input {
  flex: 1;
  min-width: 0;
  height: 32px;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 14px;
  color: var(--ui-ct-ink);
}
.ui-ct__input::placeholder { color: var(--ui-ct-subtle); }
.ui-ct__send {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(#323137, #201e25);
  box-shadow: 0 0 0 1px #0d0d0d, 0 2px 4px rgba(0, 0, 0, 0.1);
  color: #fff !important;
  transition: opacity 160ms ease, transform 160ms ease;
}
.ui-ct__send:disabled { opacity: 0.3; cursor: default; }
.ui-ct__send:not(:disabled):active { transform: scale(0.94); }

@keyframes ui-ct-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-ct-shine { from { background-position: 100% 0; } to { background-position: 0% 0; } }
@media (prefers-reduced-motion: reduce) {
  .ui-ct__msg > *, .ui-ct__thinking { animation: none; }
  .ui-ct__details, .ui-ct__details li, .ui-ct__chevron { transition: none; }
}

/* Height changes glide instead of jumping */
.ui-ct__morph { overflow: hidden; }
.ui-ct__morph[data-smooth] { transition: height 380ms var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1)); }
@media (prefers-reduced-motion: reduce) { .ui-ct__morph[data-smooth] { transition: none; } }


/* Text fields: no focus box while typing \u2013 also against global :focus-visible rules of the host page */
.ui-ct input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ct textarea:focus-visible,
.ui-ct [contenteditable]:focus-visible { outline: none; }
/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ct {
  --ui-ct-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-ct-tray: var(--aui-subtle, #161618);
  --ui-ct-card: var(--aui-surface, #232326);
  --ui-ct-ink: var(--aui-ink, #ededed);
  --ui-ct-text: var(--aui-ink, #c4c4c4);
  --ui-ct-muted: var(--aui-muted, #8f8f8f);
  --ui-ct-ok: #1e8a4f;
  --ui-ct-accent-text: var(--aui-info, #4fb0fe);
  --ui-ct-border: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ct-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-ct-hover: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-ct-row-hover: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-ct-initials: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
  --ui-ct-dot: rgba(255, 255, 255, 0.14);
  --ui-ct-subtle: var(--aui-placeholder, #6b6b70);
  --ui-ct-avatar-ring: rgba(255, 255, 255, 0.08);
}
:where(.dark, [data-theme="dark"]) .ui-ct__send {
  background: linear-gradient(#f4f4f5, #e4e4e7);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.35), inset 0 1px 0 #ffffff;
  color: #121213 !important;
}
`;export{U as AssistantMark,P as CommentThread};
