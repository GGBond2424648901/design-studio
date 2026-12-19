// Synchronous first paint, shared by Studio and its same-origin tools.
(()=>{
 const root=document.documentElement, storageKey="design-studio.theme";
 let active,epoch=0;
 const read=()=>{try{return localStorage.getItem(storageKey)==="light"?"light":"dark"}catch{return "dark"}}
 function sync(theme){
   root.dataset.theme=theme;
   root.style.colorScheme=theme;
   const dark=theme==="dark"
   root.style.backgroundColor=dark?"#0d0e13":"#f8f8fc";
   document.querySelectorAll("iframe.lab").forEach(f=>{try{f.contentWindow?.StudioTheme?.sync(theme)}catch{}})
   for(const button of document.querySelectorAll("[data-mode-switch]")){
     const title=document.documentElement.lang==="en"?(dark?"Switch to light":"Switch to dark"):(dark?"切换到日间模式":"切换到暗色模式")
     button.setAttribute('aria-label',title);button.title=title
   }
   dispatchEvent(new CustomEvent("studio-theme",{detail:theme}))
 }
 let initial=read()
 try{if(window!==parent&&parent.StudioTheme)initial=parent.document.documentElement.dataset.theme}catch{}
 sync(initial)
 let desired=initial
 function toggle(evt){
   const box=evt?.currentTarget?.getBoundingClientRect?.();
   const x=evt?.detail?evt.clientX:box?box.x+box.width/2:innerWidth/2,
         y=evt?.detail?evt.clientY:box?box.y+box.height/2:innerHeight/2;
   const radius=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+2;
   const id=++epoch; desired=desired==="dark"?"light":"dark"
   active?.skipTransition?.()
   const apply=()=>{if(id!==epoch)return
     try{localStorage.setItem(storageKey,desired)}catch{}
     sync(desired)
   }
   root.classList.remove("changing-theme");
   if(!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches){apply();return}
   root.style.setProperty("--reveal-at",x+"px "+y+"px");root.style.setProperty("--reveal-edge",radius+"px");
   root.classList.add("changing-theme")
   try{
     const run=active=document.startViewTransition(apply)
     run.ready.catch(()=>{})
     run.finished.catch(apply).finally(()=>{if(epoch===id){active=null;root.classList.remove("changing-theme")}})
   }catch{apply();root.classList.remove("changing-theme")}
 }
 addEventListener('storage',e=>{if(e.key===storageKey||!e.key){++epoch;active?.skipTransition?.();root.classList.remove("changing-theme");desired=read();sync(desired)}})
 window.StudioTheme={toggle,sync:theme=>{desired=theme;sync(theme)}}
 addEventListener("DOMContentLoaded",()=>{sync(desired);document.querySelectorAll("[data-standalone-toggle]").forEach(b=>{b.hidden=window!==parent;b.onclick=toggle})})
})()
