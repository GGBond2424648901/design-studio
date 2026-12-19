"use client";import{a as c}from"./chunk-7M5HGUKR.js";import{a as k}from"./chunk-MMHQBFXG.js";import{d as p}from"./chunk-EMBIDUMY.js";var n=p(k()),e=p(c()),f=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,x=i=>f?Array.from(f.segment(i),a=>a.segment):Array.from(i);function I({text:i,by:a="word",stagger:m=40,delay:h=0,duration:y=700,as:w="p",once:s=!0,className:_}){let v=(0,n.useRef)(null),[g,o]=(0,n.useState)(!1);(0,n.useEffect)(()=>{let r=v.current;if(!r||typeof IntersectionObserver>"u")return o(!0);let t=new IntersectionObserver(u=>{for(let l of u)l.isIntersecting?(o(!0),s&&t.disconnect()):s||o(!1)},{threshold:0});return t.observe(r),()=>t.disconnect()},[s]);let d=0,b=i.split(/(\s+)/).map((r,t)=>r===""?null:/^\s+$/.test(r)?r:a==="word"?(0,e.jsx)("span",{className:"ui-trv__p",style:{"--ui-trv-i":d++},children:r},t):(0,e.jsx)("span",{className:"ui-trv__w",children:x(r).map((u,l)=>(0,e.jsx)("span",{className:"ui-trv__p",style:{"--ui-trv-i":d++},children:u},l))},t));return(0,e.jsxs)(w,{ref:v,className:["ui-trv",_].filter(Boolean).join(" "),"data-shown":g?"":void 0,style:{"--ui-trv-stagger":`${m}ms`,"--ui-trv-delay":`${h}ms`,"--ui-trv-duration":`${y}ms`},children:[(0,e.jsx)("style",{href:"ui-text-reveal",precedence:"default",children:S}),(0,e.jsx)("span",{className:"ui-trv__sr",children:i}),(0,e.jsx)("span",{"aria-hidden":"true",children:b})]})}var S=`
.ui-trv {
  --ui-trv-blur: 8px;
  --ui-trv-rise: 0.35em;
  --ui-trv-ease: cubic-bezier(0.2, 0.7, 0.2, 1);
}
.ui-trv__sr {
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
.ui-trv__w {
  display: inline-block;
  max-width: 100%;
  white-space: nowrap;
}
/* A word longer than the line breaks inside instead of running past it */
.ui-trv__p, .ui-trv__w { overflow-wrap: anywhere; }
.ui-trv__w:has(> .ui-trv__p) { white-space: normal; }
.ui-trv__p {
  display: inline-block;
  opacity: 0;
  filter: blur(var(--ui-trv-blur));
  transform: translateY(var(--ui-trv-rise));
  will-change: opacity, filter, transform;
}
.ui-trv[data-shown] .ui-trv__p {
  animation: ui-trv-in var(--ui-trv-duration) var(--ui-trv-ease) both;
  animation-delay: calc(var(--ui-trv-delay) + var(--ui-trv-i) * var(--ui-trv-stagger));
}
@keyframes ui-trv-in {
  from {
    opacity: 0;
    filter: blur(var(--ui-trv-blur));
    transform: translateY(var(--ui-trv-rise));
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: none;
  }
}

/* Reduced motion: the text is simply there */
@media (prefers-reduced-motion: reduce) {
  .ui-trv .ui-trv__p,
  .ui-trv[data-shown] .ui-trv__p {
    opacity: 1;
    filter: none;
    transform: none;
    animation: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html>.
   The text takes its color from the parent, so only the blur softens a touch on dark backgrounds */
:where(.dark, [data-theme="dark"]) .ui-trv {
  --ui-trv-blur: 6px;
}
`;export{I as TextReveal};
