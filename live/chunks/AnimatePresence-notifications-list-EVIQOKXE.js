import{i as d,n as s}from"./chunk-AKPWZAFQ.js";import{a as l}from"./chunk-7M5HGUKR.js";import{a as x}from"./chunk-MMHQBFXG.js";import{d as a}from"./chunk-EMBIDUMY.js";var u=a(x());var i=a(l());function f({id:t,notifications:e,setNotifications:n}){return(0,i.jsx)(s.li,{id:t,layout:!0,drag:"x",dragConstraints:{left:0,right:0},initial:{opacity:0,y:50,scale:0},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,scale:.5,transition:{duration:.2}},onDrag:(o,{offset:r})=>{r.x>50&&n(c(e,t))},onClick:()=>n(c(e,t))})}var h=()=>{let[t,e]=(0,u.useState)([0]);return(0,i.jsxs)("div",{className:"container",children:[(0,i.jsx)("ul",{children:(0,i.jsx)(d,{initial:!1,children:t.map(n=>(0,i.jsx)(f,{id:n,notifications:t,setNotifications:e},n))})}),(0,i.jsx)("button",{onClick:()=>e(m(t)),children:"+"}),(0,i.jsx)("style",{children:g})]})},c=(t,e)=>{let n=t.findIndex(r=>r===e),o=[...t];return o.splice(n,1),o},p=0,m=t=>(p++,[...t,p]),g=`
body {
    width: 100vw;
    height: 100vh;
    background: linear-gradient(180deg, #ff008c 0%, rgb(211, 9, 225) 100%);
    overflow: hidden;
    padding: 0;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  * {
    box-sizing: border-box;
  }
  
  .container {
    display: flex;
    width: 100vw;
    height: 100vh;
    flex-direction: column;
  }

  button {
      position: fixed;
      bottom: 10px;
      left: 10px;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      border: none;
      background: white;
      font-size: 48px;
  }
  
  ul,
  li {
    padding: 0;
    margin: 0;
  }
  
  ul {
    position: fixed;
    bottom: 0;
    right: 0;
    top: 0;
    display: flex;
    flex-direction: column;
    list-style: none;
    justify-content: flex-end;
  }
  
  li {
    width: 300px;
    background: white;
    margin: 10px;
    flex: 0 0 100px;
    border-radius: 20px;
  }
  `;export{h as App};
