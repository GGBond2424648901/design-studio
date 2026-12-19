"use client";import{a as T}from"./chunk-FYSIQCEG.js";import{b as k,c as q}from"./chunk-GPAYZRJL.js";var d=k(T()),t=k(q());function M({name:i,src:a,size:e=32,shape:r,status:n,kind:o="person",seed:s,color:u,working:f,className:h,style:l,...v}){let[m,g]=(0,d.useState)(null),[E,x]=(0,d.useState)(null),c=o==="agent",P=C.includes(e)?e:32,R=r==="circle"||r==="square"?r:c?"square":"circle",b=(s??i??"").trim(),S=!!a&&m!==a,L=S&&E===a,_=i?.trim(),y=v["aria-label"]??(_?n&&w[n]?`${_}, ${w[n]}`:_:void 0);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{href:"ui-avatar",precedence:"default",children:N}),(0,t.jsxs)("span",{className:["ui-avt",h].filter(Boolean).join(" "),"data-size":P,"data-shape":R,"data-kind":c?"agent":"person","data-hue":c||!b?void 0:W(b),"data-ready":L?"":void 0,"data-working":c&&f?"":void 0,role:y?"img":void 0,"aria-label":y,"aria-hidden":y?void 0:!0,style:c&&u?{"--ui-avt-mark":u,...l}:l,...v,children:[(0,t.jsxs)("span",{className:"ui-avt__face",children:[c?(0,t.jsx)(O,{cells:G(b||"agent")}):(0,t.jsx)(U,{name:i??""}),S&&(0,t.jsx)("img",{className:"ui-avt__img",src:a,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>x(a),onError:()=>g(a),ref:A=>{A?.complete&&A.naturalWidth>0&&x(a)}})]}),n&&w[n]&&(0,t.jsx)("span",{className:"ui-avt__status","data-status":n,"aria-hidden":"true"})]})]})}function V({max:i=4,size:a=32,total:e,className:r,children:n,...o}){let s=d.Children.toArray(n).filter(d.isValidElement),u=C.includes(a)?a:32,f=Math.max(1,Math.floor(Number.isFinite(i)?i:4)),h=Math.max(s.length,Math.floor(Number.isFinite(e)?e:0)),l=s.slice(0,f),v=h-l.length,m=l[l.length-1]?.props.shape??(l[l.length-1]?.props.kind==="agent"?"square":"circle");return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{href:"ui-avatar",precedence:"default",children:N}),(0,t.jsxs)("div",{role:"group",className:["ui-avt__group",r].filter(Boolean).join(" "),"data-size":u,...o,children:[l.map(g=>g.type===M?(0,d.cloneElement)(g,{size:u}):g),v>0&&(0,t.jsx)("span",{className:"ui-avt__more","data-shape":m,role:"img","aria-label":`${new Intl.NumberFormat().format(v)} more`,children:v>99?"99+":`+${v}`})]})]})}var C=[20,24,32,40],w={online:"online",away:"away",busy:"busy"},W=i=>{let a=7;for(let e of i)a=a*31+e.codePointAt(0)>>>0;return String(a%8)},p,z=i=>{if(p===void 0){let a=Intl.Segmenter;p=a?new a(void 0,{granularity:"grapheme"}):null}return p?Array.from(p.segment(i),a=>a.segment):Array.from(i)},I=/[\p{L}\p{N}]/u,B=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,F=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function $(i){let a=i.trim().split(/\s+/).filter(Boolean);if(!a.length)return"";let e=z(a[0])[0];if(e&&B.test(e)&&!I.test(e))return e;let r=a.filter((o,s,u)=>!(s>0&&s===u.length-1&&F.test(o))).map(o=>z(o).find(s=>I.test(s))).filter(o=>!!o);return r.length?(r.length>1?r[0]+r[r.length-1]:r[0]).toLocaleUpperCase():e??""}function U({name:i}){let a=$(i);return(0,t.jsx)("span",{className:"ui-avt__initials",dir:"auto","aria-hidden":"true",children:a||(0,t.jsxs)("svg",{className:"ui-avt__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,t.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,t.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var j=[0,120,240,120,240,360,240,360,480],G=i=>{let a=0;for(let e of i)a=a*31+e.charCodeAt(0)>>>0;for(let e=0;e<64;e++){let r=a>>e%26&63,n=[0,1,2].flatMap(o=>{let s=r>>o*2&1,u=r>>o*2+1&1;return[s,u,s]});if(n.filter(Boolean).length>=5)return n;a=a*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function O({cells:i}){return(0,t.jsx)("span",{className:"ui-avt__mark","aria-hidden":"true",children:i.map((a,e)=>(0,t.jsx)("i",{"data-on":a?"":void 0,style:{animationDelay:`${j[e]}ms`}},e))})}var N=`
/* Colors as variables \u2013 override them on .ui-avt or .ui-avt__group (see Theming in the docs) */
.ui-avt,
.ui-avt__group {
  --ui-avt-ink: var(--aui-ink, #171717);
  --ui-avt-text: #616161;
  --ui-avt-fill: var(--aui-subtle, #f0f0f0);
  --ui-avt-tile: var(--aui-surface, #ffffff);
  --ui-avt-edge: rgba(0, 0, 0, 0.1);
  --ui-avt-tile-low: #f7f7f8;
  /* The ring that cuts each avatar out of the one before \u2013 set it to the background the group sits on */
  --ui-avt-ring: var(--aui-surface, #ffffff);
  --ui-avt-mark: rgba(0, 96, 226, 0.78);
  --ui-avt-online: var(--aui-green, #5fc88a);
  --ui-avt-away: var(--aui-amber, #e8b000);
  --ui-avt-busy: var(--aui-red, #f04438);
  /* The soft colors behind initials: lightness and saturation of the tint and of the letters */
  --ui-avt-bg-l: 92%;
  --ui-avt-bg-s: 70%;
  --ui-avt-fg-l: 36%;
  --ui-avt-fg-s: 48%;

  --s: 32px;
  --fs: 12px;
  --dot: 9px;
  --sq: 4px;
  --gap: 2px;
}
.ui-avt[data-size="20"], .ui-avt__group[data-size="20"] { --s: 20px; --fs: 8.5px; --dot: 6px; --sq: 3px; --gap: 1px; }
.ui-avt[data-size="24"], .ui-avt__group[data-size="24"] { --s: 24px; --fs: 10px; --dot: 7px; --sq: 3px; --gap: 1.5px; }
.ui-avt[data-size="40"], .ui-avt__group[data-size="40"] { --s: 40px; --fs: 14px; --dot: 10px; --sq: 5px; --gap: 2.5px; }

.ui-avt {
  position: relative;
  display: inline-grid;
  flex: none;
  box-sizing: border-box;
  width: var(--s);
  height: var(--s);
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-avt__face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--ui-avt-fill);
  color: var(--ui-avt-text);
}
/* Rounded squares keep the same curve at every size: 30% of the side */
.ui-avt[data-shape="square"] .ui-avt__face { border-radius: calc(var(--s) * 0.3); }

/* Initials sit on a soft color of their own, picked from the name */
.ui-avt[data-hue] .ui-avt__face {
  background: hsl(var(--h) var(--ui-avt-bg-s) var(--ui-avt-bg-l));
  color: hsl(var(--h) var(--ui-avt-fg-s) var(--ui-avt-fg-l));
}
.ui-avt[data-hue="0"] { --h: 214; }
.ui-avt[data-hue="1"] { --h: 152; }
.ui-avt[data-hue="2"] { --h: 40; }
.ui-avt[data-hue="3"] { --h: 22; }
.ui-avt[data-hue="4"] { --h: 330; }
.ui-avt[data-hue="5"] { --h: 268; }
.ui-avt[data-hue="6"] { --h: 174; }
.ui-avt[data-hue="7"] { --h: 196; }

.ui-avt__initials {
  grid-area: 1 / 1;
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.ui-avt__anon {
  display: block;
  width: calc(var(--s) * 0.55);
  height: calc(var(--s) * 0.55);
}

/* The picture covers the initials once it has loaded \u2013 they show while it loads and when it fails */
.ui-avt__img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}
.ui-avt[data-ready] .ui-avt__img { opacity: 1; }
.ui-avt[data-ready] .ui-avt__initials { visibility: hidden; }

/* A hairline on top of pictures and agent tiles, so white edges don't melt into a white page */
.ui-avt[data-ready] .ui-avt__face::after,
.ui-avt[data-kind="agent"] .ui-avt__face::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--ui-avt-edge);
  pointer-events: none;
}

/* Agent: its own pixel mark on a white tile with a soft lift */
.ui-avt[data-kind="agent"] .ui-avt__face { background: linear-gradient(var(--ui-avt-tile), var(--ui-avt-tile-low)); }
.ui-avt__mark {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: repeat(3, var(--sq));
  grid-auto-rows: var(--sq);
  gap: var(--gap);
}
.ui-avt__mark i {
  border-radius: calc(var(--sq) / 4);
  background: var(--ui-avt-mark);
  opacity: 0;
  transition: opacity 240ms ease;
}
.ui-avt__mark i[data-on] { opacity: 1; }
/* Working: every square twinkles, in a diagonal wave */
.ui-avt[data-working] .ui-avt__mark i { animation: ui-avt-pixel 1.2s ease-in-out infinite both; }
.ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0.16; }
@keyframes ui-avt-pixel {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Status: a dot on the corner, cut out of the avatar by a ring in the background color */
.ui-avt__status {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  width: var(--dot);
  height: var(--dot);
  border-radius: 50%;
  background: var(--ui-avt-online);
  box-shadow: 0 0 0 1.5px var(--ui-avt-ring);
}
.ui-avt[data-shape="square"] .ui-avt__status { inset-inline-end: -2px; bottom: -2px; }
.ui-avt__status[data-status="away"] { background: var(--ui-avt-away); }
.ui-avt__status[data-status="busy"] { background: var(--ui-avt-busy); }

/* Group: each one overlaps the one before by a quarter, a ring in the background color between them */
.ui-avt__group {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  isolation: isolate;
}
.ui-avt__group > .ui-avt .ui-avt__face { box-shadow: 0 0 0 2px var(--ui-avt-ring); }
.ui-avt__group > :is(.ui-avt, .ui-avt__more) + :is(.ui-avt, .ui-avt__more) { margin-inline-start: calc(var(--s) / -4); }
.ui-avt__more {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: var(--s);
  height: var(--s);
  padding: 0 4px;
  border-radius: 999px;
  /* The gray tint laid over the ring color, so the face behind it doesn't show through */
  background: linear-gradient(var(--ui-avt-fill), var(--ui-avt-fill)), var(--ui-avt-ring);
  box-shadow: 0 0 0 2px var(--ui-avt-ring);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 600;
  line-height: 1;
  color: var(--ui-avt-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-avt__more[data-shape="square"] { border-radius: calc(var(--s) * 0.3); }

@media (prefers-reduced-motion: reduce) {
  .ui-avt__img { transition: none; }
  .ui-avt__mark i { transition: none; }
  .ui-avt[data-working] .ui-avt__mark i { animation: none; }
  .ui-avt[data-working] .ui-avt__mark i:not([data-on]) { opacity: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) :is(.ui-avt, .ui-avt__group) {
  --ui-avt-ink: var(--aui-ink, #ededed);
  --ui-avt-text: #a1a1a6;
  --ui-avt-fill: var(--aui-subtle, #26262a);
  --ui-avt-tile: var(--aui-surface, #222226);
  --ui-avt-tile-low: #1b1b1e;
  --ui-avt-edge: rgba(255, 255, 255, 0.1);
  --ui-avt-ring: var(--aui-surface, #19191b);
  --ui-avt-mark: rgba(77, 141, 255, 0.85);
  --ui-avt-online: var(--aui-green, #7dcf9f);
  --ui-avt-away: var(--aui-amber, #e6c24d);
  --ui-avt-busy: var(--aui-red, #ff6b5f);
  --ui-avt-bg-l: 24%;
  --ui-avt-bg-s: 28%;
  --ui-avt-fg-l: 80%;
  --ui-avt-fg-s: 60%;
}
`;export{M as Avatar,V as AvatarGroup};
