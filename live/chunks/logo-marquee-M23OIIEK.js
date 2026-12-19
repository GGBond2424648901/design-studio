"use client";import{a as H}from"./chunk-7M5HGUKR.js";import{a as te}from"./chunk-MMHQBFXG.js";import{d as T}from"./chunk-EMBIDUMY.js";var u=T(te()),i=T(H());function re(l){let c=l.trim();return c?((typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(c)[Symbol.iterator]().next().value?.segment:Array.from(c)[0])??"?").toLocaleUpperCase():"?"}function ne({logo:l,named:c}){let[f,k]=(0,u.useState)(!1),v=l.svg??(l.src&&!f?(0,i.jsx)("img",{src:l.src,alt:"",draggable:!1,onError:()=>k(!0)}):null);return!v&&c?null:(0,i.jsx)("span",{className:"ui-lm__mark","aria-hidden":"true",children:v??(0,i.jsx)("span",{className:"ui-lm__tile",children:re(l.name)})})}var ae=(l,c)=>c>0?(l%c+c)%c:0,ie=(l,c,f)=>Math.min(f,Math.max(c,l));function oe({logos:l,speed:c=40,direction:f="left",rows:k=1,gap:v=56,pauseOnHover:E=!0,grayscale:F=!0,labels:b="none",label:z="Logos of companies using the product",className:X}){let R=(0,u.useRef)(null),P=(0,u.useRef)([]),y=(0,u.useRef)([]),w=(0,u.useRef)([]),h=(0,u.useRef)([]),x=(0,u.useRef)(!1),M=(0,u.useRef)(!1),[B,O]=(0,u.useState)([]),[g,U]=(0,u.useState)(!1),_=k===2&&l.length>1?[{logos:l.filter((t,e)=>e%2===0),dir:f==="left"?1:-1},{logos:l.filter((t,e)=>e%2===1),dir:f==="left"?-1:1}]:[{logos:l,dir:f==="left"?1:-1}],N=(0,u.useRef)({speed:c,pauseOnHover:E,split:_});N.current={speed:c,pauseOnHover:E,split:_},(0,u.useEffect)(()=>{let t=window.matchMedia("(prefers-reduced-motion: reduce)"),e=()=>U(t.matches);return e(),t.addEventListener("change",e),()=>t.removeEventListener("change",e)},[]),(0,u.useEffect)(()=>{if(g)return;let t=()=>{let r=_.map((n,a)=>{let s=y.current[a],m=w.current[a];if(!s||!m)return 2;let d=s.getBoundingClientRect().width,p=h.current[a]??={x:a*d*.5,v:0,w:d,drag:null,seek:0};return p.w>0&&d>0&&p.w!==d&&(p.x=p.x/p.w*d),p.w=d,d>0?Math.ceil(m.clientWidth/d)+1:2});O(n=>n.length===r.length&&n.every((a,s)=>a===r[s])?n:r)};t();let e=new ResizeObserver(t);for(let r of[...y.current,...w.current])r&&e.observe(r);return()=>e.disconnect()},[g,_.length,l,v,b]),(0,u.useEffect)(()=>{let t=R.current;if(g||!t)return;let e=0,r=0,n=!1,a=m=>{let d=r?Math.min(.05,(m-r)/1e3):0;r=m;let{speed:p,pauseOnHover:Q,split:Y}=N.current,D=Q&&(x.current||M.current);Y.forEach((Z,I)=>{let o=h.current[I],q=P.current[I];if(!(!o||!q||o.w<=0)){if(!o.drag){let C=D?0:p*Z.dir,ee=Math.abs(o.v-C)>Math.max(120,p*2)?.55:D?.32:.7;if(o.v+=(C-o.v)*(1-Math.exp(-d/ee)),o.x+=o.v*d,o.seek){let L=o.seek*(1-Math.exp(-d/.12));o.x+=L,o.seek=Math.abs(o.seek-L)<.5?0:o.seek-L}}o.x=ae(o.x,o.w),q.style.transform=`translate3d(${-o.x}px, 0, 0)`}}),e=n?requestAnimationFrame(a):0},s=new IntersectionObserver(([m])=>{n=m.isIntersecting,n&&!e&&(r=0,e=requestAnimationFrame(a))});return s.observe(t),()=>{s.disconnect(),cancelAnimationFrame(e)}},[g]);let K=t=>e=>{let r=h.current[t];!r||e.pointerType==="mouse"&&e.button!==0||(r.drag={id:e.pointerId,lastX:e.clientX,lastT:e.timeStamp,moved:0,captured:!1},r.v=0)},$=t=>e=>{let r=h.current[t],n=r?.drag;if(!r||!n||n.id!==e.pointerId)return;let a=e.clientX-n.lastX,s=Math.max(1,e.timeStamp-n.lastT)/1e3;n.moved+=Math.abs(a),!n.captured&&n.moved>4&&(n.captured=!0,e.currentTarget.setPointerCapture(e.pointerId),e.currentTarget.setAttribute("data-dragging","")),r.x-=a,r.v=r.v*.6+-a/s*.4,n.lastX=e.clientX,n.lastT=e.timeStamp},S=t=>e=>{let r=h.current[t],n=r?.drag;if(!(!r||!n||n.id!==e.pointerId)&&(e.timeStamp-n.lastT>80&&(r.v=0),r.v=ie(r.v,-2400,2400),r.drag=null,e.currentTarget.removeAttribute("data-dragging"),n.captured)){let a=e.currentTarget,s=m=>{m.preventDefault(),m.stopPropagation()};a.addEventListener("click",s,{capture:!0,once:!0}),setTimeout(()=>a.removeEventListener("click",s,{capture:!0}),0)}},W=t=>e=>{let r=h.current[t],n=w.current[t];if(g||!r||!n)return;let a=n.getBoundingClientRect(),s=e.currentTarget.getBoundingClientRect(),m=Math.min(96,a.width*.15);s.left<a.left+m?r.seek=s.left-(a.left+m):s.right>a.right-m&&(r.seek=s.right-(a.right-m))},A=(t,e,r,n)=>{let a=(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(ne,{logo:t,named:b!=="none"}),b!=="none"?(0,i.jsx)("span",{className:"ui-lm__name",title:t.name,children:t.name}):(0,i.jsx)("span",{className:"ui-lm__sr",children:t.name})]});return(0,i.jsx)("li",{className:"ui-lm__item",style:{"--ui-lm-brand":t.color,"--ui-lm-scale":t.scale},children:t.href?(0,i.jsx)("a",{className:"ui-lm__link",href:t.href,draggable:!1,tabIndex:r?void 0:-1,onFocus:r?W(e):void 0,children:a}):(0,i.jsx)("span",{className:"ui-lm__link",children:a})},`${n}-${t.name}`)},j=l.some(t=>t.href),G=t=>{if(t.key!=="ArrowLeft"&&t.key!=="ArrowRight")return;let e=t.key==="ArrowLeft";if(t.target instanceof HTMLAnchorElement){let r=Array.from(t.target.closest("ul")?.querySelectorAll("a[href]")??[]),n=r[r.indexOf(t.target)+(e?-1:1)];n&&(t.preventDefault(),n.focus());return}if(!(g||t.target!==t.currentTarget)){t.preventDefault();for(let r of h.current)r&&(r.seek+=e?-160:160)}};if(l.length===0)return null;let V={"--ui-lm-gap":`${v}px`},J=["ui-lm",X].filter(Boolean).join(" ");return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("style",{href:"ui-logo-marquee",precedence:"default",children:le}),(0,i.jsx)("div",{ref:R,className:J,style:V,role:"region","aria-label":z,tabIndex:!j&&!g?0:void 0,onKeyDown:G,"data-labels":b,"data-grayscale":F||void 0,"data-static":g||void 0,onPointerEnter:t=>{t.pointerType!=="touch"&&(x.current=!0)},onPointerLeave:()=>x.current=!1,onFocus:t=>M.current=t.target.matches(":focus-visible"),onBlur:t=>{t.currentTarget.contains(t.relatedTarget)||(M.current=!1)},children:g?(0,i.jsx)("ul",{className:"ui-lm__wrap",children:l.map((t,e)=>A(t,0,!0,e))}):_.map((t,e)=>(0,i.jsx)("div",{ref:r=>{w.current[e]=r},className:"ui-lm__row",onPointerDown:K(e),onPointerMove:$(e),onPointerUp:S(e),onPointerCancel:S(e),children:(0,i.jsx)("div",{ref:r=>{P.current[e]=r},className:"ui-lm__track",children:Array.from({length:Math.max(2,B[e]??2)},(r,n)=>(0,i.jsx)("ul",{ref:n===0?a=>{y.current[e]=a}:void 0,className:"ui-lm__set","aria-hidden":n>0||void 0,inert:n>0||void 0,children:t.logos.map((a,s)=>A(a,e,n===0,s))},n))})},e))})]})}var le=`
.ui-lm {
  --ui-lm-h: 28px;
  --ui-lm-g: var(--ui-lm-gap, 56px);
  --ui-lm-row-gap: 20px;
  --ui-lm-fade: min(14%, 120px);
  --ui-lm-muted: #9a9a9a;
  --ui-lm-ink: #171717;
  --ui-lm-label: var(--aui-muted, #8f8f8f);
  --ui-lm-dim: 0.75;
  --ui-lm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-lm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  gap: var(--ui-lm-row-gap);
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}
/* Narrow containers (phones): smaller logos, tighter gaps */
@container (max-width: 520px) {
  .ui-lm__row, .ui-lm__wrap { --ui-lm-h: 22px; --ui-lm-g: calc(var(--ui-lm-gap, 56px) * 0.62); }
}

.ui-lm__row {
  overflow: hidden;
  /* Vertical page scroll stays native; horizontal swipes scrub the strip */
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  /* Room for focus rings so they aren't clipped */
  padding-block: 6px;
}
.ui-lm__row[data-dragging] { cursor: grabbing; }
.ui-lm__track {
  display: flex;
  width: max-content;
  will-change: transform;
}
.ui-lm__set,
.ui-lm__wrap {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ui-lm__set { flex: none; }
/* Every logo carries its gap on the right, so one set's width is exactly the wrap distance */
.ui-lm__item { flex: none; margin-inline-end: var(--ui-lm-g); }

.ui-lm__link {
  display: flex;
  align-items: center;
  gap: calc(var(--ui-lm-h) * 0.32);
  border-radius: 8px;
  color: var(--ui-lm-muted);
  text-decoration: none;
  transition: color 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease), filter 260ms var(--ui-lm-ease);
  -webkit-user-drag: none;
}
.ui-lm[data-labels="below"] .ui-lm__link { flex-direction: column; gap: 8px; }
.ui-lm:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: -2px; }
.ui-lm__link:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: 2px; }

/* Consistent optical height: every mark fills the same box, nudged by its own scale */
.ui-lm__mark {
  display: grid;
  place-items: center;
  height: var(--ui-lm-h);
  transition: color 260ms var(--ui-lm-ease);
}
.ui-lm__mark > svg,
.ui-lm__mark > img {
  display: block;
  height: calc(var(--ui-lm-h) * var(--ui-lm-scale, 1));
  width: auto;
  max-width: calc(var(--ui-lm-h) * 5);
  pointer-events: none;
}
.ui-lm__name {
  /* A long company name ends in an ellipsis; the full name is in the title */
  max-width: calc(var(--ui-lm-h) * 9);
  overflow: hidden;
  font-size: calc(var(--ui-lm-h) * 0.68);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-lm__tile {
  display: grid;
  place-items: center;
  width: var(--ui-lm-h);
  height: var(--ui-lm-h);
  border-radius: calc(var(--ui-lm-h) * 0.26);
  background: color-mix(in srgb, currentColor 14%, transparent);
  font-size: calc(var(--ui-lm-h) * 0.5);
  font-weight: 600;
  line-height: 1;
}
.ui-lm[data-labels="below"] .ui-lm__name {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--ui-lm-label);
}
.ui-lm__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Grayscale: muted marks, images without colour \u2013 the hovered logo lifts to its brand colour */
.ui-lm[data-grayscale] .ui-lm__mark > img { filter: grayscale(1); opacity: 0.6; transition: filter 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease); }
.ui-lm:not([data-grayscale]) .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
.ui-lm:not([data-grayscale]) .ui-lm__link { color: var(--ui-lm-ink); }
@media (hover: hover) {
  .ui-lm__link:hover,
  .ui-lm__link:focus-visible { color: var(--ui-lm-ink); }
  .ui-lm[data-grayscale] .ui-lm__link:hover .ui-lm__mark,
  .ui-lm[data-grayscale] .ui-lm__link:focus-visible .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
  .ui-lm[data-grayscale] .ui-lm__link:hover img { filter: none; opacity: 1; }
  /* Full colour: the others step back a little while one is hovered */
  .ui-lm:not([data-grayscale]) .ui-lm__set:has(.ui-lm__link:hover) .ui-lm__link:not(:hover) { opacity: var(--ui-lm-dim); }
  /* No colour flicker under the pointer while scrubbing */
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__link { color: var(--ui-lm-muted); }
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__mark { color: inherit; }
}

/* Reduced motion: a static, centred, wrapping row */
.ui-lm__wrap {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: calc(var(--ui-lm-g) * 0.5);
  padding-inline: 8px;
}
.ui-lm__wrap .ui-lm__item { margin-inline: calc(var(--ui-lm-g) * 0.5); }

@media (hover: none) and (pointer: coarse) {
  /* Bigger touch targets for linked logos */
  a.ui-lm__link { min-height: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-lm__link, .ui-lm__mark, .ui-lm__mark > img { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lm {
  --ui-lm-muted: #7a7a82;
  --ui-lm-ink: #ededed;
  --ui-lm-label: var(--aui-muted, #8b8b92);
  --ui-lm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;export{oe as LogoMarquee};
