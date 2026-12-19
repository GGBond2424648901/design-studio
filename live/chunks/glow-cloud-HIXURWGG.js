"use client";import{a as j}from"./chunk-7M5HGUKR.js";import{a as ae}from"./chunk-MMHQBFXG.js";import{d as F}from"./chunk-EMBIDUMY.js";var n=F(ae()),e=F(j()),oe=[{cx:115,cy:93,r:43},{cx:163,cy:111,r:39},{cx:156,cy:155,r:31},{cx:107,cy:155,r:35},{cx:72,cy:126,r:34}],J={x:80,y:100,width:80,height:65},s={y:106,w:18,h:31,left:96.5,right:127.5},b=120,K=120,se=180,Q=[{x:0,y:0},{x:-1,y:.05},{x:1,y:-.05},{x:0,y:0},{x:.65,y:-.55},{x:-.7,y:.35}],y=(f,h,w)=>`translate(${f} ${h}) ${w} translate(${-f} ${-h})`,c=({offset:f,color:h,opacity:w})=>(0,e.jsx)("stop",{offset:f,style:{stopColor:`var(--ui-glw-${h})`,stopOpacity:w}});function ue({background:f=!0,color:h="orange",followPointer:w=!0,className:ee,label:te="A glowing cloud with eyes that floats, looks around and blinks"}){let re=(0,n.useId)().replace(/[^a-zA-Z0-9_-]/g,""),t=l=>`gc${re}-${l}`,S=(0,n.useRef)(null),U=(0,n.useRef)(null),_=(0,n.useRef)(null),A=(0,n.useRef)(null),O=(0,n.useRef)(null),B=(0,n.useRef)(null),C=(0,n.useRef)(null),v=(0,n.useRef)(null);(0,n.useEffect)(()=>{let l=S.current;if(!l)return;let d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r={x:0,y:0,vx:0,vy:0},u={x:0,y:0},g={p:0,v:0},k=!1,$=1.2,D=1.8,p=-1,R=!1,N=-1,m=0,G=0,o=0,E=(a,i=.16)=>a<0||a>i?1:1-.9*Math.sin(a/i*Math.PI),V=()=>{let a=d?0:Math.sin(o*1.1)*5,i=d?0:Math.sin(o*1.1+Math.PI/2)*.012,x=1+i-g.p*.12,ie=1-i+g.p*.1;U.current?.setAttribute("transform",`translate(0 ${a.toFixed(2)}) ${y(b,se,`scale(${ie.toFixed(4)} ${x.toFixed(4)})`)}`),_.current?.setAttribute("transform",`translate(${(r.x*4).toFixed(2)} ${(r.y*2).toFixed(2)}) ${y(b,K,`rotate(${(r.x*2.5).toFixed(2)}) scale(${(1-Math.abs(r.x)*.025).toFixed(4)} 1)`)}`),A.current?.setAttribute("transform",`translate(${(r.x*12).toFixed(2)} ${(r.y*7).toFixed(2)})`),C.current?.setAttribute("transform",`translate(${(-r.x*7).toFixed(2)} ${(-r.y*3).toFixed(2)})`);let H=p<0?1:Math.min(E(o-p),R?E(o-p-.26):1),le=E(o-N,.34),W=s.y+s.h/2;O.current?.setAttribute("transform",y(s.left+s.w/2,W,`scale(1 ${H.toFixed(3)})`)),B.current?.setAttribute("transform",y(s.right+s.w/2,W,`scale(1 ${Math.min(H,le).toFixed(3)})`));let Z=(a+5)/10;v.current?.setAttribute("transform",y(b,210,`scale(${(1-Z*.12).toFixed(3)} 1)`)),v.current?.setAttribute("opacity",(.34-Z*.1).toFixed(3))},T=a=>{let i=Math.min(.05,(a-(G||a))/1e3);if(G=a,o+=i,!k&&o>$){let x=Q[Math.floor(Math.random()*Q.length)];u.x=x.x,u.y=x.y,$=o+1.4+Math.random()*2.2}o>D&&(p=o,R=Math.random()<.25,D=o+2.4+Math.random()*3),r.vx+=((u.x-r.x)*70-r.vx*13)*i,r.vy+=((u.y-r.y)*70-r.vy*13)*i,r.x+=r.vx*i,r.y+=r.vy*i,g.v+=(-g.p*220-g.v*9)*i,g.p+=g.v*i,V(),m=requestAnimationFrame(T)},I=()=>{m||d||(G=0,m=requestAnimationFrame(T))},M=()=>{cancelAnimationFrame(m),m=0},Y=new IntersectionObserver(([a])=>a.isIntersecting?I():M());Y.observe(l);let q=a=>{if(!w)return;let i=l.getBoundingClientRect();k=!0,u.x=Math.max(-1,Math.min(1,((a.clientX-i.left)/i.width-.5)*2.4)),u.y=Math.max(-1,Math.min(1,((a.clientY-i.top)/i.height-.5)*2.4))},X=()=>{k=!1,u.x=0,u.y=0,$=o+1.2},z=()=>{g.p=.9,g.v=0,N=o+.12,d&&(I(),window.setTimeout(M,1200))};return l.addEventListener("pointermove",q),l.addEventListener("pointerleave",X),l.addEventListener("pointerdown",z),V(),()=>{M(),Y.disconnect(),l.removeEventListener("pointermove",q),l.removeEventListener("pointerleave",X),l.removeEventListener("pointerdown",z)}},[w]);let P=oe.map((l,d)=>(0,e.jsx)("circle",{...l},d)),L=(l,d,r)=>{let u={x:l,y:s.y,width:s.w,height:s.h,rx:s.w/2};return(0,e.jsxs)("g",{ref:d,children:[(0,e.jsx)("rect",{...u,fill:`url(#${t("eye")})`}),(0,e.jsx)("clipPath",{id:t(`clip-${r}`),children:(0,e.jsx)("rect",{...u})}),(0,e.jsx)("rect",{...u,y:s.y+2.5,className:"ui-glw__eye-shade",fill:"none",strokeWidth:"5",filter:`url(#${t("edge")})`,clipPath:`url(#${t(`clip-${r}`)})`})]})};return(0,e.jsxs)("div",{ref:S,className:["ui-glw",ee].filter(Boolean).join(" "),"data-bg":f||void 0,"data-color":h,role:"img","aria-label":te,children:[(0,e.jsx)("style",{href:"ui-glow-cloud",precedence:"default",children:ne}),(0,e.jsxs)("svg",{viewBox:"0 0 240 240","aria-hidden":"true",children:[(0,e.jsxs)("defs",{children:[(0,e.jsxs)("filter",{id:t("goo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:[(0,e.jsx)("feGaussianBlur",{stdDeviation:"3.5"}),(0,e.jsx)("feColorMatrix",{values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12"})]}),(0,e.jsx)("filter",{id:t("soft"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:(0,e.jsx)("feGaussianBlur",{stdDeviation:"7"})}),(0,e.jsx)("filter",{id:t("halo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:(0,e.jsx)("feGaussianBlur",{stdDeviation:"9"})}),(0,e.jsx)("filter",{id:t("edge"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:(0,e.jsx)("feGaussianBlur",{stdDeviation:"1.6"})}),(0,e.jsx)("filter",{id:t("shade"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:(0,e.jsx)("feGaussianBlur",{stdDeviation:"5"})}),(0,e.jsxs)("g",{id:t("shape"),filter:`url(#${t("goo")})`,children:[P,(0,e.jsx)("rect",{...J})]}),(0,e.jsx)("mask",{id:t("mask"),maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"240",height:"240",children:(0,e.jsx)("use",{href:`#${t("shape")}`,fill:"#fff"})}),(0,e.jsxs)("linearGradient",{id:t("rim"),x1:"0",y1:"56",x2:"0",y2:"182",gradientUnits:"userSpaceOnUse",children:[(0,e.jsx)(c,{offset:0,color:"rim"}),(0,e.jsx)(c,{offset:1,color:"white"})]}),(0,e.jsxs)("radialGradient",{id:t("body"),cx:"120",cy:"108",r:"78",gradientUnits:"userSpaceOnUse",children:[(0,e.jsx)(c,{offset:0,color:"body-1"}),(0,e.jsx)(c,{offset:.6,color:"body-2"}),(0,e.jsx)(c,{offset:1,color:"body-3"})]}),(0,e.jsxs)("linearGradient",{id:t("eye"),x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,e.jsx)(c,{offset:0,color:"white"}),(0,e.jsx)(c,{offset:1,color:"eye"})]})]}),(0,e.jsx)("ellipse",{ref:v,className:"ui-glw__shadow",cx:b,cy:"210",rx:"54",ry:"7",filter:`url(#${t("shade")})`}),(0,e.jsx)("g",{ref:U,children:(0,e.jsxs)("g",{ref:_,children:[(0,e.jsx)("use",{href:`#${t("shape")}`,className:"ui-glw__halo",filter:`url(#${t("halo")})`}),(0,e.jsx)("use",{href:`#${t("shape")}`,className:"ui-glw__edge",filter:`url(#${t("edge")})`}),(0,e.jsxs)("g",{mask:`url(#${t("mask")})`,children:[(0,e.jsx)("rect",{width:"240",height:"240",fill:`url(#${t("rim")})`}),(0,e.jsxs)("g",{filter:`url(#${t("soft")})`,fill:`url(#${t("body")})`,transform:`translate(0 2) ${y(b,K,"scale(0.9 0.87)")}`,children:[P,(0,e.jsx)("rect",{...J})]}),(0,e.jsx)("ellipse",{ref:C,cx:"104",cy:"80",rx:"30",ry:"12",fill:"#fff",opacity:"0.32",filter:`url(#${t("shade")})`})]}),(0,e.jsxs)("g",{ref:A,children:[L(s.left,O,"l"),L(s.right,B,"r")]})]})})]})]})}var ne=`
/* Palette as variables \u2013 blue, or red-orange via data-color="orange" */
.ui-glw {
  --ui-glw-sky-top: #2475ea;
  --ui-glw-sky-bottom: #4ac8f5;
  --ui-glw-sky-light: rgba(110, 225, 255, 0.55);
  --ui-glw-white: #ffffff;
  --ui-glw-rim: #f4fcff;
  --ui-glw-body-1: #06a3ff;
  --ui-glw-body-2: #18b2ff;
  --ui-glw-body-3: #58cdff;
  --ui-glw-eye: #cdeeff;
  --ui-glw-eye-shade: rgba(30, 140, 230, 0.3);
  --ui-glw-halo: rgba(30, 150, 255, 0.2);
  --ui-glw-edge: rgba(20, 120, 240, 0.4);
  --ui-glw-shadow: rgba(10, 90, 200, 0.55);
  --ui-glw-ground: rgba(10, 80, 190, 0.4);
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.ui-glw[data-color="orange"] {
  --ui-glw-sky-top: #e94135;
  --ui-glw-sky-bottom: #fa9842;
  --ui-glw-sky-light: rgba(255, 205, 150, 0.5);
  --ui-glw-rim: #fff9f5;
  --ui-glw-body-1: #f45434;
  --ui-glw-body-2: #fa7342;
  --ui-glw-body-3: #ffb175;
  --ui-glw-eye: #ffe8db;
  --ui-glw-eye-shade: rgba(230, 90, 50, 0.3);
  --ui-glw-halo: rgba(240, 100, 60, 0.2);
  --ui-glw-edge: rgba(220, 80, 40, 0.4);
  --ui-glw-shadow: rgba(170, 50, 20, 0.5);
  --ui-glw-ground: rgba(150, 30, 10, 0.36);
}
.ui-glw svg { display: block; width: 100%; max-width: 320px; overflow: visible; }
.ui-glw__halo { fill: var(--ui-glw-halo); }
.ui-glw__edge { fill: var(--ui-glw-edge); }
.ui-glw__shadow { fill: var(--ui-glw-shadow); }
.ui-glw__eye-shade { stroke: var(--ui-glw-eye-shade); }

/* The sky: darker at the top, lighter at the bottom, a brighter patch behind the cloud \u2013 fills the whole box */
.ui-glw[data-bg] {
  --ui-glw-halo: rgba(255, 255, 255, 0.55);
  --ui-glw-edge: rgba(255, 255, 255, 0.3);
  --ui-glw-shadow: var(--ui-glw-ground);
  background:
    radial-gradient(60% 55% at 62% 42%, var(--ui-glw-sky-light), transparent 70%),
    linear-gradient(180deg, var(--ui-glw-sky-top), var(--ui-glw-sky-bottom));
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> \u2013 a deeper sky */
:where(.dark, [data-theme="dark"]) .ui-glw {
  --ui-glw-sky-top: #1659c8;
  --ui-glw-sky-bottom: #2aa6e6;
  --ui-glw-sky-light: rgba(90, 205, 255, 0.45);
  --ui-glw-ground: rgba(5, 50, 140, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-glw[data-color="orange"] {
  --ui-glw-sky-top: #bf2722;
  --ui-glw-sky-bottom: #ed701d;
  --ui-glw-sky-light: rgba(255, 175, 120, 0.42);
  --ui-glw-ground: rgba(110, 15, 5, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-glw:not([data-bg]) {
  --ui-glw-halo: rgba(255, 255, 255, 0.35);
  --ui-glw-edge: rgba(255, 255, 255, 0.25);
}
`;export{ue as GlowCloud};
