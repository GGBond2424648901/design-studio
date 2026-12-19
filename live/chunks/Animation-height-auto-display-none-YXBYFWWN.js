import{d,n as o}from"./chunk-AKPWZAFQ.js";import{a as p}from"./chunk-7M5HGUKR.js";import{a as c}from"./chunk-MMHQBFXG.js";import{d as i}from"./chunk-EMBIDUMY.js";var s=i(c());var a=i(p()),m=({i:e,expanded:t,setExpanded:n})=>{let r=e===t;return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(o.header,{initial:!1,animate:{backgroundColor:r?"#FF0088":"#0055FF"},onClick:()=>n(r?!1:e)}),(0,a.jsx)(o.section,{initial:"collapsed",animate:r?"open":"collapsed",variants:{open:{display:"block",opacity:1,height:"auto"},collapsed:{opacity:0,height:0,transitionEnd:{display:"none"}}},transition:{duration:.8,ease:[.04,.62,.23,.98]},children:(0,a.jsx)(y,{})})]})},w=()=>{let[e,t]=(0,s.useState)(0);return(0,a.jsxs)("div",{className:"example-container",children:[[0,1,2,3].map(n=>(0,a.jsx)(m,{i:n,expanded:e,setExpanded:t})),(0,a.jsx)("style",{children:g})]})},g=`body {
  background-repeat: no-repeat;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
}

.example-container {
  width: 320px;
  padding: 20px;
}

.content-placeholder {
  padding: 20px;
  transform-origin: top center;
}

header {
  background: #0055ff;
  border-radius: 10px;
  color: white;
  cursor: pointer;
  height: 40px;
  margin-bottom: 20px;
}

.word {
  height: 18px;
  border-radius: 10px;
  display: inline-block;
  margin-bottom: 8px;
  margin-right: 8px;
  background: #0055ff;
  border-radius: 10px;
  display: inline-block;
}

.paragraph {
  margin-bottom: 20px;
}

section {
  overflow: hidden;
}

@media (max-width: 600px) {
  .content-placeholder {
    padding-left: 20px;
  }

  .header .word {
    height: 30px;
  }

  .word {
    height: 14px;
    margin-bottom: 5px;
    margin-right: 5px;
  }

  .paragraph {
    margin-bottom: 20px;
  }
}`,l=(e,t)=>Math.round(d(e,t,Math.random())),h=()=>l(5,20),x=()=>l(20,100),f=Array(3).fill(1).map(()=>Array(h()).fill(1).map(x)),b=({width:e})=>(0,a.jsx)("div",{className:"word",style:{width:e}}),u=({words:e})=>(0,a.jsx)("div",{className:"paragraph",children:e.map(t=>(0,a.jsx)(b,{width:t}))}),y=()=>(0,a.jsx)(o.div,{variants:{collapsed:{scale:.8},open:{scale:1}},transition:{duration:.8},className:"content-placeholder",children:f.map(e=>(0,a.jsx)(u,{words:e}))});export{w as App,y as ContentPlaceholder,b as Word};
