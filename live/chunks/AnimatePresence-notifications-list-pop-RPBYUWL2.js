import{i as s,n as c}from"./chunk-AKPWZAFQ.js";import{a as l}from"./chunk-7M5HGUKR.js";import{a as x}from"./chunk-MMHQBFXG.js";import{d}from"./chunk-EMBIDUMY.js";var r=d(x());var e=d(l()),m=(0,r.forwardRef)(function({id:t,notifications:i,setNotifications:n,style:o},a){return(0,e.jsx)(c.li,{id:t,layout:!0,drag:"x",ref:a,dragConstraints:{left:0,right:0},initial:{opacity:0,y:50,scale:0},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,scale:.5,transition:{duration:.2}},onDrag:(y,{offset:u})=>{u.x>50&&n(p(i,t))},onClick:()=>n(p(i,t)),style:o})}),w=()=>{let[t,i]=(0,r.useState)([0]);return(0,e.jsxs)("div",{className:"container",children:[(0,e.jsx)("ul",{children:(0,e.jsx)(s,{mode:"popLayout",initial:!1,children:t.map(n=>(0,e.jsx)(m,{id:n,notifications:t,setNotifications:i},n))})}),(0,e.jsx)("button",{onClick:()=>i(g(t)),children:"+"}),(0,e.jsx)("style",{children:b})]})},p=(t,i)=>{let n=t.findIndex(a=>a===i),o=[...t];return o.splice(n,1),o},f=0,g=t=>(f++,[...t,f]),b=`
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
  `;export{w as App};
