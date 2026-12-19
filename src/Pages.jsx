import React,{useState,useEffect,useRef} from "react"
import {ArrowUpRight,Bookmark,Code2,X,RotateCw,ArrowLeft,ArrowRight,Download} from "lucide-react"
import Theme from "./Theme"
import Hero,{Btn} from "./Hero"
import {usePageHidden,useReduced} from "./Motion"
import "./studio.css"
import "./movement.css"
import "./six.css"
import "./day.css"
import "./seven.css"
import "./pages.css"
const Workshop=React.lazy(()=>import("./Workshop"))
const repo="https://github.com/GGBond2424648901/design-studio"
const works=[
 ["forma","Forma.","建筑设计","官网设计"],
 ["quantix","Quantix","金融分析","产品系统"],
 ["helix","Helix Form","流动金属","3D 交互"],
 ["sonic","Sonic","音响设备","电商零售"],
 ["lumen","Lumen AI","灵感生成","AI 产品"]
].map(([id,title,note,category])=>({id,title,note,category,previewReady:true}))
const index=Object.fromEntries(works.map(w=>[w.id,w]))
const navigation={home:"发现",lab:"动效实验室",workshop:"设计工坊",saved:"收藏",skills:"Skill"}
const current=()=>location.hash.slice(1)||"home"
function Item({w,ctx}){
 const [active,set]=useState(false),reduced=useReduced()
 return <article className="pageCard">
 <button onClick={()=>ctx.view(w)} onPointerEnter={()=>set(true)} onPointerLeave={()=>set(false)} onFocus={()=>set(true)} onBlur={()=>set(false)}>
 <div><img width="640" height="360" src={"./gallery/"+w.id+".webp"} alt=""/>
 {active&&!reduced&&!ctx.paused&&<video src={"./reels/"+w.id+".mp4"} autoPlay loop playsInline muted/>}</div>
 <b>{w.title} <ArrowUpRight size={17}/></b><span>{w.category}　/　{w.note}</span></button>
 <Btn name={ctx.likes.includes(w.id)?"取消收藏":"加入收藏"} active={ctx.likes.includes(w.id)} icon={Bookmark} onClick={()=>ctx.like(w)}/>
 </article>
}
function Viewer({w,close,view}){
 const box=useRef(null),[count,reload]=useState(0)
 useEffect(()=>{const el=box.current;el.showModal();const esc=e=>{if(e.key==="Escape")close()};window.addEventListener("keydown",esc);return()=>{el.close();window.removeEventListener("keydown",esc)}},[])
 const move=d=>view(works[(works.indexOf(w)+works.length+d)%works.length])
 return <dialog className="pageViewer" aria-label={w.title} ref={box} onCancel={e=>{e.preventDefault();close()}}>
 <div><b>{w.title}</b><Btn icon={ArrowLeft} name="上一件" onClick={()=>move(-1)}/><Btn icon={ArrowRight} name="下一件" onClick={()=>move(1)}/><Btn icon={RotateCw} name="重新载入" onClick={()=>reload(count+1)}/>
 <a href={repo+"/blob/main/src/"+(w.id==="helix"?"Helix":"Demos")+".jsx"} target="_blank" rel="noreferrer">源码 ↗</a>
 <Btn icon={X} name="关闭作品" onClick={close}/></div>
 <iframe key={w.id+count} title={w.title} src={"./?demo="+w.id} onLoad={e=>e.currentTarget.contentWindow.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}/>
 <footer>Design Studio　<a href="./" target="_blank">源站 ↗</a>　<a href={"./?demo="+w.id} target="_blank">参考链接 ↗</a>　<a href={repo+"/blob/main/NOTICE.md"} target="_blank">代码 MIT · 媒体单列 ↗</a></footer></dialog>
}
function Skills(){
 return <><h1>设计师 Skill</h1><div className="pageGrid sevenSkills">
 {[["design-studio","全领域设计师","7.0","从产品简报、设计规范到界面实现，查阅来源并逐页复核。"],["ui-motion-designer","UI 动效设计师","3.0","调试过渡与弹簧曲线，检查动态反馈。内含独立动效实验室。"]].map(([slug,name,v,desc])=><article key={slug}>
 <small>SKILL　/　{v}</small><h2>{name}</h2><p>{desc}</p><code>${slug}</code><div>
 <a href={repo+"/raw/main/skill/"+slug+".zip"}><Download size={16}/>下载 ZIP</a><a href={repo+"/tree/main/skill/"+slug}><Code2 size={16}/>查看源码</a></div>
 </article>)}</div><p>解压到 Codex 的 skills 目录，开启新会话后输入对应的 $ 名称和任务。参考资料仅包含出处和方法。</p></>
}
export default function Pages(){
 const [page,go]=useState(current),[shown,view]=useState(null)
 const [likes,save]=useState(()=>{try{const ids=JSON.parse(localStorage.getItem("ds-demo-saved")||"[]");return works.filter(w=>ids.includes(w.id)).map(w=>w.id)}catch{return []}})
 const hidden=usePageHidden()
 const home=!Object.hasOwn(navigation,page)||page==="home",saved=page==="saved"
 const ctx={index,likes,view,paused:hidden||!!shown,like(w){const n=likes.includes(w.id)?likes.filter(k=>k!==w.id):[...likes,w.id];save(n);try{localStorage.setItem("ds-demo-saved",JSON.stringify(n))}catch{}}}
 useEffect(()=>{const change=()=>{go(current());view(null);scrollTo(0,0)};addEventListener("hashchange",change);return()=>removeEventListener("hashchange",change)},[])
 return <>
 <header className="pagesHead">
 <a className="wordmark" href="#home" onClick={()=>scrollTo(0,0)}><svg viewBox="0 0 42 27" width="36" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M1 0 21 10v7L1 27zm5 8v11l10-5.5z"/><path d="M22 8 33 1h8l-13 9 12 6v4l-10 6H18l13-7-9-5z"/></svg>Design Studio <b className="version6">7.0</b></a>
 <nav>{Object.entries(navigation).map(([id,t])=><a key={id} className={page===id?"current":""} href={"#"+id}>{t}{id==="saved"&&likes.length>0?" "+likes.length:""}</a>)}</nav>
 <div className="right"><Theme/><a href={repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a></div>
 </header>
 {home&&<Hero ctx={ctx} paused={ctx.paused}/>}
 {page==="lab"?<iframe className="lab" title="Motion Playground 3.0" src="./lab/index.html"/>:<main className="pagesMain">
 {page==="workshop"?<><h1>设计工坊</h1><React.Suspense fallback={<p>正在载入设计工具…</p>}><Workshop offline/></React.Suspense></>:page==="skills"?<Skills/>:<>
 <div className="pageTitle"><h2>{saved?'我的收藏':'精选作品'}</h2><a href="#workshop">探索设计工坊 <ArrowUpRight size={17}/></a></div>
 <div className="pageGrid">{works.filter(w=>!saved||likes.includes(w.id)).map(w=><Item key={w.id} {...{ctx,w}}/>)}</div>
 {saved&&!likes.length&&<p>点击作品旁的书签即可收藏，记录保存在当前浏览器。<a href="#home">浏览作品 ↗</a></p>}</>}
 <footer><span>Design Studio　/　交互展示版</span><a href={repo+"/blob/main/NOTICE.md"}>署名与许可 ↗</a><a href="./third-party.txt">依赖声明 ↗</a><a href={repo+"#readme"}>本地运行完整版 ↗</a></footer></main>}
 {shown&&<Viewer w={shown} view={view} close={()=>view(null)}/>}
 </>
}
