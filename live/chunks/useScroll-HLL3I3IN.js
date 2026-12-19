import{d,n as a,q as h,s as l}from"./chunk-AKPWZAFQ.js";import{a as s}from"./chunk-7M5HGUKR.js";import{a as m}from"./chunk-MMHQBFXG.js";import{d as n}from"./chunk-EMBIDUMY.js";var i=n(m());var t=n(s()),g=(e,r)=>Math.round(d(e,r,Math.random())),f=()=>g(10,40),w=()=>g(20,100),u=Array.from(Array(40)).map(()=>Array.from(Array(f())).map(w)),o=({width:e})=>(0,t.jsx)("div",{className:"word",style:{width:e}}),b=({words:e})=>(0,t.jsx)("div",{className:"paragraph",children:e.map(r=>(0,t.jsx)(o,{width:r}))}),y=()=>(0,t.jsxs)("div",{className:"content-placeholder",children:[(0,t.jsxs)("div",{className:"header",children:[(0,t.jsx)(o,{width:75}),(0,t.jsx)(o,{width:245}),(0,t.jsx)(o,{width:120})]}),u.map(e=>(0,t.jsx)(b,{words:e}))]}),v=()=>{let[e,r]=(0,i.useState)(!1),p=(0,i.useRef)(null),{scrollYProgress:c}=h(p),x=l(c,{stiffness:100,damping:30,restDelta:.001,restSpeed:.001});return(0,t.jsxs)("div",{ref:p,style:{overflow:"scroll",height:"50vh",position:"absolute",top:0,left:0,right:0},children:[(0,t.jsx)(a.div,{style:{left:0,position:"fixed",width:"100%",height:10,background:"white",scaleX:x,transformOrigin:"0% 0%"}}),(0,t.jsx)(y,{}),(0,t.jsxs)("svg",{className:"progress-icon",viewBox:"0 0 60 60",children:[(0,t.jsx)(a.path,{fill:"none",strokeWidth:"5",stroke:"white",strokeDasharray:"0px 10000px",d:"M 0, 20 a 20, 20 0 1,0 40,0 a 20, 20 0 1,0 -40,0",style:{rotate:90,translateX:5,translateY:5,scaleX:-1}}),(0,t.jsx)(a.path,{fill:"none",strokeWidth:"5",stroke:"white",d:"M14,26 L 22,33 L 35,16",initial:!1,strokeDasharray:"0px 10000px",animate:{pathLength:e?1:0}})]})]})},N=()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{children:`body {
  background: #7700ff;
  background-repeat: no-repeat;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}

.refresh {
  padding: 10px;
  position: absolute;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 10px;
  width: 20px;
  height: 20px;
  top: 10px;
  right: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.content-placeholder {
  max-width: 600px;
  margin-top: 100px;
  margin-bottom: 200px;
  padding: 20px;
}

.header {
  width: 100%;
  margin-bottom: 50px;
}

.header .word {
  height: 50px;
  margin-right: 12px;
}

.word {
  height: 18px;
  background: white;
  border-radius: 10px;
  display: inline-block;
  margin-bottom: 8px;
  margin-right: 8px;
  background: white;
  border-radius: 10px;
  display: inline-block;
}

.paragraph {
  margin-bottom: 40px;
}

.progress-icon {
  position: fixed;
  top: 20px;
  left: 20px;
  width: 120px;
  height: 120px;
}

@media (max-width: 600px) {
  .content-placeholder {
    padding-left: 80px;
  }

  .progress-icon {
    width: 70px;
    height: 70px;
    left: 10px;
    top: 10px;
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
}
`}),(0,t.jsx)("div",{className:"example-container",children:(0,t.jsx)(v,{})})]});export{N as App,y as ContentPlaceholder,v as Example};
