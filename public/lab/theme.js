// Synchronous first paint, shared by Studio and its same-origin tools.
(()=>{
 const root=document.documentElement, storageKey="design-studio.theme";
 if(parent!==window && new URLSearchParams(location.search).has("embedded"))root.classList.add("embedded10")
 if(root.classList.contains("embedded10"))addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&!document.querySelector("dialog[open]")){e.preventDefault();parent.postMessage({type:"studio-search"},location.origin)}})

 // Only allow the embedding tab to restore its own short-lived sign-in draft.
 window.takeStudioDraft=()=>{
   if(parent===window)return
   try{
    const key='ds-lab-return',entry=JSON.parse(sessionStorage.getItem(key))
    if(!entry||entry.route!==parent.location.hash)return
    sessionStorage.removeItem(key)
    if(Number.isFinite(entry.expires)&&entry.expires>Date.now())return entry.draft
   }catch{}
 }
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
   const point=evt?.detail?evt:box?{detail:1,clientX:box.x+box.width/2,clientY:box.y+box.height/2}:null
   const {x,y,radius}=(window.DSMaterial?.circle||function(p,b,w,h){const x=p?.clientX??w/2,y=p?.clientY??h/2;return {x,y,radius:Math.ceil(Math.hypot(Math.max(x,w-x),Math.max(y,h-y)))+2}})(point,{left:0,top:0,width:innerWidth,height:innerHeight},innerWidth,innerHeight)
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
