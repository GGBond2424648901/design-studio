"use client";import{a as ve}from"./chunk-7M5HGUKR.js";import{a as Ie}from"./chunk-MMHQBFXG.js";import{d as W}from"./chunk-EMBIDUMY.js";var r=W(Ie()),e=W(ve()),j=1500,ye=280,we=1500,ke=460,De=1400,$e="cubic-bezier(0.22, 1, 0.36, 1)",Oe=p=>1-(1-p)**5,Ue=p=>-(Math.cos(Math.PI*p)-1)/2,Le=typeof window>"u"?r.useEffect:r.useLayoutEffect;function qe({left:p=Ee,right:f=Se,center:q=We,className:Te,label:Ae}){!p.length&&!f.length&&(p=Ee,f=Se);let w="ui-ibm"+(0,r.useId)().replace(/[^a-zA-Z0-9_-]/g,""),x=[...p,...f],d=x.length,g=p.length,[h,Me]=(0,r.useState)(()=>new Set),[S,$]=(0,r.useState)(null),[ze,Y]=(0,r.useState)(null),[J,K]=(0,r.useState)(!1),[Ne,Re]=(0,r.useState)(""),Q=(0,r.useRef)(null),X=(0,r.useRef)(null),ee=(0,r.useRef)(null),ie=(0,r.useRef)(null),te=(0,r.useRef)(null),ae=(0,r.useRef)(null),ne=(0,r.useRef)(null),oe=(0,r.useRef)([]),re=(0,r.useRef)([]),P=(0,r.useRef)([]),T=(0,r.useRef)([]),se=(0,r.useRef)([]),V=(0,r.useRef)(0),k=(0,r.useRef)(h);k.current=h;let A=d-h.size,F=A===0?"All paused":J?"Syncing\u2026":`${A}\xA0connected`;Le(()=>{let o=Q.current,i=X.current,m=ee.current,le=ie.current;if(!o||!i||!m||!le)return;let H=window.matchMedia("(prefers-reduced-motion: reduce)").matches,G=[],I=[],D=[],v=0,M=null,O=null,ce=[],Ve=t=>({x:t.offsetLeft+t.offsetWidth/2,y:t.offsetTop+t.offsetHeight/2}),me=(t,a,n)=>{if(n){let u=(t.y+a.y)/2;return[t.x,t.y,t.x,u,a.x,u,a.x,a.y]}let c=(t.x+a.x)/2;return[t.x,t.y,c,t.y,c,a.y,a.x,a.y]},pe=t=>{G=t,t.forEach((a,n)=>{let c=`M${a[0]} ${a[1]}C${a[2]} ${a[3]} ${a[4]} ${a[5]} ${a[6]} ${a[7]}`,u=P.current[n];u&&(u.setAttribute("d",c),T.current[n]?.querySelectorAll("path").forEach(l=>l.setAttribute("d",c)),ce[n]=u.getTotalLength())})},be=()=>{m.setAttribute("viewBox",`0 0 ${o.clientWidth} ${o.clientHeight}`);let t=getComputedStyle(i).getPropertyValue("--ui-ibm-stack").trim()==="1",a=[...oe.current.slice(0,d),le];if(a.some(l=>!l))return;let n=a.map(l=>Ve(l)),c=n[d],u=n.slice(0,d).map((l,s)=>s<g?me(l,c,t):me(c,l,t));M&&O!==null&&t!==O&&!H?(a.forEach((l,s)=>{let b=M[s].x-n[s].x,_=M[s].y-n[s].y;(b||_)&&l.animate([{transform:`translate(${b}px, ${_}px)`},{transform:"none"}],{duration:ke,easing:$e})}),I=G.length===d?G:u,D=u,v=performance.now(),he()):v?D=u:pe(u),M=n,O=t},z=Array(d).fill(null),L=[],N=0,de=0,U=0,R=!1,B=!1,E=0,Z=t=>{z[t]=null;let a=T.current[t];a&&(a.style.opacity="0")},Fe=t=>t?.animate([{opacity:0,transform:"scale(0.96)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1.14)"}],{duration:760,easing:"ease-out"}),He=t=>{let a=Array.from({length:g},(s,b)=>b).filter(s=>!k.current.has(s)),n=Array.from({length:d-g},(s,b)=>g+b).filter(s=>!k.current.has(s));if(!a.length&&!n.length){N=t+we;return}let c=t,u=a.length?c+j:c;L=[...a.map((s,b)=>({beam:s,at:c+b*ye})),...n.map((s,b)=>({beam:s,at:u+b*ye}))];let l=Math.max(...L.map(s=>s.at))+j;de=a.length?u:c,U=l,N=l+we},Ge=(t,a)=>{let n=P.current[t],c=T.current[t],u=se.current[t];if(!n||!c||!u)return;let l=ce[t]||0,s=Math.min(84,l*.42),b=Ue(a)*(l+s);c.querySelectorAll("path").forEach(xe=>{xe.style.strokeDasharray=`${s} ${l+s}`,xe.style.strokeDashoffset=`${s-b}`});let _=n.getPointAtLength(Math.max(0,Math.min(l,b-s))),C=n.getPointAtLength(Math.max(0,Math.min(l,b)));u.setAttribute("x1",`${_.x}`),u.setAttribute("y1",`${_.y}`),u.setAttribute("x2",`${C.x+(C.x===_.x&&C.y===_.y?.01:0)}`),u.setAttribute("y2",`${C.y}`),c.style.opacity="1"},fe=t=>{if(E=0,v){let a=Math.min(1,(t-v)/ke),n=Oe(a);pe(D.map((c,u)=>c.map((l,s)=>(I[u]?.[s]??l)+(l-(I[u]?.[s]??l))*n))),a>=1&&(v=0)}if(B&&!H){t>=N&&He(t),L=L.filter(n=>n.at>t?!0:(!k.current.has(n.beam)&&z[n.beam]===null&&(z[n.beam]=n.at),!1));for(let n=0;n<d;n++){let c=z[n];if(c===null)continue;if(k.current.has(n)){Z(n);continue}let u=(t-c)/j;if(u>=1){Z(n),Fe(n<g?te.current:re.current[n]);continue}Ge(n,u)}let a=t>=de&&t<U;a!==R&&(R=a,K(a))}(v||B&&!H)&&(E=requestAnimationFrame(fe))},he=()=>{E||(E=requestAnimationFrame(fe))};be();let ge=new ResizeObserver(be);ge.observe(o);let _e=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([t])=>{if(B=t.isIntersecting,B)N=performance.now()+400,he();else{L=[];for(let a=0;a<d;a++)Z(a);U=0,R&&K(R=!1)}});return _e?.observe(o),()=>{ge.disconnect(),_e?.disconnect(),cancelAnimationFrame(E)}},[d,g]),Le(()=>{let o=ae.current,i=ne.current;o&&i&&(o.style.width=`${i.offsetWidth}px`)},[F]),(0,r.useEffect)(()=>()=>window.clearTimeout(V.current),[]);let Be=o=>{let i=!h.has(o),m=new Set(h);i?m.add(o):m.delete(o),Me(m),Re(`${x[o].name} ${i?"paused":"connected"}. ${d-m.size} of ${d} connected.`),Y(o),window.clearTimeout(V.current),V.current=window.setTimeout(()=>Y(null),De)},Ce=o=>i=>{i.pointerType==="mouse"&&$(o)},Pe=o=>i=>{i.currentTarget.matches(":focus-visible")&&$(o)},ue=(o,i)=>(0,e.jsxs)("button",{ref:m=>{oe.current[i]=m},type:"button",className:"ui-ibm__tool","aria-pressed":!h.has(i),"aria-label":`${o.name}, ${h.has(i)?"paused":"connected"}`,"data-off":h.has(i)||void 0,"data-tip":S===i||ze===i||void 0,onClick:()=>Be(i),onPointerEnter:Ce(i),onPointerLeave:()=>$(null),onFocus:Pe(i),onBlur:()=>$(null),children:[(0,e.jsx)("span",{className:"ui-ibm__ring",ref:m=>{re.current[i]=m}}),(0,e.jsx)("span",{className:"ui-ibm__logo","aria-hidden":"true",children:o.logo}),(0,e.jsxs)("span",{className:"ui-ibm__tip","aria-hidden":"true",children:[o.name,h.has(i)&&(0,e.jsx)("span",{className:"ui-ibm__tip-state",children:" \xB7 Paused"})]})]},i);return(0,e.jsxs)("div",{ref:Q,className:["ui-ibm",Te].filter(Boolean).join(" "),role:"group","aria-label":Ae??`${q.name} connected to ${x.map(o=>o.name).join(", ")}`,"data-focus":S!==null||void 0,children:[(0,e.jsx)("style",{href:"ui-integration-beam",precedence:"default",children:je}),(0,e.jsxs)("svg",{ref:ee,className:"ui-ibm__beams","aria-hidden":"true",children:[(0,e.jsxs)("defs",{children:[(0,e.jsx)("filter",{id:`${w}-blur`,filterUnits:"userSpaceOnUse",x:"-100",y:"-100",width:"10000",height:"10000",children:(0,e.jsx)("feGaussianBlur",{stdDeviation:"3"})}),x.map((o,i)=>(0,e.jsxs)("linearGradient",{id:`${w}-g${i}`,gradientUnits:"userSpaceOnUse",ref:m=>{se.current[i]=m},children:[(0,e.jsx)("stop",{offset:"0",className:"ui-ibm__stop-tail"}),(0,e.jsx)("stop",{offset:"0.6",className:"ui-ibm__stop-mid"}),(0,e.jsx)("stop",{offset:"1",className:"ui-ibm__stop-head"})]},i))]}),x.map((o,i)=>(0,e.jsx)("path",{className:"ui-ibm__line","data-off":h.has(i)||void 0,"data-focus":S===i||void 0,ref:m=>{P.current[i]=m}},i)),x.map((o,i)=>(0,e.jsxs)("g",{className:"ui-ibm__pulse","data-focus":S===i||void 0,ref:m=>{T.current[i]=m},children:[(0,e.jsx)("path",{className:"ui-ibm__glow",stroke:`url(#${w}-g${i})`,filter:`url(#${w}-blur)`}),(0,e.jsx)("path",{className:"ui-ibm__core",stroke:`url(#${w}-g${i})`})]},i))]}),(0,e.jsxs)("div",{ref:X,className:"ui-ibm__scene",children:[(0,e.jsx)("div",{className:"ui-ibm__group ui-ibm__group--in",children:p.map((o,i)=>ue(o,i))}),(0,e.jsxs)("div",{ref:ie,className:"ui-ibm__center","data-syncing":J&&A>0||void 0,children:[(0,e.jsx)("span",{className:"ui-ibm__ring ui-ibm__ring--center",ref:te}),(0,e.jsx)("span",{className:"ui-ibm__mark","aria-hidden":"true",children:q.logo??(0,e.jsx)(Ze,{})}),(0,e.jsx)("span",{ref:ae,className:"ui-ibm__chip",children:(0,e.jsxs)("span",{ref:ne,className:"ui-ibm__chip-inner",children:[(0,e.jsx)("span",{className:"ui-ibm__dot","data-idle":A===0||void 0}),(0,e.jsx)("span",{className:"ui-ibm__status",children:F},F)]})})]}),(0,e.jsx)("div",{className:"ui-ibm__group ui-ibm__group--out",children:f.map((o,i)=>ue(o,g+i))})]}),(0,e.jsx)("span",{className:"ui-ibm__sr","aria-live":"polite",children:Ne})]})}function Ze(){let p="M24 24C17.6 19.6 16.4 9.4 24 3.5C31.6 9.4 30.4 19.6 24 24Z";return(0,e.jsxs)("svg",{viewBox:"0 0 48 48","aria-hidden":"true",children:[(0,e.jsx)("g",{opacity:"0.36",children:[45,135,225,315].map(f=>(0,e.jsx)("path",{d:p,transform:`rotate(${f} 24 24)`},f))}),[0,90,180,270].map(f=>(0,e.jsx)("path",{d:p,transform:`rotate(${f} 24 24)`},f))]})}var y=({children:p})=>(0,e.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:p}),We={name:"Acme"},Ee=[{name:"Slack",logo:(0,e.jsx)(y,{children:(0,e.jsx)("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 0 2447.6 2452.5",children:(0,e.jsxs)("g",{clipRule:"evenodd",fillRule:"evenodd",children:[(0,e.jsx)("path",{d:"m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z",fill:"#36c5f0"}),(0,e.jsx)("path",{d:"m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z",fill:"#2eb67d"}),(0,e.jsx)("path",{d:"m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z",fill:"#ecb22e"}),(0,e.jsx)("path",{d:"m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0",fill:"#e01e5a"})]})})})},{name:"Notion",logo:(0,e.jsx)(y,{children:(0,e.jsx)("path",{fill:"currentColor",d:"M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"})})},{name:"Gmail",logo:(0,e.jsx)(y,{children:(0,e.jsx)("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 49.4 512 399.42",children:(0,e.jsxs)("g",{fill:"none",fillRule:"evenodd",children:[(0,e.jsxs)("g",{fillRule:"nonzero",children:[(0,e.jsx)("path",{fill:"#4285f4",d:"M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"}),(0,e.jsx)("path",{fill:"#34a853",d:"M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"}),(0,e.jsx)("path",{fill:"#fbbc04",d:"M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"})]}),(0,e.jsx)("path",{fill:"#ea4335",d:"M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"}),(0,e.jsx)("path",{fill:"#c5221f",fillRule:"nonzero",d:"M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"})]})})})}],Se=[{name:"HubSpot",logo:(0,e.jsx)(y,{children:(0,e.jsx)("path",{fill:"#FF7A59",d:"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"})})},{name:"Linear",logo:(0,e.jsx)(y,{children:(0,e.jsx)("path",{fill:"#5E6AD2",d:"M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z"})})},{name:"Google Drive",logo:(0,e.jsx)(y,{children:(0,e.jsxs)("svg",{x:"1",y:"2",width:"22",height:"20",viewBox:"0 0 87.3 78",children:[(0,e.jsx)("path",{d:"m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z",fill:"#0066da"}),(0,e.jsx)("path",{d:"m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z",fill:"#00ac47"}),(0,e.jsx)("path",{d:"m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z",fill:"#ea4335"}),(0,e.jsx)("path",{d:"m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z",fill:"#00832d"}),(0,e.jsx)("path",{d:"m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z",fill:"#2684fc"}),(0,e.jsx)("path",{d:"m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z",fill:"#ffba00"})]})})}],je=`
.ui-ibm {
  --ui-ibm-ink: #171717;
  --ui-ibm-text: #404040;
  --ui-ibm-muted: #8f8f8f;
  --ui-ibm-faint: #b5b5b5;
  --ui-ibm-line: #e2e2e2;
  --ui-ibm-line-hi: #a9c0ff;
  --ui-ibm-card: #ffffff;
  --ui-ibm-tray: #f0f0f0;
  --ui-ibm-accent: #2f6bff;
  /* Pulse: clear tail, accent body, a pale tip that reads as light */
  --ui-ibm-pulse: #2f6bff;
  --ui-ibm-tip-color: #b9cdff;
  --ui-ibm-ring: rgba(47, 107, 255, 0.2);
  --ui-ibm-glow: rgba(47, 107, 255, 0.26);
  --ui-ibm-hub: #171717;
  --ui-ibm-hub-mark: #ffffff;
  --ui-ibm-hub-edge: rgba(0, 0, 0, 0.9);
  --ui-ibm-tooltip: #171717;
  --ui-ibm-tooltip-text: #ffffff;
  --ui-ibm-shadow: 0 0 0 1px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 18px -10px rgba(0, 0, 0, 0.18);
  --ui-ibm-focus: rgba(23, 23, 23, 0.22);
  --ui-ibm-ease: ${$e};
  position: relative;
  width: 100%;
  container-type: inline-size;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 13px;
  color: var(--ui-ibm-text);
  -webkit-tap-highlight-color: transparent;
}
.ui-ibm *, .ui-ibm *::before, .ui-ibm *::after { box-sizing: border-box; }

/* ---------- Beams ---------- */

/* Absolute, so it paints below the (positioned) tiles */
.ui-ibm__beams {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.ui-ibm__line {
  fill: none;
  stroke: var(--ui-ibm-line);
  stroke-width: 1.5;
  stroke-linecap: round;
  transition: stroke 300ms var(--ui-ibm-ease), opacity 300ms var(--ui-ibm-ease);
}
.ui-ibm__line[data-off] { stroke: var(--ui-ibm-faint); stroke-dasharray: 2 5; opacity: 0.75; }
.ui-ibm[data-focus] .ui-ibm__line:not([data-focus]) { opacity: 0.35; }
.ui-ibm__line[data-focus]:not([data-off]) { stroke: var(--ui-ibm-line-hi); }

.ui-ibm__pulse { opacity: 0; transition: opacity 240ms ease; }
.ui-ibm__pulse path { fill: none; stroke-linecap: round; transition: opacity 300ms var(--ui-ibm-ease); }
.ui-ibm__core { stroke-width: 2; }
.ui-ibm__glow { stroke-width: 6; opacity: 0.45; }
.ui-ibm[data-focus] .ui-ibm__pulse:not([data-focus]) path { opacity: 0.25; }
.ui-ibm__pulse[data-focus] .ui-ibm__glow { opacity: 0.7; }
.ui-ibm__stop-tail { stop-color: var(--ui-ibm-pulse); stop-opacity: 0; }
.ui-ibm__stop-mid { stop-color: var(--ui-ibm-pulse); stop-opacity: 0.9; }
.ui-ibm__stop-head { stop-color: var(--ui-ibm-tip-color); stop-opacity: 1; }

/* ---------- Layout: side by side, stacked on narrow widths ---------- */

.ui-ibm__scene {
  --ui-ibm-stack: 0;
  display: grid;
  grid-template-columns: auto minmax(40px, 1fr) auto minmax(40px, 1fr) auto;
  grid-template-areas: "in . hub . out";
  align-items: center;
  padding: 6px 0;
}
.ui-ibm__group { display: flex; flex-direction: column; gap: 26px; }
.ui-ibm__group--in { grid-area: in; }
.ui-ibm__group--out { grid-area: out; }

/* ---------- Tools ---------- */

.ui-ibm__tool {
  position: relative;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  padding: 0;
  border: 0;
  border-radius: 18px;
  background: var(--ui-ibm-card);
  box-shadow: var(--ui-ibm-shadow);
  color: var(--ui-ibm-ink);
  font: inherit;
  cursor: pointer;
  transition: background-color 300ms var(--ui-ibm-ease), box-shadow 300ms var(--ui-ibm-ease);
}
.ui-ibm__tool:focus-visible { outline: 2px solid var(--ui-ibm-focus); outline-offset: 3px; }
.ui-ibm__logo {
  display: grid;
  width: 28px;
  height: 28px;
  transition: transform 300ms var(--ui-ibm-ease), filter 300ms var(--ui-ibm-ease), opacity 300ms var(--ui-ibm-ease);
}
.ui-ibm__logo > svg { width: 100%; height: 100%; }
@media (hover: hover) {
  .ui-ibm__tool:hover .ui-ibm__logo { transform: scale(1.08); }
}
.ui-ibm__tool[data-off] { background: var(--ui-ibm-tray); }
.ui-ibm__tool[data-off] .ui-ibm__logo { filter: grayscale(1); opacity: 0.4; }

/* Arrival glow \u2013 played with the Web Animations API */
.ui-ibm__ring {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: 0 0 0 3px var(--ui-ibm-ring), 0 0 22px 2px var(--ui-ibm-glow);
  opacity: 0;
  pointer-events: none;
}

/* Tooltip: points toward the centre, so it never leaves the scene */
.ui-ibm__tip {
  --ui-ibm-tip-from: translate(-4px, -50%);
  position: absolute;
  z-index: 3;
  top: 50%;
  left: calc(100% + 10px);
  padding: 5px 9px;
  border-radius: 8px;
  background: var(--ui-ibm-tooltip);
  color: var(--ui-ibm-tooltip-text);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: var(--ui-ibm-tip-from);
  transition: opacity 180ms ease, transform 260ms var(--ui-ibm-ease);
}
.ui-ibm__group--out .ui-ibm__tip { --ui-ibm-tip-from: translate(4px, -50%); left: auto; right: calc(100% + 10px); }
.ui-ibm__tip-state { opacity: 0.6; font-weight: 400; }
.ui-ibm__tool[data-tip] .ui-ibm__tip { opacity: 1; transform: translate(0, -50%); }

/* ---------- Centre ---------- */

.ui-ibm__center {
  grid-area: hub;
  position: relative;
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  border-radius: 24px;
  background: var(--ui-ibm-hub);
  box-shadow: 0 0 0 1px var(--ui-ibm-hub-edge), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 14px 28px -12px rgba(0, 0, 0, 0.38);
  color: var(--ui-ibm-hub-mark);
}
.ui-ibm__mark { display: grid; width: 36px; height: 36px; fill: currentColor; }
.ui-ibm__mark > svg { width: 100%; height: 100%; }
.ui-ibm__ring--center { inset: -1px; }

/* Status chip under the hub \u2013 absolute, so the hub itself stays centred on the beams */
.ui-ibm__chip {
  position: absolute;
  top: calc(100% + 12px);
  left: 50%;
  translate: -50% 0;
  display: block;
  height: 26px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--ui-ibm-card);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: width 320ms var(--ui-ibm-ease);
}
.ui-ibm__chip-inner {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: max-content;
  height: 26px;
  padding: 0 11px 0 10px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ibm-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.ui-ibm__status { display: inline-block; animation: ui-ibm-in 320ms var(--ui-ibm-ease) both; }
.ui-ibm__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ui-ibm-accent);
  transition: background-color 300ms ease;
}
.ui-ibm__dot[data-idle] { background: var(--ui-ibm-faint); }
.ui-ibm__center[data-syncing] .ui-ibm__dot { animation: ui-ibm-breathe 1.1s ease-in-out infinite; }

.ui-ibm__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@keyframes ui-ibm-in { from { opacity: 0; transform: translateY(6px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ui-ibm-breathe { 50% { box-shadow: 0 0 0 3px var(--ui-ibm-ring); } }

/* Narrow: senders above, receivers below, vertical beams */
@container (max-width: 459px) {
  .ui-ibm__scene {
    --ui-ibm-stack: 1;
    grid-template-columns: 1fr;
    grid-template-areas: "in" "hub" "out";
    justify-items: center;
    row-gap: 78px;
    padding: 0 0 4px;
  }
  /* Many tools in a row: the tiles get smaller (down to 36px) instead of running past the edge */
  .ui-ibm__group { flex-direction: row; justify-content: center; width: 100%; gap: clamp(8px, 4cqw, 34px); }
  .ui-ibm__tool { flex: 0 1 56px; width: auto; min-width: 36px; height: auto; aspect-ratio: 1; border-radius: 17px; }
  .ui-ibm__center { width: 76px; height: 76px; border-radius: 23px; }
  /* Tooltips sit between the rows; the outer tools align theirs to their edge */
  .ui-ibm__tip,
  .ui-ibm__group--out .ui-ibm__tip {
    --ui-ibm-tip-from: translate(-50%, -4px);
    top: calc(100% + 8px);
    right: auto;
    left: 50%;
  }
  .ui-ibm__group--out .ui-ibm__tip { --ui-ibm-tip-from: translate(-50%, 4px); top: auto; bottom: calc(100% + 8px); }
  .ui-ibm__tool[data-tip] .ui-ibm__tip { transform: translate(-50%, 0); }
  .ui-ibm__tool:first-child .ui-ibm__tip { left: 0; translate: 50% 0; }
  .ui-ibm__tool:last-child .ui-ibm__tip { left: 100%; translate: -50% 0; }
}

/* Touch: the tiles are already 56px+; tooltips are shown after a tap instead of on hover */
@media (hover: none) and (pointer: coarse) {
  .ui-ibm__tool { min-width: 44px; min-height: 44px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ibm__line, .ui-ibm__tool, .ui-ibm__logo, .ui-ibm__tip, .ui-ibm__chip, .ui-ibm__dot { transition: none; }
  .ui-ibm__status, .ui-ibm__center[data-syncing] .ui-ibm__dot { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ibm {
  --ui-ibm-ink: #ededed;
  --ui-ibm-text: #c8c8cc;
  --ui-ibm-muted: #8b8b92;
  --ui-ibm-faint: #5c5c63;
  --ui-ibm-line: #2e2e33;
  --ui-ibm-line-hi: #4b5f9e;
  --ui-ibm-card: #19191b;
  --ui-ibm-tray: #111113;
  --ui-ibm-accent: #6d8bff;
  --ui-ibm-pulse: #6d8bff;
  --ui-ibm-tip-color: #ffffff;
  --ui-ibm-ring: rgba(109, 139, 255, 0.24);
  --ui-ibm-glow: rgba(109, 139, 255, 0.3);
  --ui-ibm-hub: #26262a;
  --ui-ibm-hub-mark: #ffffff;
  --ui-ibm-hub-edge: rgba(255, 255, 255, 0.12);
  --ui-ibm-tooltip: #ededed;
  --ui-ibm-tooltip-text: #111113;
  --ui-ibm-shadow: 0 0 0 1px #2a2a2e, 0 1px 2px rgba(0, 0, 0, 0.3), 0 8px 18px -10px rgba(0, 0, 0, 0.6);
  --ui-ibm-focus: rgba(255, 255, 255, 0.3);
}
:where(.dark, [data-theme="dark"]) .ui-ibm__chip { box-shadow: 0 0 0 1px #2a2a2e, 0 1px 2px rgba(0, 0, 0, 0.3); }
`;export{qe as IntegrationBeam};
