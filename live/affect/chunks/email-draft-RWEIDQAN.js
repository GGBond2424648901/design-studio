"use client";import{a as ee}from"./chunk-FYSIQCEG.js";import{b as R,c as A}from"./chunk-GPAYZRJL.js";var a=R(ee()),e=R(A()),ie=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],v=t=>t.name.trim().split(/\s+/)[0]??"",ae=t=>t.trim().split(/\s+/).map(l=>l.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),B=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),te={name:"",email:""},ne=[{id:"friendly",label:"Friendly",body:t=>`Hi ${v(t)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:t=>`Hi ${v(t)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:t=>`Dear ${t.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function de({reference:t="SUB-1182",account:l="Northwind Logistics",amount:f="$8,900",status:d="Renews in 5 days",agent:x="Renewal agent",contacts:b=ie,attachment:s="Renewal-quote.pdf",tones:E=ne,link:g={label:"Review quote",href:"#"},onSend:F,onDiscard:O,className:q}){let[n,K]=(0,a.useState)(b[0]??te),[u,T]=(0,a.useState)(s),[C,P]=(0,a.useState)(E[0]?.id??""),[c,_]=(0,a.useState)(null),[D,p]=(0,a.useState)(!1),[w,y]=(0,a.useState)(!1),[r,k]=(0,a.useState)("draft"),[U,G]=(0,a.useState)(0),L=(0,a.useRef)(null),Y=re(L),z=(0,a.useRef)(null),M=(0,a.useRef)(null),S=(0,a.useRef)([]),J=E.find(i=>i.id===C)?.body(n)??"",N=c??J;(0,a.useEffect)(()=>()=>S.current.forEach(i=>window.clearTimeout(i)),[]),(0,a.useEffect)(()=>{if(!w)return;let i=m=>{M.current?.contains(m.target)||y(!1)},o=m=>m.key==="Escape"&&y(!1);return document.addEventListener("pointerdown",i),document.addEventListener("keydown",o),()=>{document.removeEventListener("pointerdown",i),document.removeEventListener("keydown",o)}},[w]),(0,a.useLayoutEffect)(()=>{let i=z.current;i&&(i.style.height="auto",i.style.height=`${i.scrollHeight}px`)},[D,N]);let H=()=>{_(N),p(!0),requestAnimationFrame(()=>{let i=z.current;i&&(i.focus(),i.setSelectionRange(i.value.length,i.value.length))})},Q=i=>{i===C&&c===null||(P(i),_(null),p(!1),G(o=>o+1))},W=i=>{K(i),y(!1);let o=n.name.trim(),m=[o&&B(o),v(n)&&`\\b${B(v(n))}\\b`].filter(Boolean);c!==null&&m.length&&_(c.replace(new RegExp(m.join("|"),"g"),X=>X===o?i.name.trim():v(i)))},j=()=>{r!=="draft"||!n.email||(p(!1),k("sending"),S.current.push(window.setTimeout(()=>{k("sent"),F?.({to:n,body:`${N} ${g.label}: ${g.href}`,attachment:u})},900)))},Z=()=>{p(!1),k("discarded"),O?.()},V=()=>k("draft"),I=r==="draft"||r==="sending",$=r==="sent"?{text:"Sent",tone:"ok"}:r==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return(0,e.jsxs)("div",{className:["ui-ed",q].filter(Boolean).join(" "),children:[(0,e.jsx)("style",{href:"ui-email-draft",precedence:"default",children:oe}),(0,e.jsxs)("div",{className:"ui-ed__record",children:[(0,e.jsxs)("div",{className:"ui-ed__ref",children:[(0,e.jsx)("span",{className:"ui-ed__id",title:t,children:t}),d&&(0,e.jsx)("span",{className:"ui-ed__status",dir:"auto",title:d,children:d}),(0,e.jsx)("span",{className:"ui-ed__amount",children:f})]}),(0,e.jsx)("span",{className:"ui-ed__account",dir:"auto",children:l})]}),(0,e.jsx)("div",{className:"ui-ed__outer",ref:Y,children:(0,e.jsx)("div",{ref:L,children:I?(0,e.jsxs)("div",{className:"ui-ed__card","data-sending":r==="sending"?"":void 0,children:[(0,e.jsxs)("div",{className:"ui-ed__meta",children:[(0,e.jsxs)("div",{className:"ui-ed__to",ref:M,children:[(0,e.jsx)("span",{className:"ui-ed__label",children:"to"}),n.email?(0,e.jsxs)("button",{type:"button",className:"ui-ed__recipient","aria-haspopup":"listbox","aria-expanded":w,title:`${n.name} <${n.email}>`,onClick:()=>y(i=>!i),children:[(0,e.jsx)("span",{className:"ui-ed__name",dir:"auto",children:n.name})," ",(0,e.jsxs)("span",{className:"ui-ed__email",children:["(",n.email,")"]}),(0,e.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:(0,e.jsx)("path",{d:"m7 10 5 5 5-5"})})]}):(0,e.jsx)("span",{className:"ui-ed__email",children:"No recipient"}),w&&(0,e.jsx)("ul",{className:"ui-ed__menu",role:"listbox","aria-label":"Recipient",children:b.map((i,o)=>(0,e.jsx)("li",{children:(0,e.jsxs)("button",{type:"button",role:"option","aria-selected":i.email===n.email,onClick:()=>W(i),children:[(0,e.jsx)("span",{className:"ui-ed__avatar","aria-hidden":"true",children:ae(i.name)}),(0,e.jsxs)("span",{className:"ui-ed__menu-text",dir:"auto",children:[i.name,(0,e.jsx)("small",{children:i.email})]}),i.email===n.email&&(0,e.jsx)("svg",{className:"ui-ed__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,e.jsx)("path",{d:"m6 12.5 4 4 8-9"})})]})},`${i.email}-${o}`))})]}),u?(0,e.jsxs)("span",{className:"ui-ed__file",children:[(0,e.jsx)(h,{children:(0,e.jsx)("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),(0,e.jsx)("span",{className:"ui-ed__file-name",title:u,children:u}),(0,e.jsx)("button",{type:"button","aria-label":`Remove ${u}`,onClick:()=>T(null),children:(0,e.jsx)(h,{children:(0,e.jsx)("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):s&&(0,e.jsxs)("button",{type:"button",className:"ui-ed__attach",onClick:()=>T(s),children:[(0,e.jsx)(h,{children:(0,e.jsx)("path",{d:"M12 6v12M6 12h12"})}),(0,e.jsxs)("span",{className:"ui-ed__file-name",title:s,children:["Attach ",s]})]})]}),(0,e.jsx)("div",{className:"ui-ed__body",children:D?(0,e.jsx)("textarea",{ref:z,className:"ui-ed__edit",dir:"auto",value:c??"",onChange:i=>_(i.target.value),onKeyDown:i=>{i.key==="Enter"&&(i.metaKey||i.ctrlKey)&&(i.preventDefault(),j()),i.key==="Escape"&&p(!1)},onBlur:()=>p(!1),"aria-label":"Email text"}):(0,e.jsxs)("p",{className:"ui-ed__text",dir:"auto",onClick:H,title:"Click to edit",children:[N," ",(0,e.jsx)("a",{href:g.href,onClick:i=>i.stopPropagation(),children:g.label})]},U)}),(0,e.jsxs)("div",{className:"ui-ed__actions",children:[(0,e.jsxs)("div",{className:"ui-ed__tones",role:"group","aria-label":"Tone",children:[E.map(i=>(0,e.jsx)("button",{type:"button","aria-pressed":C===i.id&&c===null,onClick:()=>Q(i.id),children:i.label},i.id)),(0,e.jsx)("button",{type:"button",className:"ui-ed__edit-btn","aria-pressed":D,"aria-label":"Edit text",onClick:H,children:(0,e.jsx)(h,{children:(0,e.jsx)("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),(0,e.jsxs)("div",{className:"ui-ed__buttons",children:[(0,e.jsx)("button",{type:"button",className:"ui-ed__secondary",onClick:Z,disabled:r==="sending",children:"Discard"}),(0,e.jsx)("button",{type:"button",className:"ui-ed__primary",onClick:j,disabled:r==="sending"||!n.email,children:r==="sending"?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("span",{className:"ui-ed__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]}):(0,e.jsxs)("div",{className:"ui-ed__receipt",role:"status",children:[(0,e.jsx)("span",{className:"ui-ed__receipt-icon","data-tone":r==="sent"?"ok":"muted","aria-hidden":"true",children:(0,e.jsx)(h,{children:r==="sent"?(0,e.jsx)("path",{d:"m6 12.5 4 4 8-9"}):(0,e.jsx)("path",{d:"M7 7l10 10M17 7 7 17"})})}),(0,e.jsx)("span",{className:"ui-ed__receipt-text",children:r==="sent"?(0,e.jsxs)(e.Fragment,{children:["Sent to ",(0,e.jsx)("b",{dir:"auto",children:n.name}),u?` with ${u}`:""]}):"Draft discarded"}),(0,e.jsx)("button",{type:"button",className:"ui-ed__undo",onClick:V,children:"Undo"})]})})}),(0,e.jsxs)("div",{className:"ui-ed__foot",children:[(0,e.jsx)("span",{className:"ui-ed__agent",title:x,children:x}),(0,e.jsx)("span",{className:"ui-ed__badge","data-tone":$.tone,children:$.text},$.text),I&&(0,e.jsx)("span",{className:"ui-ed__hint",children:"\u2318 Enter to send"})]})]})}var h=({children:t})=>(0,e.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t});function re(t){let l=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{let f=l.current,d=t.current;if(!f||!d)return;let x=()=>{f.style.height=`${d.offsetHeight}px`};x();let b=new ResizeObserver(x);b.observe(d);let s=requestAnimationFrame(()=>f.setAttribute("data-smooth",""));return()=>{b.disconnect(),cancelAnimationFrame(s)}},[t]),l}var oe=`
.ui-ed {
  --ui-ed-tray: var(--aui-subtle, #f0f0f0);
  --ui-ed-card: #ffffff;
  --ui-ed-card-line: var(--aui-border, #e5e5e5);
  --ui-ed-line: var(--aui-border, #ececec);
  --ui-ed-ink: var(--aui-ink, #171717);
  --ui-ed-text: var(--aui-ink, #404040);
  --ui-ed-muted: var(--aui-muted, #8f8f8f);
  --ui-ed-chip: #f5f5f5;
  --ui-ed-chip-line: #ebebeb;
  --ui-ed-hover: var(--aui-subtle, #f5f5f5);
  --ui-ed-warn: var(--aui-warning, #b25e00);
  --ui-ed-warn-bg: #fdeedd;
  --ui-ed-ok: var(--aui-success, #1e8a4f);
  --ui-ed-ok-bg: #e6f5ec;
  --ui-ed-btn-top: #323137;
  --ui-ed-btn-bottom: #201e25;
  --ui-ed-btn-ring: #0d0d0d;
  --ui-ed-btn-text: #ffffff;
  --ui-ed-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ed-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-ed-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  width: 100%;
  max-width: 520px;
  container-type: inline-size;
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  background: var(--ui-ed-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-ed-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-ed *, .ui-ed *::before, .ui-ed *::after { box-sizing: border-box; }
.ui-ed button { font: inherit; color: inherit; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-ed button:focus-visible, .ui-ed a:focus-visible { outline: 2px solid var(--ui-ed-focus); outline-offset: 2px; }
.ui-ed svg { width: 15px; height: 15px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- Record on the tray ---------- */

.ui-ed__record { display: grid; gap: 2px; padding: 8px 10px 10px; }
.ui-ed__ref { display: flex; align-items: center; gap: 8px; min-width: 0; }
/* The status gives way first, then the reference \u2013 the amount never does */
.ui-ed__id { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; }
.ui-ed__status {
  flex: 0 100 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 2px 8px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-ed-warn-bg);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ed-warn);
  white-space: nowrap;
}
.ui-ed__amount { flex: none; margin-left: auto; white-space: nowrap; font-size: 15px; font-weight: 500; font-variant-numeric: tabular-nums; }
.ui-ed__account { overflow-wrap: anywhere; font-size: 13px; color: var(--ui-ed-muted); }

.ui-ed__outer { position: relative; }
.ui-ed__outer[data-smooth] { transition: height 360ms var(--ui-ed-ease); }

/* ---------- Email card ---------- */

.ui-ed__card {
  border: 1px solid var(--ui-ed-card-line);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--aui-surface, var(--ui-ed-card));
  box-shadow: var(--ui-ed-shadow);
  animation: ui-ed-in 320ms var(--ui-ed-ease) both;
  transition: opacity 220ms ease;
}
.ui-ed__card[data-sending] { opacity: 0.7; pointer-events: none; }

.ui-ed__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 14px;
  padding: 12px 0 11px;
  border-bottom: 1px solid var(--ui-ed-line);
}
.ui-ed__to { position: relative; display: flex; align-items: center; gap: 6px; min-width: 0; }
.ui-ed__label { font-size: 13px; color: var(--ui-ed-muted); }
.ui-ed__recipient {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  height: 26px;
  padding: 0 6px 0 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-ed-chip);
  box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line));
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  transition: background-color 160ms ease;
}
.ui-ed__recipient:hover { background: color-mix(in srgb, var(--ui-ed-chip) 80%, var(--ui-ed-ink) 6%); }
/* A long name shortens; the address gives way before it */
.ui-ed__name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-ed__email { flex: 0 100 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; color: var(--ui-ed-muted); }
.ui-ed__recipient svg { width: 14px; height: 14px; color: var(--ui-ed-muted); transition: transform 220ms var(--ui-ed-ease); }
.ui-ed__recipient[aria-expanded="true"] svg { transform: rotate(180deg); }

.ui-ed__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 18px;
  z-index: 5;
  display: grid;
  gap: 2px;
  min-width: 250px;
  max-width: calc(100cqw - 36px);
  max-height: 288px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 5px;
  list-style: none;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--aui-overlay, var(--ui-ed-card));
  box-shadow: var(--aui-shadow-popover, 0 0 0 1px var(--ui-ed-card-line), 0 10px 30px rgba(0, 0, 0, 0.1));
  animation: ui-ed-menu 200ms var(--ui-ed-ease) both;
  transform-origin: top left;
}
.ui-ed__menu button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 7px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  text-align: left;
  font-size: 13px;
}
.ui-ed__menu button:hover { background: var(--ui-ed-hover); }
.ui-ed__avatar {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  background: var(--ui-ed-chip);
  box-shadow: inset 0 0 0 1px var(--ui-ed-chip-line);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--ui-ed-text);
}
.ui-ed__menu-text { display: grid; flex: 1; min-width: 0; overflow-wrap: anywhere; }
.ui-ed__menu-text small { font-size: 12px; color: var(--ui-ed-muted); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ed__tick { color: var(--ui-ed-ink); }

.ui-ed__file {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  font-size: 13px;
  color: var(--ui-ed-muted);
  white-space: nowrap;
}
/* The file name shortens, the remove button always stays in reach */
.ui-ed__file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-ed__file button,
.ui-ed__attach {
  display: grid;
  place-items: center;
  border: 0;
  background: none;
  color: var(--ui-ed-muted) !important;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ed__file button { flex: none; width: 20px; height: 20px; padding: 0; border-radius: calc(var(--aui-radius-sm, 7px) - 1px); }
.ui-ed__file button svg { width: 13px; height: 13px; }
.ui-ed__file button:hover { background: var(--ui-ed-hover); color: var(--ui-ed-ink) !important; }
.ui-ed__attach { display: inline-flex; min-width: 0; gap: 4px; padding: 3px 6px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); font-size: 13px; white-space: nowrap; }
.ui-ed__attach:hover { background: var(--ui-ed-hover); color: var(--ui-ed-ink) !important; }

/* Body */
.ui-ed__body { padding: 12px 14px 4px; }
.ui-ed__text {
  margin: -4px -6px;
  padding: 4px 6px;
  border-radius: calc(var(--aui-radius, 10px) - 2px);
  font-size: 15px;
  line-height: 1.6;
  color: var(--ui-ed-text);
  white-space: pre-line;
  overflow-wrap: anywhere;
  cursor: text;
  transition: background-color 160ms ease;
  animation: ui-ed-fade 280ms ease both;
}
.ui-ed__text:hover { background: var(--ui-ed-hover); }
.ui-ed__text a {
  color: var(--ui-ed-text);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--ui-ed-text) 35%, transparent);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
}
.ui-ed__text a:hover { text-decoration-color: currentColor; }
.ui-ed__edit {
  display: block;
  width: calc(100% + 12px);
  margin: -4px -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius, 10px) - 2px);
  background: var(--ui-ed-hover);
  box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line));
  outline: none;
  resize: none;
  overflow: hidden;
  font: inherit;
  font-size: 15px;
  line-height: 1.6;
  color: var(--ui-ed-ink);
}

/* Actions */
.ui-ed__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 10px 10px 14px;
}
.ui-ed__tones { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-width: 0; }
.ui-ed__tones button {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 9px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 12.5px;
  color: var(--ui-ed-muted) !important;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ed__tones button:hover { color: var(--ui-ed-ink) !important; }
.ui-ed__tones button[aria-pressed="true"] { background: var(--aui-subtle, var(--ui-ed-chip)); color: var(--ui-ed-ink) !important; box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line)); }
.ui-ed__tones .ui-ed__edit-btn { width: 28px; padding: 0; justify-content: center; margin-left: 4px; }
.ui-ed__buttons { display: flex; gap: 8px; margin-left: auto; }
.ui-ed__secondary,
.ui-ed__primary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--aui-radius, 10px);
  font-size: 14px;
  font-weight: 500;
  transition: background-color 160ms ease, transform 160ms ease, filter 160ms ease;
}
.ui-ed__secondary { background: var(--ui-ed-card); box-shadow: inset 0 0 0 1px var(--ui-ed-card-line); color: var(--ui-ed-text) !important; }
.ui-ed__secondary:hover { background: var(--ui-ed-hover); }
.ui-ed__primary {
  background: linear-gradient(180deg, var(--ui-ed-btn-top), var(--ui-ed-btn-bottom));
  box-shadow: 0 0 0 1px var(--ui-ed-btn-ring), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: var(--ui-ed-btn-text) !important;
}
.ui-ed__primary:hover { filter: brightness(1.12); }
.ui-ed__secondary:active, .ui-ed__primary:active { transform: scale(0.98); }
.ui-ed__spinner {
  width: 13px;
  height: 13px;
  border: 1.8px solid color-mix(in srgb, var(--ui-ed-btn-text) 30%, transparent);
  border-top-color: var(--ui-ed-btn-text);
  border-radius: 50%;
  animation: ui-ed-spin 700ms linear infinite;
}

/* ---------- Receipt after send / discard ---------- */

.ui-ed__receipt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 10px 12px 12px;
  border: 1px solid var(--ui-ed-card-line);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--aui-surface, var(--ui-ed-card));
  box-shadow: var(--ui-ed-shadow);
  font-size: 14px;
  color: var(--ui-ed-text);
  animation: ui-ed-in 320ms var(--ui-ed-ease) both;
}
.ui-ed__receipt b { font-weight: 500; color: var(--ui-ed-ink); }
.ui-ed__receipt-icon {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  background: var(--ui-ed-chip);
  color: var(--ui-ed-muted);
}
.ui-ed__receipt-icon[data-tone="ok"] { background: var(--ui-ed-ok-bg); color: var(--ui-ed-ok); }
.ui-ed__receipt-icon svg { width: 14px; height: 14px; stroke-width: 2.2; }
.ui-ed__receipt-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-ed__undo {
  padding: 4px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-ed-ink) !important;
  transition: background-color 160ms ease;
}
.ui-ed__undo:hover { background: var(--ui-ed-hover); }

/* ---------- Footer on the tray ---------- */

.ui-ed__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 10px 6px; }
.ui-ed__agent { min-width: 0; overflow-wrap: anywhere; font-size: 14px; color: var(--ui-ed-ink); }
.ui-ed__badge {
  flex: none;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  font-size: 12.5px;
  font-weight: 500;
  animation: ui-ed-fade 260ms ease both;
}
.ui-ed__badge[data-tone="ok"] { background: var(--ui-ed-ok-bg); color: var(--ui-ed-ok); }
.ui-ed__badge[data-tone="muted"] { background: var(--aui-subtle, var(--ui-ed-chip)); color: var(--ui-ed-muted); }
.ui-ed__hint { margin-left: auto; font-size: 12px; color: var(--ui-ed-muted); }

@keyframes ui-ed-in { from { opacity: 0; transform: translateY(4px) scale(0.99); } }
@keyframes ui-ed-fade { from { opacity: 0; } }
@keyframes ui-ed-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ed-spin { to { transform: rotate(360deg); } }

@media (max-width: 480px) {
  .ui-ed__email, .ui-ed__hint { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-ed__outer[data-smooth] { transition: none; }
  .ui-ed__card, .ui-ed__receipt, .ui-ed__text, .ui-ed__badge, .ui-ed__menu { animation: none; }
}


/* Text fields: no focus box while typing \u2013 also against global :focus-visible rules of the host page */
.ui-ed input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ed textarea:focus-visible,
.ui-ed [contenteditable]:focus-visible { outline: none; }
/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ed {
  --ui-ed-tray: var(--aui-subtle, #161618);
  --ui-ed-card: #232326;
  --ui-ed-card-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ed-line: var(--aui-border, rgba(255, 255, 255, 0.07));
  --ui-ed-ink: var(--aui-ink, #ededed);
  --ui-ed-text: var(--aui-ink, #c4c4c4);
  --ui-ed-muted: var(--aui-muted, #8f8f8f);
  --ui-ed-chip: #2a2a2d;
  --ui-ed-chip-line: rgba(255, 255, 255, 0.08);
  --ui-ed-hover: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-ed-warn: var(--aui-orange, #f2a15c);
  --ui-ed-warn-bg: color-mix(in srgb, var(--aui-orange, #f2a15c) 14%, transparent);
  --ui-ed-ok: var(--aui-success, #7dcf9f);
  --ui-ed-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-ed-btn-top: #f4f4f5;
  --ui-ed-btn-bottom: #e4e4e7;
  --ui-ed-btn-ring: rgba(0, 0, 0, 0.6);
  --ui-ed-btn-text: #121213;
  --ui-ed-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-ed-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;export{de as EmailDraft};
