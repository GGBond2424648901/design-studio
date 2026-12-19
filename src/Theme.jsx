import React,{useEffect,useRef} from "react";
export default function Theme(){
 const b=useRef(null)
 useEffect(()=>{const refresh=()=>{const dark=document.documentElement.dataset.theme==='dark';const en=document.documentElement.lang==='en';const title=en?(dark?'Switch to light':'Switch to dark'):(dark?'切换到日间模式':'切换到暗色模式');b.current.title=title;b.current.setAttribute("aria-label",title)};refresh();window.addEventListener("studio-lang",refresh);window.addEventListener('studio-theme',refresh);return()=>{window.removeEventListener("studio-lang",refresh);window.removeEventListener("studio-theme",refresh)}},[])
 return <button type="button" data-mode-switch="" ref={b} onClick={e=>window.StudioTheme.toggle(e)}><svg viewBox="0 0 24 24" aria-hidden="true">
 <defs><mask id="daylight"><rect height="24" width="24" fill="white"/><circle className="shade" cx="15.1" cy="9.7" r="5.1" fill="black"/></mask></defs>
 <circle className="orbit" cx="12" cy="12" r="5.75" mask="url(#daylight)"/><path className="rays" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4"/></svg></button>
}
