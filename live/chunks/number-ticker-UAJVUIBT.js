"use client";import{a as O}from"./chunk-7M5HGUKR.js";import{a as R}from"./chunk-MMHQBFXG.js";import{d as x}from"./chunk-EMBIDUMY.js";var t=x(R()),i=x(O());function $(n){let c=Array.from(n),l=[],h=0,_=0;for(let d=c.length-1;d>=0;d--){let m=c[d];m>="0"&&m<="9"?l.unshift({key:`d${h++}`,digit:m.charCodeAt(0)-48}):l.unshift({key:`s${_++}`,char:m})}return l}var M=n=>(n%10+10)%10,q=n=>1-Math.pow(1-n,4),H=(n,c)=>{n.style.transform=`translateY(${-M(c)/11*100}%)`};function z({value:n,format:c,locale:l,duration:h=900,delay:_=0,className:d}){let m=JSON.stringify(c??{}),w=(0,t.useMemo)(()=>Number.isFinite(n)?new Intl.NumberFormat(l,c).format(n):"\u2013",[n,l,m]),g=(0,t.useMemo)(()=>$(w),[w]),S=(0,t.useRef)(null),u=(0,t.useRef)(new Map),k=(0,t.useRef)(new Map),N=(0,t.useRef)(0),T=(0,t.useRef)(!0),F=(0,t.useRef)(!1),y=(0,t.useRef)(new Set),A=(0,t.useRef)(new Set),[I,P]=(0,t.useState)(!1),v=new Set(g.filter(e=>"digit"in e).map(e=>e.key));for(let e of v)F.current&&!A.current.has(e)&&y.current.add(e);for(let e of y.current)v.has(e)||y.current.delete(e);return A.current=v,(0,t.useEffect)(()=>{F.current=!0;let e=S.current;if(!e||typeof IntersectionObserver>"u"){P(!0);return}let a=0,o=new IntersectionObserver(([p])=>{p.isIntersecting&&(o.disconnect(),a=window.setTimeout(()=>P(!0),_))},{threshold:.3});return o.observe(e),()=>{o.disconnect(),clearTimeout(a)}},[]),(0,t.useEffect)(()=>{if(!I)return;n!==N.current&&(T.current=n>N.current),N.current=n;let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=new Set;for(let s of g){if(!("digit"in s))continue;a.add(s.key);let r=u.current.get(s.key)??{pos:0,from:0,to:0},f=T.current?M(s.digit-r.pos):-M(r.pos-s.digit);r.from=r.pos,r.to=r.pos+f,e&&(r.pos=r.from=r.to),u.current.set(s.key,r)}for(let s of u.current.keys())a.has(s)||u.current.delete(s);let o=()=>{for(let[s,r]of u.current){let f=k.current.get(s);f&&H(f,r.pos)}};if(e)return o();let p=0,L=performance.now(),E=s=>{let r=Math.min(1,(s-L)/h),f=q(r);for(let b of u.current.values())b.pos=b.from+(b.to-b.from)*f;o(),r<1&&(p=requestAnimationFrame(E))};return p=requestAnimationFrame(E),()=>cancelAnimationFrame(p)},[g,I,n,h]),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("style",{href:"ui-number-ticker",precedence:"default",children:Y}),(0,i.jsxs)("span",{ref:S,className:["ui-nt",d].filter(Boolean).join(" "),"aria-live":"polite",children:[(0,i.jsx)("span",{className:"ui-nt__sr",children:w}),(0,i.jsx)("span",{className:"ui-nt__track","aria-hidden":"true",children:g.map(e=>"digit"in e?(0,i.jsx)("span",{className:"ui-nt__col","data-enter":y.current.has(e.key)||void 0,children:(0,i.jsx)("span",{className:"ui-nt__stack",ref:a=>{if(a)return k.current.set(e.key,a),H(a,u.current.get(e.key)?.pos??0),()=>{k.current.get(e.key)===a&&k.current.delete(e.key)}},children:[0,1,2,3,4,5,6,7,8,9,0].map((a,o)=>(0,i.jsx)("span",{className:"ui-nt__cell",children:a},o))})},e.key):(0,i.jsx)("span",{className:"ui-nt__static",children:e.char},e.key))})]})]})}var Y=`
.ui-nt {
  --ui-nt-lh: 1.15em;
  --ui-nt-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  display: inline-flex;
  line-height: var(--ui-nt-lh);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-nt__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.ui-nt__track {
  display: inline-flex;
  align-items: flex-start;
  height: var(--ui-nt-lh);
  line-height: var(--ui-nt-lh);
}
.ui-nt__col {
  display: inline-block;
  height: var(--ui-nt-lh);
  overflow: hidden;
  /* Soft top and bottom edges while digits pass through */
  -webkit-mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
  mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
}
.ui-nt__col[data-enter] { animation: ui-nt-in 450ms var(--ui-nt-ease) both; }
.ui-nt__stack {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.ui-nt__cell,
.ui-nt__static {
  display: block;
  height: var(--ui-nt-lh);
  text-align: center;
}
.ui-nt__static { white-space: pre; }

@keyframes ui-nt-in {
  from { opacity: 0; transform: translateY(-35%); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-nt__col[data-enter] { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html>.
   The ticker inherits its color, so nothing needs to change here. */
:where(.dark, [data-theme="dark"]) .ui-nt {
  --ui-nt-lh: 1.15em;
}
`;export{z as NumberTicker};
