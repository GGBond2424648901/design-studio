"use client";import{a as re}from"./chunk-FYSIQCEG.js";import{b as q,c as V}from"./chunk-GPAYZRJL.js";var n=q(re()),a=q(V());function ge({open:e,defaultOpen:i,onOpenChange:o,trigger:d,title:s,description:r,size:u="md",width:c,initialFocus:w,contained:g,children:y,footer:h,closeOnBackdrop:m=!0,closeButton:_=!0,closeLabel:k="Close",...M}){let[E,p,f]=Q(e,i,o);return(0,a.jsxs)(a.Fragment,{children:[Z(d,E,p,f),(0,a.jsx)(J,{...M,open:E,onDismiss:()=>p(!1),title:s,description:r,size:u,width:c,initialFocus:w,contained:g,closeOnBackdrop:m,opener:f,close:_?{label:k,onClick:()=>p(!1)}:void 0,footer:h,children:y})]})}function pe({open:e,defaultOpen:i,onOpenChange:o,trigger:d,title:s,description:r,size:u="sm",width:c,initialFocus:w,contained:g,children:y,confirmLabel:h="Confirm",cancelLabel:m="Cancel",onConfirm:_,onCancel:k,danger:M,...E}){let[p,f,R]=Q(e,i,o),[b,N]=(0,n.useState)(!1),T=(0,n.useRef)(null),v=()=>{b||(k?.(),f(!1))},O=async()=>{if(b)return;let L=_?.();if(!L||typeof L.then!="function")return f(!1);N(!0);try{await L,f(!1)}catch{}finally{N(!1)}};return(0,a.jsxs)(a.Fragment,{children:[Z(d,p,f,R),(0,a.jsx)(J,{...E,alert:!0,open:p,onDismiss:v,title:s,description:r,size:u,width:c,initialFocus:w??T,contained:g,closeOnBackdrop:!1,busy:b,opener:R,footer:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("button",{ref:T,type:"button",className:"ui-dlg__btn",disabled:b,onClick:v,children:m}),(0,a.jsxs)("button",{type:"button",className:"ui-dlg__btn","data-tone":M?"danger":"primary","data-busy":b||void 0,"aria-disabled":b||void 0,onClick:O,children:[(0,a.jsx)("span",{className:"ui-dlg__btn-label",children:h}),b&&(0,a.jsx)("span",{className:"ui-dlg__spin","aria-hidden":"true"})]})]}),children:y})]})}var F=200;function J({open:e,onDismiss:i,title:o,description:d,size:s="md",width:r,initialFocus:u,contained:c,closeOnBackdrop:w,opener:g,alert:y,busy:h,close:m,footer:_,children:k,className:M,style:E,...p}){let f=(0,n.useId)(),R=`${f}-title`,b=`${f}-desc`,N=(0,n.useRef)(null),T=(0,n.useRef)(null),v=(0,n.useRef)(i);v.current=i;let O=(0,n.useRef)(h);O.current=h;let L=(0,n.useRef)(e),[P,G]=(0,n.useState)(e),[D,j]=(0,n.useState)(!1),[te,ae]=(0,n.useState)(e);e!==te&&(ae(e),e?(G(!0),j(!1)):P&&j(!0)),(0,n.useEffect)(()=>{if(!D)return;let t=window.setTimeout(()=>{G(!1),j(!1)},X()?0:F);return()=>window.clearTimeout(t)},[D]),(0,n.useLayoutEffect)(()=>{let t=N.current;if(!P||!t)return;let z=g.current??document.activeElement;g.current=null;let x=!c;t.open||(x?t.showModal():t.show()),x&&se(),(x||!L.current)&&(u?.current??t.querySelector("[data-autofocus]")??$(t.querySelector(".ui-dlg__body"))??$(t.querySelector(".ui-dlg__foot"))??$(t)??T.current)?.focus({preventScroll:!0}),L.current=!1;let B=!1,A=0,oe=l=>{let C=l instanceof Element?l.closest('[aria-expanded="true"], :popover-open'):null;return!!C&&C!==t&&t.contains(C)},W=l=>{if(l.preventDefault(),B){B=!1;return}O.current||v.current()},Y=()=>{if(!t.open){if(!O.current)return v.current();x?t.showModal():t.show()}},U=l=>{if(l.key==="Escape"){if(oe(l.target)){B=!0,window.clearTimeout(A),A=window.setTimeout(()=>B=!1);return}l.stopPropagation(),!x&&!l.defaultPrevented&&W(l)}l.key==="Tab"&&!x&&de(l,t)};return t.addEventListener("cancel",W),t.addEventListener("close",Y),t.addEventListener("keydown",U),()=>{window.clearTimeout(A),t.removeEventListener("cancel",W),t.removeEventListener("close",Y),t.removeEventListener("keydown",U);let l=t.contains(document.activeElement);t.open&&t.close(),x&&ue();let C=document.activeElement;z?.isConnected&&(l||!C||C===document.body)&&z.focus({preventScroll:!0})}},[P]);let I=(0,n.useRef)(!1),ne=t=>{let z=I.current&&t.target===t.currentTarget;if(I.current=!1,!(!z||D)){if(w&&!h)return v.current();X()||T.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!P)return null;let ie=r!=null?{"--ui-dlg-w":typeof r=="number"?`${r}px`:r}:void 0;return(0,a.jsxs)("dialog",{...p,ref:N,className:["ui-dlg",M].filter(Boolean).join(" "),style:E,role:y?"alertdialog":p.role,"aria-modal":c?!0:void 0,"aria-labelledby":R,"aria-describedby":H(d)?b:p["aria-describedby"],"aria-busy":h||void 0,"data-contained":c||void 0,"data-leaving":D||void 0,onPointerDown:t=>I.current=t.target===t.currentTarget,onClick:ne,children:[(0,a.jsx)("style",{href:"ui-dialog",precedence:"default",children:ce}),(0,a.jsxs)("div",{ref:T,className:"ui-dlg__panel","data-size":s,"data-alert":y||void 0,tabIndex:-1,style:ie,children:[(0,a.jsxs)("div",{className:"ui-dlg__card",children:[(0,a.jsxs)("div",{className:"ui-dlg__head",children:[(0,a.jsxs)("div",{className:"ui-dlg__heading",children:[(0,a.jsx)("h2",{className:"ui-dlg__title",id:R,children:o}),H(d)&&(0,a.jsx)("p",{className:"ui-dlg__desc",id:b,children:d})]}),m&&(0,a.jsx)("button",{type:"button",className:"ui-dlg__close","aria-label":m.label,title:m.label,onClick:m.onClick,children:(0,a.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,a.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),H(k)&&(0,a.jsx)("div",{className:"ui-dlg__body",children:k})]}),H(_)&&(0,a.jsx)("div",{className:"ui-dlg__foot",children:_})]})]})}function Q(e,i,o){let[d,s]=(0,n.useState)(i??!1),r=(0,n.useRef)(null),u=e!==void 0,c=u?e:d;return[c,g=>{g!==c&&(u||s(g),o?.(g))},r]}function Z(e,i,o,d){return(0,n.isValidElement)(e)?(0,n.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":i,onClick:s=>{e.props.onClick?.(s),!s.defaultPrevented&&(d.current=s.currentTarget,o(!0))}}):null}var H=e=>e!=null&&typeof e!="boolean"&&e!=="",X=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,le="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",ee=e=>e?[...e.querySelectorAll(le)].filter(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0):[],$=e=>ee(e)[0]??null;function de(e,i){let o=ee(i);if(!o.length)return e.preventDefault();let d=o[0],s=o[o.length-1],r=document.activeElement,u=!r||!o.includes(r);e.shiftKey&&(r===d||u)?(e.preventDefault(),s.focus()):!e.shiftKey&&(r===s||u)&&(e.preventDefault(),d.focus())}var K=0,S=null;function se(){if(K++>0)return;let e=document.documentElement,i=window.innerWidth-e.clientWidth;S={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",i>0&&(e.style.scrollbarGutter="stable")}function ue(){if(--K>0||!S)return;K=0;let e=document.documentElement;e.style.overflow=S.overflow,e.style.scrollbarGutter=S.gutter,S=null}var ce=`
/* Colors and motion as variables \u2013 override them on .ui-dlg (see Theming in the docs) */
.ui-dlg {
  --ui-dlg-scrim: rgba(0, 0, 0, 0.18);
  --ui-dlg-tray: var(--aui-subtle, #f0f0f0);
  --ui-dlg-surface: var(--aui-surface, #ffffff);
  --ui-dlg-strong: var(--aui-ink, #171717);
  --ui-dlg-ink: var(--aui-ink, #171717);
  --ui-dlg-text: var(--aui-muted, #6b6b6b);
  --ui-dlg-icon: var(--aui-muted, #737373);
  --ui-dlg-line: var(--aui-border, #ececec);
  --ui-dlg-wash: #f0f0f0;
  --ui-dlg-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.04), 0 24px 56px -12px rgba(0, 0, 0, 0.28), 0 6px 16px -6px rgba(0, 0, 0, 0.08));
  --ui-dlg-btn: var(--aui-surface, #ffffff);
  --ui-dlg-btn-hover: #fafafa;
  --ui-dlg-btn-line: var(--aui-border, #e5e5e5);
  --ui-dlg-on-dark: #fafafa;
  --ui-dlg-dark-top: #323137;
  --ui-dlg-dark-bottom: #201e25;
  --ui-dlg-dark-hover-top: #3c3b42;
  --ui-dlg-dark-hover-bottom: #29272f;
  --ui-dlg-edge-top: #4b4951;
  --ui-dlg-edge-bottom: #18171b;
  --ui-dlg-ring: #0d0d0d;
  --ui-dlg-danger: var(--aui-danger, #c4320a);
  --ui-dlg-danger-bg: #ffe9e6;
  --ui-dlg-danger-bg-hover: #ffdcd6;
  --ui-dlg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlg-scrim);
  color: var(--ui-dlg-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlg / size;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.006em;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlg-scrim 180ms ease both;
}
.ui-dlg:not([open]) { display: none; }
.ui-dlg::backdrop { background: transparent; }
.ui-dlg[data-contained] { position: absolute; z-index: 70; }
.ui-dlg *, .ui-dlg *::before, .ui-dlg *::after { box-sizing: border-box; }

/* The gray tray: the white card on top, the actions on the tray below it */
.ui-dlg__panel {
  --ui-dlg-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlg-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  padding: 4px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  background: var(--ui-dlg-tray);
  box-shadow: var(--ui-dlg-shadow);
  animation: ui-dlg-in 260ms var(--ui-dlg-ease) both;
}
.ui-dlg__panel[data-size="sm"] { --ui-dlg-w: 400px; }
.ui-dlg__panel[data-size="lg"] { --ui-dlg-w: 720px; }
.ui-dlg__panel:focus { outline: none; }

/* The white card: header and content; the content scrolls, the header stays */
.ui-dlg__card {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-dlg-surface);
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-dlg-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  /* Normally only the content scrolls; when even the title doesn't fit (a short frame, a phone on its side) the card
     scrolls as a whole \u2013 the actions sit on the tray below it and stay in view */
  overflow: hidden auto;
}

/* Title and quiet line; the \xD7 sits on the title's first line */
.ui-dlg__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 18px 0;
  padding-inline: 20px 13px;
}
.ui-dlg__head:not(:has(.ui-dlg__close)) { padding-inline-end: 20px; }
.ui-dlg__head:last-child { padding-bottom: 20px; }
.ui-dlg__panel[data-alert] .ui-dlg__head { padding-top: 20px; }
.ui-dlg__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlg__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.01em; color: var(--ui-dlg-strong); overflow-wrap: anywhere; }
.ui-dlg__desc { margin: 0; color: var(--ui-dlg-text); overflow-wrap: anywhere; }

.ui-dlg__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  margin: -5px 0 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--aui-radius, 12px) - 2px);
  background: transparent;
  color: var(--ui-dlg-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, color 160ms ease, transform 160ms var(--ui-dlg-ease);
}
.ui-dlg__close svg { display: block; width: 16px; height: 16px; }
.ui-dlg__close:hover { background: var(--ui-dlg-wash); color: var(--ui-dlg-ink); }
.ui-dlg__close:active { transform: scale(0.94); }

/*
 * The content scrolls under the fixed header. A hairline shows at the top once it is scrolled and at the bottom
 * while there is more \u2013 drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlg__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlg-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlg-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlg-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlg-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlg-surface);
}

/* The actions on the tray, aligned to the end \u2013 as far from the card as from the tray's edge */
.ui-dlg__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 8px 4px 4px;
}

/* AlertDialog's own two buttons \u2013 the classic Button's secondary, dark gradient and red fill, at its small size */
.ui-dlg__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 12px;
  border: 1px solid var(--ui-dlg-btn-line);
  border-radius: calc(var(--aui-radius, 12px) - 2px);
  background: var(--ui-dlg-btn);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  color: var(--ui-dlg-ink);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, box-shadow 160ms ease, color 160ms ease, transform 160ms var(--ui-dlg-ease), opacity 160ms ease;
}
.ui-dlg__btn:hover:not(:disabled) { background: var(--ui-dlg-btn-hover); }
.ui-dlg__btn[data-tone="primary"] {
  border-color: transparent;
  background:
    linear-gradient(var(--ui-dlg-dark-top), var(--ui-dlg-dark-bottom)) padding-box,
    linear-gradient(var(--ui-dlg-edge-top), var(--ui-dlg-edge-bottom)) border-box;
  box-shadow: 0 0 0 1px var(--ui-dlg-ring), 0 2px 4px rgba(0, 0, 0, 0.1);
  color: var(--ui-dlg-on-dark);
}
.ui-dlg__btn[data-tone="primary"]:hover {
  background:
    linear-gradient(var(--ui-dlg-dark-hover-top), var(--ui-dlg-dark-hover-bottom)) padding-box,
    linear-gradient(var(--ui-dlg-edge-top), var(--ui-dlg-edge-bottom)) border-box;
}
.ui-dlg__btn[data-tone="danger"] { border-color: transparent; background: var(--ui-dlg-danger-bg); box-shadow: none; color: var(--ui-dlg-danger); }
.ui-dlg__btn[data-tone="danger"]:hover { background: var(--ui-dlg-danger-bg-hover); }
.ui-dlg__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlg__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlg__btn-label { overflow: hidden; text-overflow: ellipsis; line-height: 20px; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlg__btn[data-busy] { cursor: progress; }
.ui-dlg__btn[data-busy] .ui-dlg__btn-label { visibility: hidden; }
.ui-dlg__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlg-turn 700ms linear infinite;
}

.ui-dlg :is(.ui-dlg__close, .ui-dlg__btn):focus-visible {
  outline: 2px solid var(--ui-dlg-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlg[data-leaving] { pointer-events: none; animation: ui-dlg-scrim-out ${F}ms ease both; }
.ui-dlg[data-leaving] .ui-dlg__panel { animation: ui-dlg-out 150ms ease-in both; }

@keyframes ui-dlg-scrim { from { background-color: transparent; } }
@keyframes ui-dlg-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlg-in { from { opacity: 0; transform: translateY(8px) scale(0.97); } }
@keyframes ui-dlg-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlg-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlg-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlg-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom \u2013 full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlg (max-width: 520px) {
  .ui-dlg__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    padding-bottom: max(4px, env(safe-area-inset-bottom));
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlg-sheet-in 320ms var(--ui-dlg-ease) both;
  }
  .ui-dlg__panel[data-alert] .ui-dlg__btn { flex: 1 1 0; }
  .ui-dlg[data-leaving] .ui-dlg__panel { animation: ui-dlg-sheet-out ${F}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets \u2013 the look stays */
@media (pointer: coarse) {
  .ui-dlg__btn { height: 40px; padding: 0 16px; }
  .ui-dlg__close { width: 36px; height: 36px; margin: -7px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlg, .ui-dlg__panel, .ui-dlg[data-leaving], .ui-dlg[data-leaving] .ui-dlg__panel { animation-duration: 1ms; }
  .ui-dlg__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlg {
  --ui-dlg-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlg-tray: var(--aui-subtle, #111113);
  --ui-dlg-surface: var(--aui-surface, #19191b);
  --ui-dlg-strong: var(--aui-ink, #ededed);
  --ui-dlg-ink: var(--aui-ink, #ededed);
  --ui-dlg-text: var(--aui-muted, #a1a1a1);
  --ui-dlg-icon: var(--aui-muted, #8b8b92);
  --ui-dlg-line: var(--aui-border, #2a2a2e);
  --ui-dlg-wash: rgba(255, 255, 255, 0.06);
  --ui-dlg-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 24px 56px -12px rgba(0, 0, 0, 0.7));
  --ui-dlg-btn: #232326;
  --ui-dlg-btn-hover: #2a2a2d;
  --ui-dlg-btn-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  /* The dark gradient turns light, like the Button's primary */
  --ui-dlg-on-dark: #121213;
  --ui-dlg-dark-top: #f4f4f5;
  --ui-dlg-dark-bottom: #e4e4e7;
  --ui-dlg-dark-hover-top: #ffffff;
  --ui-dlg-dark-hover-bottom: #ececef;
  --ui-dlg-edge-top: #ffffff;
  --ui-dlg-edge-bottom: #d4d4d8;
  --ui-dlg-ring: rgba(0, 0, 0, 0.6);
  --ui-dlg-danger: var(--aui-danger, #ff8a7a);
  --ui-dlg-danger-bg: rgba(255, 107, 95, 0.16);
  --ui-dlg-danger-bg-hover: rgba(255, 107, 95, 0.22);
  --ui-dlg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;export{pe as AlertDialog,ge as Dialog};
