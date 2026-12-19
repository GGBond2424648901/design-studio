"use client";import{a as P}from"./chunk-FYSIQCEG.js";import{b as D,c as $}from"./chunk-GPAYZRJL.js";var a=D(P()),o=D($());function ne({items:x,expanded:l,defaultExpanded:E,onExpandedChange:w,selected:h,defaultSelected:N=null,onSelect:z,guides:g=!0,emptyText:s="Empty","aria-label":p,"aria-labelledby":A,className:j}){let K=(0,a.useId)(),T=(0,a.useRef)(null),M=(0,a.useRef)(new Map),{roots:L,byId:S}=(0,a.useMemo)(()=>ee(x),[x]),[B,H]=(0,a.useState)(()=>Array.isArray(E)?E:[]),y=l!==void 0?Array.isArray(l)?l:[]:B,m=(0,a.useMemo)(()=>new Set(y.map(String)),[y]),[F,W]=(0,a.useState)(N),O=h!==void 0?h:F,[q,G]=(0,a.useState)(null),U=(0,a.useRef)(new Set),R=(0,a.useMemo)(()=>{let t=[],e=i=>{for(let n of i)t.push(n),n.kids&&m.has(n.id)&&e(n.kids)};return e(L),t},[L,m]),d=R.filter(t=>!t.node.disabled),k=(t,e)=>{if(m.has(t)===e)return;let i=e?[...y,t]:y.filter(n=>String(n)!==t);l===void 0&&H(i),w?.(i)},X=t=>{let e=t.filter(n=>!m.has(n));if(!e.length)return;let i=[...y,...e];l===void 0&&H(i),w?.(i)},C=t=>{t.node.disabled||(h===void 0&&W(t.id),z?.(t.id,t.node))},c=t=>{t&&M.current.get(t)?.focus()},J=(d.find(t=>t.id===q)??d.find(t=>t.id===O)??d[0])?.id;(0,a.useEffect)(()=>{let t=document.activeElement;if(!t||!T.current?.contains(t)||t.getAttribute("role")!=="treeitem")return;let e=t.dataset.id,i=new Set(R.map(n=>n.id));if(!(e&&i.has(e))){for(;e&&!i.has(e);)e=S.get(e)?.parent;e&&c(e)}},[R,S]);let Q=(0,a.useRef)({text:"",at:0}),Y=(t,e)=>{let i=Date.now(),n=Q.current;n.text=i-n.at>700?t:n.text+t,n.at=i;let u=n.text.toLocaleLowerCase(),f=[...u].every(r=>r===u[0]),b=f?u[0]:u,v=f?e+1:e;for(let r=0;r<d.length;r++){let _=d[(v+r+d.length)%d.length];if(String(_.node.label??"").trimStart().toLocaleLowerCase().startsWith(b))return c(_.id)}},Z=t=>{let e=t.target;if(e.getAttribute("role")!=="treeitem"||t.ctrlKey||t.metaKey||t.altKey)return;let i=S.get(e.dataset.id??"");if(!i)return;let n=d.indexOf(i),u=T.current?getComputedStyle(T.current).direction==="rtl":!1,f=u?"ArrowLeft":"ArrowRight",b=u?"ArrowRight":"ArrowLeft",v=i.kids!==null&&m.has(i.id),r=!0;switch(t.key){case"ArrowDown":c(d[n+1]?.id);break;case"ArrowUp":c(n>0?d[n-1].id:void 0);break;case"Home":c(d[0]?.id);break;case"End":c(d[d.length-1]?.id);break;case f:i.kids&&!i.node.disabled&&(v?c(i.kids.find(_=>!_.node.disabled)?.id):k(i.id,!0));break;case b:v?k(i.id,!1):c(i.parent??void 0);break;case"Enter":C(i),i.kids&&!i.node.disabled&&k(i.id,!v);break;case" ":C(i);break;case"*":{let _=i.parent?S.get(i.parent)?.kids??[]:L;X(_.filter(I=>I.kids&&!I.node.disabled).map(I=>I.id));break}default:t.key.length===1&&/\S/.test(t.key)?Y(t.key,n):r=!1}r&&t.preventDefault()},V=t=>t.map(e=>{let i=e.kids!==null,n=i&&m.has(e.id);n&&U.current.add(e.id);let u=!!e.node.disabled,f=`${K}-l${e.n}`,b=`${K}-m${e.n}`,v=n&&e.node.openIcon!=null?e.node.openIcon:e.node.icon;return(0,o.jsxs)("li",{ref:r=>{r?M.current.set(e.id,r):M.current.delete(e.id)},role:"treeitem",className:"ui-tv__item","data-id":e.id,"aria-level":e.depth+1,"aria-posinset":e.pos,"aria-setsize":e.size,"aria-expanded":i?n:void 0,"aria-selected":e.id===O,"aria-disabled":u||void 0,"aria-labelledby":f,"aria-describedby":e.node.meta!=null?b:void 0,tabIndex:e.id===J?0:-1,onFocus:r=>{r.target===r.currentTarget&&G(e.id)},children:[(0,o.jsxs)("div",{className:"ui-tv__row",style:{"--ui-tv-d":e.depth},onMouseDown:u?r=>r.preventDefault():void 0,onClick:()=>{u||(C(e),i&&k(e.id,!n))},children:[(0,o.jsx)("span",{className:"ui-tv__chev","aria-hidden":"true",onClick:i?r=>{r.stopPropagation(),u||k(e.id,!n)}:void 0,children:i&&(0,o.jsx)(te,{})}),v!=null&&(0,o.jsx)("span",{className:"ui-tv__icon","aria-hidden":"true",children:v}),(0,o.jsx)("span",{className:"ui-tv__label",id:f,dir:"auto",title:e.node.label,children:e.node.label}),e.node.meta!=null&&(0,o.jsx)("span",{className:"ui-tv__meta",id:b,dir:"auto",children:e.node.meta})]}),i&&(0,o.jsx)("div",{className:"ui-tv__fold","data-open":n||void 0,children:(0,o.jsx)("ul",{role:"group",className:"ui-tv__group",style:{"--ui-tv-d":e.depth+1},children:(n||U.current.has(e.id))&&(e.kids.length?V(e.kids):(0,o.jsx)("li",{role:"none",className:"ui-tv__empty",style:{"--ui-tv-d":e.depth+1},children:s}))})})]},e.id)});return(0,o.jsxs)("ul",{ref:T,role:"tree","aria-label":p,"aria-labelledby":A,className:["ui-tv",j].filter(Boolean).join(" "),"data-guides":g||void 0,onKeyDown:Z,children:[(0,o.jsx)("style",{href:"ui-tree-view",precedence:"default",children:ie}),V(L)]})}function ee(x){let l=new Map,E=0,w=(h,N,z)=>{let g=[];for(let s of Array.isArray(h)?h:[]){if(!s||s.id==null)continue;let p=String(s.id);if(l.has(p))continue;let A={node:s,id:p,n:E++,depth:N,parent:z,pos:0,size:0,kids:null};l.set(p,A),g.push(A)}return g.forEach((s,p)=>{s.pos=p+1,s.size=g.length,s.kids=Array.isArray(s.node.children)?w(s.node.children,N+1,s.id):null}),g};return{roots:w(x,0,null),byId:l}}var te=()=>(0,o.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,o.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),ie=`
/* Colors and motion as variables \u2013 override them on .ui-tv (see Theming in the docs) */
.ui-tv {
  --ui-tv-ink: var(--aui-ink, #171717);
  --ui-tv-text: var(--aui-ink, #262626);
  --ui-tv-icon: var(--aui-muted, #8f8f8f);
  --ui-tv-meta: var(--aui-muted, #8f8f8f);
  --ui-tv-faint: var(--aui-placeholder, #a3a3a3);
  --ui-tv-wash: #f4f4f5;
  --ui-tv-fill: #ededed;
  --ui-tv-guide: var(--aui-border, #ececec);
  --ui-tv-guide-on: #c8c8c8;
  --ui-tv-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tv-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Sizes: 32px rows, 18px per level */
  --ui-tv-h: 32px;
  --ui-tv-pad: 8px;
  --ui-tv-indent: 18px;
  --ui-tv-chev: 16px;
  --ui-tv-r: calc(var(--aui-radius-sm, 5px) + 3px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tv-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tv *, .ui-tv *::before, .ui-tv *::after { box-sizing: border-box; }
.ui-tv__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tv__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta \u2013 one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tv__row {
  display: flex;
  align-items: center;
  gap: 5px;
  height: var(--ui-tv-h);
  padding-inline: calc(var(--ui-tv-pad) + min(var(--ui-tv-d, 0) * var(--ui-tv-indent), 45%)) var(--ui-tv-pad);
  overflow: hidden;
  border-radius: var(--ui-tv-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tv__item[aria-selected="true"] > .ui-tv__row { background: var(--ui-tv-fill); color: var(--ui-tv-ink); }
.ui-tv__item[aria-selected="true"] > .ui-tv__row .ui-tv__label { font-weight: 500; }
@media (hover: hover) {
  .ui-tv__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tv__row:hover { background: var(--ui-tv-wash); }
  .ui-tv__row:hover .ui-tv__chev { color: var(--ui-tv-meta); }
}
.ui-tv__item[aria-disabled="true"] > .ui-tv__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it \u2013 never around the open branch below */
.ui-tv__item:focus { outline: none; }
.ui-tv__item:focus-visible > .ui-tv__row { outline: 2px solid var(--ui-tv-focus); outline-offset: -2px; }

.ui-tv__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tv-chev);
  height: var(--ui-tv-chev);
  color: var(--ui-tv-faint);
  transition: transform 200ms var(--ui-tv-ease), color 90ms ease;
}
.ui-tv__chev svg { display: block; width: 14px; height: 14px; }
.ui-tv__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tv__item[aria-expanded="true"] > .ui-tv__row > .ui-tv__chev { transform: rotate(90deg); }
.ui-tv__item[aria-expanded="true"] > .ui-tv__row > .ui-tv__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tv__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tv-icon); }
.ui-tv__icon svg, .ui-tv__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tv__item[aria-selected="true"] > .ui-tv__row .ui-tv__icon { color: var(--ui-tv-ink); }

/* Long names end in \u2026 \u2013 the full name on hover */
.ui-tv__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tv__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12.5px;
  line-height: 16px;
  color: var(--ui-tv-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tv__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tv-ease), visibility 0s linear 220ms;
}
.ui-tv__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tv-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron \u2013 darker where the selected row is */
.ui-tv[data-guides] .ui-tv__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tv-pad) + min((var(--ui-tv-d) - 1) * var(--ui-tv-indent), 45%) + var(--ui-tv-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tv-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tv[data-guides] .ui-tv__group:has(> .ui-tv__item[aria-selected="true"])::before { background: var(--ui-tv-guide-on); }

.ui-tv__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tv-h);
  padding-inline: calc(var(--ui-tv-pad) + min(var(--ui-tv-d, 0) * var(--ui-tv-indent), 45%) + var(--ui-tv-chev) + 5px) var(--ui-tv-pad);
  font-size: 12.5px;
  color: var(--ui-tv-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 40px tall */
@media (pointer: coarse) {
  .ui-tv { --ui-tv-h: 40px; --ui-tv-indent: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tv__row, .ui-tv__chev, .ui-tv__fold, .ui-tv__fold[data-open], .ui-tv[data-guides] .ui-tv__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tv {
  --ui-tv-ink: var(--aui-ink, #ededed);
  --ui-tv-text: var(--aui-ink, #e4e4e7);
  --ui-tv-icon: var(--aui-muted, #8b8b92);
  --ui-tv-meta: var(--aui-muted, #8b8b92);
  --ui-tv-faint: var(--aui-placeholder, #5c5c63);
  --ui-tv-wash: rgba(255, 255, 255, 0.05);
  --ui-tv-fill: #26262a;
  --ui-tv-guide: var(--aui-border, #2a2a2e);
  --ui-tv-guide-on: #4a4a50;
  --ui-tv-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;export{ne as TreeView};
