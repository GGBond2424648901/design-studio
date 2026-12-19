"use client";import{a as W}from"./chunk-7M5HGUKR.js";import{a as ee}from"./chunk-MMHQBFXG.js";import{d as q}from"./chunk-EMBIDUMY.js";var d=q(ee()),i=q(W()),te=[1,-.84,1.12],ae=[0,.42,.18],ne=(o,l)=>l>0?(o%l+l)%l:0,R=(o,l,f)=>Math.min(f,Math.max(l,o)),ie=o=>(typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(o)[Symbol.iterator]().next().value?.segment:Array.from(o)[0])??"",re=/^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\.?,?$/i,oe=o=>{let l=o.split(/\s+/).filter(Boolean),f=l.filter(g=>/^\p{L}/u.test(g)),x=f.length?f:l,_=x.length>1?x.filter((g,k)=>k===0||!re.test(g)):x;return(_.length>1?[_[0],_[_.length-1]]:_).map(g=>ie(g).toUpperCase()).join("")||"?"},S=o=>{let l=o.currentTarget,f=l.scrollWidth>l.clientWidth+1||l.scrollHeight>l.clientHeight+1;l.title=f?l.textContent??"":""};function se({src:o,name:l}){let[f,x]=(0,d.useState)(null);return o&&f!==o?(0,i.jsx)("img",{className:"ui-tw__avatar",src:o,alt:"",width:36,height:36,loading:"lazy",decoding:"async",draggable:!1,onError:()=>x(o)}):(0,i.jsx)("span",{className:"ui-tw__avatar ui-tw__avatar--initials","aria-hidden":"true",children:oe(l)})}var le=(o,l)=>Math.min(l,o>=740?3:o>=480?2:1);function de({items:o,columns:l=3,speed:f=28,pauseOnHover:x=!0,label:_="What customers say",className:C}){let g=(0,d.useRef)(null),k=(0,d.useRef)([]),z=(0,d.useRef)([]),E=(0,d.useRef)([]),v=(0,d.useRef)([]),L=(0,d.useRef)([]),N=(0,d.useRef)([]),M=(0,d.useRef)([]),[O,U]=(0,d.useState)(l),b=Math.max(1,Math.min(O,o.length)),[$,j]=(0,d.useState)([]),[y,K]=(0,d.useState)(!1),P=Array.from({length:b},(a,t)=>o.filter((e,n)=>n%b===t)),A=(0,d.useRef)({speed:f,pauseOnHover:x,count:b});A.current={speed:f,pauseOnHover:x,count:b},(0,d.useEffect)(()=>{let a=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>K(a.matches);return t(),a.addEventListener("change",t),()=>a.removeEventListener("change",t)},[]),(0,d.useLayoutEffect)(()=>{let a=g.current;if(!a)return;let t=()=>U(le(a.clientWidth,l));t();let e=new ResizeObserver(t);return e.observe(a),()=>e.disconnect()},[l]),(0,d.useEffect)(()=>{if(y)return;let a=()=>{let e=P.map((n,r)=>{let s=E.current[r],u=k.current[r];if(!s||!u)return 2;let m=u.getBoundingClientRect().height/(u.offsetHeight||1)||1,p=s.getBoundingClientRect().height/m,w=v.current[r]??={y:p*(ae[r]??0),v:0,h:p,drag:null,seek:0};return w.h>0&&p>0&&w.h!==p&&(w.y=w.y/w.h*p),w.h=p,p>0?Math.min(12,Math.ceil(u.clientHeight/p)+1):2});v.current.length=P.length,j(n=>n.length===e.length&&n.every((r,s)=>r===e[s])?n:e)};a();let t=new ResizeObserver(a);for(let e of[...E.current.slice(0,b),...k.current.slice(0,b)])e&&t.observe(e);return()=>t.disconnect()},[y,b,o]),(0,d.useEffect)(()=>{let a=g.current;if(y||!a)return;let t=0,e=0,n=!1,r=u=>{let m=e?Math.min(.05,(u-e)/1e3):0;e=u;let{speed:p,pauseOnHover:w,count:T}=A.current;for(let h=0;h<T;h++){let c=v.current[h],B=z.current[h];if(!c||!B||c.h<=0)continue;let Q=T===1?1:te[h%3],D=N.current[h]||M.current[h]||w&&L.current[h];if(!c.drag){let Y=D?0:p*Q,Z=Math.abs(c.v-Y)>Math.max(120,p*2)?.55:D?.32:.7;if(c.v+=(Y-c.v)*(1-Math.exp(-m/Z)),c.y+=c.v*m,c.seek){let H=c.seek*(1-Math.exp(-m/.12));c.y+=H,c.seek=Math.abs(c.seek-H)<.5?0:c.seek-H}}c.y=M.current[h]?R(c.y,-c.h,c.h*2):ne(c.y,c.h),B.style.transform=`translate3d(0, ${-(c.h+c.y)}px, 0)`}t=n?requestAnimationFrame(r):0},s=new IntersectionObserver(([u])=>{n=u.isIntersecting,n&&!t&&(e=0,t=requestAnimationFrame(r))});return s.observe(a),()=>{s.disconnect(),cancelAnimationFrame(t)}},[y]);let V=a=>t=>{let e=v.current[a];if(e){if(t.pointerType==="touch"){N.current[a]=!0;return}t.button===0&&(e.drag={id:t.pointerId,lastY:t.clientY,lastT:t.timeStamp,moved:0,captured:!1},e.v=0)}},X=a=>t=>{let e=v.current[a],n=e?.drag;if(!e||!n||n.id!==t.pointerId)return;let r=t.currentTarget,s=r.getBoundingClientRect().height/(r.offsetHeight||1)||1,u=(t.clientY-n.lastY)/s,m=Math.max(1,t.timeStamp-n.lastT)/1e3;n.moved+=Math.abs(u),!n.captured&&n.moved>4&&(n.captured=!0,r.setPointerCapture(t.pointerId),r.setAttribute("data-dragging","")),e.y-=u,e.v=e.v*.6+-u/m*.4,n.lastY=t.clientY,n.lastT=t.timeStamp},I=a=>t=>{N.current[a]=!1;let e=v.current[a],n=e?.drag;if(!(!e||!n||n.id!==t.pointerId)&&(t.timeStamp-n.lastT>80&&(e.v=0),e.v=R(e.v,-2400,2400),e.drag=null,t.currentTarget.removeAttribute("data-dragging"),n.captured)){let r=t.currentTarget,s=u=>{u.preventDefault(),u.stopPropagation()};r.addEventListener("click",s,{capture:!0,once:!0}),setTimeout(()=>r.removeEventListener("click",s,{capture:!0}),0)}},G=a=>t=>{let e=v.current[a],n=k.current[a];if(y||!e||!n||e.h<=0||!t.currentTarget.matches(":focus-visible"))return;let s=t.currentTarget.parentElement.offsetTop,u=t.currentTarget.offsetHeight,m=n.clientHeight,p=Math.min(56,m*.12);e.y=[e.y-e.h,e.y,e.y+e.h].reduce((T,h)=>Math.abs(s-h-m/2)<Math.abs(s-T-m/2)?h:T);let w=s-e.y;u>m-p*2||w<p?e.seek=w-p:w+u>m-p?e.seek=w+u-(m-p):e.seek=0},F=(a,t,e,n)=>{let r=[a.role?.trim(),a.company?.trim()].filter(Boolean).join("\xA0\xB7 "),s=a.rating?R(Math.round(a.rating),1,5):0;return(0,i.jsx)("li",{className:"ui-tw__item",children:(0,i.jsxs)("figure",{className:"ui-tw__card",tabIndex:e?0:void 0,onFocus:e?G(t):void 0,children:[s&&Number.isFinite(s)?(0,i.jsx)("div",{className:"ui-tw__stars",role:"img","aria-label":`Rated ${s} out of 5`,children:Array.from({length:5},(u,m)=>(0,i.jsx)("svg",{viewBox:"0 0 16 16","aria-hidden":"true","data-on":m<s||void 0,children:(0,i.jsx)("path",{d:"M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z"})},m))}):null,a.quote.trim()&&(0,i.jsx)("blockquote",{className:"ui-tw__quote",children:(0,i.jsx)("p",{dir:"auto",onPointerEnter:S,children:a.quote.trim()})}),(0,i.jsxs)("figcaption",{className:"ui-tw__who",children:[(0,i.jsx)(se,{src:a.avatar,name:a.name}),(0,i.jsxs)("span",{className:"ui-tw__id",children:[(0,i.jsxs)("span",{className:"ui-tw__name",children:[(0,i.jsx)("span",{className:"ui-tw__name-text",dir:"auto",onPointerEnter:S,children:a.name.trim()}),a.verified?(0,i.jsxs)("svg",{className:"ui-tw__verified",viewBox:"0 0 16 16",role:"img","aria-label":"Verified customer",children:[(0,i.jsx)("circle",{cx:"8",cy:"8",r:"7"}),(0,i.jsx)("path",{d:"M5.2 8.1l1.9 1.9 3.7-3.8",fill:"none",stroke:"var(--ui-tw-card)",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):null]}),r?(0,i.jsx)("span",{className:"ui-tw__meta",dir:"auto",onPointerEnter:S,children:r}):null]})]})]})},n)},J=["ui-tw",C].filter(Boolean).join(" ");return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("style",{href:"ui-testimonial-wall",precedence:"default",children:ue}),(0,i.jsxs)("div",{ref:g,className:J,role:"region","aria-label":_,"data-cols":b,"data-static":y||void 0,style:{"--ui-tw-cols":b},"data-empty":o.length===0||void 0,children:[o.length===0&&(0,i.jsx)("p",{className:"ui-tw__empty",children:"No quotes yet"}),o.length>0&&P.map((a,t)=>y?(0,i.jsx)("div",{className:"ui-tw__col",children:(0,i.jsx)("ul",{className:"ui-tw__set",children:a.map((e,n)=>F(e,t,!0,String(n)))})},t):(0,i.jsx)("div",{ref:e=>{k.current[t]=e},className:"ui-tw__col",onPointerEnter:e=>{e.pointerType!=="touch"&&(L.current[t]=!0)},onPointerLeave:()=>L.current[t]=!1,onPointerDown:V(t),onPointerMove:X(t),onPointerUp:I(t),onPointerCancel:I(t),onFocus:e=>M.current[t]=e.target.matches(":focus-visible"),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||(M.current[t]=!1)},children:(0,i.jsx)("div",{ref:e=>{z.current[t]=e},className:"ui-tw__track",style:{transform:`translate3d(0, ${-((v.current[t]?.h??0)+(v.current[t]?.y??0))}px, 0)`},children:Array.from({length:1+Math.max(2,$[t]??2)},(e,n)=>{let r=n===1;return(0,i.jsx)("ul",{ref:r?s=>{E.current[t]=s}:void 0,className:"ui-tw__set","aria-hidden":!r||void 0,inert:!r||void 0,children:a.map((s,u)=>F(s,t,r,`${n}-${u}`))},r?"real":n)})})},t))]})]})}var ue=`
.ui-tw {
  --ui-tw-card: var(--aui-surface, #ffffff);
  --ui-tw-line: var(--aui-border, #ececec);
  --ui-tw-ink: var(--aui-ink, #171717);
  --ui-tw-text: var(--aui-ink, #404040);
  --ui-tw-muted: var(--aui-muted, #8f8f8f);
  --ui-tw-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tw-star: #a3a3a8;
  --ui-tw-star-off: #e2e2e5;
  --ui-tw-initials: #f0f0f1;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-tw-lift: 0 0 0 1px var(--ui-tw-line), 0 2px 4px rgba(0, 0, 0, 0.03), 0 12px 28px -10px rgba(0, 0, 0, 0.14);
  --ui-tw-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tw-gap: 16px;
  --ui-tw-fade: 96px;
  --ui-tw-dim: 0.62;
  --ui-tw-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(var(--ui-tw-cols, 3), minmax(0, 1fr));
  /* One row exactly as tall as the wall, so a column's height never follows its (repeated) content */
  grid-template-rows: minmax(0, 1fr);
  gap: var(--ui-tw-gap);
  width: 100%;
  min-width: 0;
  height: var(--ui-tw-height, 600px);
  /* Room at the sides for the lifted card's shadow; the wall clips everything else */
  padding-inline: 12px;
  box-sizing: border-box;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}

.ui-tw[data-empty] { display: grid; place-items: center; height: auto; min-height: 160px; -webkit-mask-image: none; mask-image: none; }
.ui-tw__empty { margin: 0; font-size: 14px; color: var(--ui-tw-muted); }

.ui-tw__col {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.ui-tw__col[data-dragging] { cursor: grabbing; }
.ui-tw__track { will-change: transform; }
.ui-tw__set {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Every card carries its gap below, so one set's height is exactly the wrap distance */
.ui-tw__item { margin-bottom: var(--ui-tw-gap); }

.ui-tw__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 18px 20px 18px;
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-tw-card);
  box-shadow: var(--ui-tw-shadow);
  color: var(--ui-tw-text);
  transition: transform 320ms var(--ui-tw-ease), box-shadow 320ms var(--ui-tw-ease), opacity 320ms var(--ui-tw-ease);
}
.ui-tw__card:focus { outline: none; }
.ui-tw__card:focus-visible { outline: 2px solid var(--ui-tw-focus); outline-offset: 2px; }

.ui-tw__stars { display: flex; gap: 2px; margin-bottom: -4px; }
.ui-tw__stars svg { width: 13px; height: 13px; fill: var(--ui-tw-star-off); }
.ui-tw__stars svg[data-on] { fill: var(--ui-tw-star); }

.ui-tw__quote { margin: 0; }
.ui-tw__quote p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  letter-spacing: -0.006em;
  text-wrap: pretty;
  overflow-wrap: break-word;
  /* Line breaks in a quote are kept; very long quotes stop at ten lines so a card never outgrows the wall */
  white-space: pre-line;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 10;
  line-clamp: 10;
  overflow: hidden;
}

.ui-tw__who { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-tw__avatar {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--ui-tw-initials);
  /* A hairline ring keeps light photos from melting into the card */
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05);
  pointer-events: none;
}
.ui-tw__avatar--initials {
  display: grid;
  place-items: center;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--ui-tw-muted);
}
.ui-tw__id { display: grid; gap: 1px; min-width: 0; }
.ui-tw__name {
  display: flex;
  /* Top-aligned, so the check stays on the first line when a long name wraps */
  align-items: flex-start;
  gap: 5px;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-tw-ink);
}
/* The name identifies the person: it wraps to a second line (an email-like name breaks anywhere) and only then is cut */
.ui-tw__name-text {
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
.ui-tw__verified { flex: none; margin-top: 2px; width: 14px; height: 14px; fill: var(--ui-tw-faint); }
/* Role and company wrap once at most, then end in an ellipsis */
.ui-tw__meta {
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-tw-muted);
}

/* Hover: the card under the pointer lifts a little, the rest of the wall steps back */
@media (hover: hover) {
  .ui-tw__col:not([data-dragging]) .ui-tw__card:hover { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }
  .ui-tw:has(.ui-tw__col:not([data-dragging]) .ui-tw__card:hover) .ui-tw__card:not(:hover) { opacity: var(--ui-tw-dim); }
}
/* Keyboard focus gets the same lift */
.ui-tw__card:focus-visible { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }

/* Narrow walls (one column on phones): roomier, more readable quotes */
@container (max-width: 479px) {
  .ui-tw__card { padding: 18px 18px 18px; }
  .ui-tw__quote p { font-size: 15px; line-height: 1.58; }
}
@container (max-width: 739px) {
  .ui-tw__col { --ui-tw-gap: 14px; }
}

/* Reduced motion: a static masonry that shows every quote \u2013 no fixed height, no fade */
.ui-tw[data-static] {
  height: auto;
  grid-template-rows: auto;
  overflow: visible;
  -webkit-mask-image: none;
  mask-image: none;
}
.ui-tw[data-static] .ui-tw__col { height: auto; cursor: auto; user-select: auto; -webkit-user-select: auto; }

@media (prefers-reduced-motion: reduce) {
  .ui-tw__card { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tw {
  --ui-tw-card: var(--aui-surface, #19191b);
  --ui-tw-line: var(--aui-border, #2a2a2e);
  --ui-tw-ink: var(--aui-ink, #ededed);
  --ui-tw-text: var(--aui-ink, #c8c8cc);
  --ui-tw-muted: var(--aui-muted, #8b8b92);
  --ui-tw-faint: var(--aui-placeholder, #6b6b72);
  --ui-tw-star: #7a7a82;
  --ui-tw-star-off: #2f2f34;
  --ui-tw-initials: #232327;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line));
  --ui-tw-lift: 0 0 0 1px #34343a, 0 12px 28px -10px rgba(0, 0, 0, 0.6);
  --ui-tw-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tw__avatar { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06); }
`;export{de as TestimonialWall};
