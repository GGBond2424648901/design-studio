import {usePresets} from "./PresetCenter"
import Spotlight from "./Spotlight"
import React,{useState,useEffect,useMemo,useRef} from "react"
import {LayoutGrid,ArrowUpRight,Bookmark,Search,X,ChevronDown,UserRound,ShieldCheck,SlidersHorizontal,ArrowRight,ArrowUp,Play,Pause} from "lucide-react"
import Theme from "./Theme"
import Lab,{useRail} from "./Lab"
import Hero,{Btn} from "./Hero"
import {useReduced,usePageHidden,useVisible} from "./Motion"
import {useEnglish,Language,tx} from "./locale"
import {db,repo,oauthReturn,consumeReturnRoute,readPublications,useCloud,mainUrl,persist,stored} from "./cloud8"
import {Admin,Member,SignIn} from "./Account8"
import {Viewer,Art,label,titleFor} from "./Viewer8"
import Skills from "./Skills8"
import "./studio.css"
import "./movement.css"
import "./six.css"
import "./day.css"
import "./seven.css"
import "./pages.css"
import "./studio8.css";
import "./studio10.css";
import "./studio11.css";
const Workshop=React.lazy(()=>import("./Atelier"))
const navigation={home:"发现",collection:"作品库",lab:"动效实验室",workshop:"设计工坊",skills:"Skill"}
const current=()=>location.hash.slice(1)||'home'
const promote="forma p2-satnaing--shadcn-admin paper-gemsmoke p2-html5up--forty seven-email-draft sonic p2-html5up--landed v-board-data-grid paper-meshgradient v-bencho-huddle quantix motion-0 helix v-motion-animatepresence-notifications-list-pop p2-html5up--alpha lumen ds4-hyper-ctas-5".split(' ')
function curate(rows){
 const map=new Map(rows.map(w=>[w.id,w]))
 const first=promote.map(k=>map.get(k)).filter(w=>w&&w.level!=='reference')
 const groups=[...rows.reduce((map,w)=>{if(w.level!=='reference'&&!first.includes(w)){if(!map.has(w.origin))map.set(w.origin,[]);map.get(w.origin).push(w)}return map},new Map()).values()]
 while(groups.some(g=>g.length))for(const g of groups)if(g.length)first.push(g.shift())
 return first.concat(rows.filter(w=>w.level==='reference'))
}
function Item({w,ctx,i}){
 const [hover,set]=useState(false),low=useReduced(),r=useRef(null),visible=useVisible(r)
 const saved=ctx.likes.includes(w.id),go=visible&&!ctx.paused&&!low&&(hover||i<8)
 const ref=w.level==='reference'
 const scroll=w.clip?.endsWith('webp')
 return <article className="pageCard" ref={r}>
 <button onClick={()=>ctx.view(w)} onPointerEnter={()=>set(true)} onPointerLeave={()=>set(false)} onFocus={()=>set(true)} onBlur={()=>set(false)}>
 <div className={'image8 '+(scroll&&go?'scrolling8':'')}>
 {w.params?<Art w={w} small paused={!go}/>:w.cover&&!ref?<><img src={'./'+(go&&scroll?w.clip:w.cover)} loading={i>7?"lazy":"eager"} alt=""/>
 {go&&w.clip&&!scroll&&<video autoPlay loop playsInline muted src={'./'+w.clip}/>}</>:<span className="ref8">{w.origin||w.author}<small>{new URL(w.site).hostname.replace(/^www\./,'')}</small></span>}
 <small className="pill8">{label(w,ctx.l)}</small></div>
 <b>{titleFor(w,ctx.en)} <ArrowUpRight size={15}/></b><span>{tx(w.category)}　/　{w.origin||w.author}</span></button>
 <button className="pin9" data-ds="float" title={ctx.l("加入情绪板","Add to moodboard")} aria-label={ctx.l("加入情绪板","Pin to board")+" · "+w.title} onClick={()=>{try{sessionStorage.setItem("ds9-pin",w.id);location.hash="workshop"}catch{ctx.notify(ctx.l("请允许本地存储","Enable browser storage"))}}}><LayoutGrid size={16}/><span>{ctx.l("加入情绪板","Moodboard")}</span></button>
 <Btn name={tx(saved?"取消收藏":"收藏")+" · "+titleFor(w,ctx.en)} active={saved} icon={Bookmark} onClick={()=>ctx.cloud.toggle(w.id)}/>
 </article>
}
export default function Pages(){
 const navRail=useRail(),catsRail=useRail()
 const en=useEnglish(),l=(zh,eng)=>en?eng:zh,hidden=usePageHidden()
 const [route,go]=useState(current),[loading,L]=useState(true),[list,set]=useState([]),[rules,R]=useState([]),[guest,signin]=useState(false),[message,tell]=useState(''),timer=useRef()
 function notify(text){tell(text);clearTimeout(timer.current);timer.current=setTimeout(()=>tell(''),3100)}
 const cloud=useCloud(notify,en)
 const shelf=usePresets(db,cloud.user?.id)
 const handled=useRef(false),[authError,authMessage]=useState("")
 const [keyword,Q]=useState(""),[limit,N]=useState(28),[level,F]=useState(""),[cat,C]=useState(""),[board,B]=useState(""),[extra,E]=useState(false),[paused,P]=useState(()=>stored("ds-stop",false)),[filter,A]=useState(""),[origin,O]=useState("")
 const [spot,spotlight]=useState(false)
 const [scope,S]=useState('home'),[error,err]=useState(''),search=useRef()
 const id=route.startsWith("work/")?route.slice(5):"",page=(id?scope:route).split('/')[0]
 const gate=async()=>{if(cloud.user)return true;signin(true);return false}
 const refresh=async()=>{const rows=await readPublications();R(rows);return rows}
 useEffect(()=>{
  let alive=true
  fetch('./catalog.json').then(r=>{if(!r.ok)throw Error("Catalog "+r.status);return r.json()}).then(entries=>{if(alive)set(entries)}).catch(e=>err(e.message)).finally(()=>L(false))
  refresh().catch(()=>{notify(l('云服务暂时不可用','Cloud service temporarily unavailable'))})
  const handle=()=>{go(current());if(!current().startsWith('work/')){if(!location.hash&&location.search.includes('code='))return;if(!history.state?.dsBack)scrollTo(0,0)}}
  const onKey=e=>{if(!document.querySelector('dialog[open]')&&((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!/INPUT|TEXTAREA/.test(e.target.tagName)))){e.preventDefault();spotlight(true)}}
  const onLab=async e=>{if(e.origin!==location.origin||e.source!==document.querySelector("iframe.lab")?.contentWindow||e.data?.type!=="lab-auth")return
    e.source.postMessage({type:"lab-access",ok:await gate()},location.origin)}
  const checkTab=()=>{if(!document.hidden)refresh().catch(()=>{})}
  document.addEventListener("visibilitychange",checkTab);addEventListener("hashchange",handle);addEventListener('keydown',onKey);addEventListener('message',onLab)
  return()=>{alive=false;removeEventListener('hashchange',handle);removeEventListener("message",onLab);removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',checkTab)}
 },[cloud.user?.id])
 useEffect(()=>{if(!id)S(route)},[route])
 useEffect(()=>{
  if(!cloud.ready)return
  if(cloud.user)signin(false)
  if(!oauthReturn||handled.current||route==='reset'||location.hash==='#reset')return
  handled.current=true
  const target=consumeReturnRoute()
  const clean=new URL(location.href)
  for(const field of ['code','error','error_code','error_description','error_uri','state'])clean.searchParams.delete(field)
  clean.hash=target
  history.replaceState({},'',clean)
  go(current())
  if(oauthReturn!=='code'||!cloud.user){
   const msg=oauthReturn==='cancelled'?l('你已取消授权，可以重新登录。','Sign-in was cancelled. You can try again.'):l('登录未完成，链接可能已失效。请在此页面重新登录。','Sign-in did not finish. The link may have expired. Try again in this tab.')
   if(cloud.user)notify(msg)
   else{authMessage(msg);signin(true)}
  }
 },[cloud.ready,cloud.user?.id])
 useEffect(()=>{if(route==='reset')signin(true)},[route])
 useEffect(()=>{N(28)},[keyword,cat,level,filter,origin,board,page])
 useEffect(()=>{document.title=tx(navigation[page]||({admin:'发布管理',saved:'我的收藏',account:'用户中心'}[page])||'Design Studio')+' · Design Studio 12.0'},[page,en])
 const all=useMemo(()=>{const m=new Map(rules.map(x=>[x.work_id,x]));return list.map(w=>({...w,state:m.get(w.id)?.state||'published'}))},[list,rules])
 const collection=useMemo(()=>curate(all.filter(w=>w.state!=='hidden').map(w=>w.state==='reference'?{...w,level:'reference',play:null,clip:null,cover:null,params:null,source:false}:w)),[all])
 const index=useMemo(()=>Object.fromEntries(collection.map(w=>[w.id,{...w,previewReady:w.level==="live"}])),[collection])
 const home=page==='home',saved=page==='saved',saves=new Set(cloud.saved.filter(x=>x.board===board).map(x=>x.work_id))
 const matches=collection.filter(w=>(!saved||saves.has(w.id))&&(!cat||cat===w.category)&&(!origin||origin===w.origin)&&(!filter||w.license.startsWith(filter)||filter==='code'&&w.source)&&(!level||w.level===level))
 const terms=keyword.trim().toLowerCase().split(/\s+/)
 const results=keyword?matches.filter(w=>{let hay=[w.id,w.title,w.author,w.origin,w.category,tx(w.category),w.kind,w.license].join(" ").toLowerCase();return terms.every(t=>hay.includes(t))}):matches
 const reset=()=>{Q('');F('');C('');A('');O('');B('')}
 function view(w,replace=false){
  if(!id)history.replaceState({...history.state,dsBack:true},'')
  const next='#work/'+w.id
  if(replace){history.replaceState({...history.state,dsViewer:true},'',next);go(current())}
  else{history.pushState({dsViewer:true},'',next);go(current())}
 }
 function close(){if(history.state?.dsViewer)history.back();else{history.replaceState({},'','#'+scope);go(scope)}}
 const shown=index[id]
 const ctx={shelf,l,en,message,authError,cloud,notify,all,collection,refresh,results,index,view,close,login:()=>signin(true),likes:cloud.likes,like:w=>cloud.toggle(w.id),paused:spot||paused||hidden||guest||!!id}
 const linkSelect=(event)=>{reset();if(current()===event.currentTarget.hash.slice(1))scrollTo(0,0)}
 return <>
 {home&&<button className="skip92" onClick={()=>{const e=document.querySelector(".pagesMain");e?.focus({preventScroll:true});e?.scrollIntoView()}}>{tx("跳到作品")}</button>}
 <header className="pagesHead">
 <a className="wordmark" aria-label={l("Design Studio 首页","Design Studio home")} href="#home" onClick={linkSelect}><svg viewBox="0 0 42 27" width="36" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M1 0 21 10v7L1 27zm5 8v11l10-5.5z"/><path d="M22 8 33 1h8l-13 9 12 6v4l-10 6H18l13-7-9-5z"/></svg>Design Studio <b className="version6">12.0</b></a>
 <nav data-ds="rail" ref={navRail}>{Object.entries(navigation).map(([key,t])=><a key={key} aria-current={page===key?"page":undefined} className={page===key?"current":""} href={"#"+key} onClick={linkSelect}>{tx(t)}</a>)}</nav>
 <div className="right"><button aria-keyshortcuts="Control+k Meta+k" aria-label={tx('搜索作品')} onClick={()=>{spotlight(true)}}><Search size={18}/><span className="key10">Ctrl K</span></button>
 <a href="#saved" className="save8" aria-label={tx("我的收藏")} onClick={linkSelect}><Bookmark size={18} fill={saved?'currentColor':'none'}/></a>
 <Language/><Theme/>
 {cloud.admin&&<a href="#admin" aria-label={l('发布管理','Publishing')}><ShieldCheck size={18}/></a>}
 {cloud.user?<a className="join8" href="#account" aria-label={l('用户中心','Account')}><UserRound size={16}/><span className="accountName">{(cloud.profile.display_name||cloud.user.email||'User').split('@')[0].slice(0,10)}</span></a>:<button className="join8" onClick={ctx.login}><UserRound size={16}/>{l('登录','Sign in')}</button>}</div></header>
 {home&&collection.length>0&&<Hero studioHref="#workshop/proposals" ctx={ctx} paused={ctx.paused}/>}
 {page==='lab'?cloud.ready&&<Lab shelf={shelf} onSearch={()=>spotlight(true)} online gate={gate} paused={spot||guest||hidden}/>:<main tabIndex={-1} className="pagesMain">
 {page==="workshop"?<><React.Suspense fallback={<p>Design Studio…</p>}><Workshop offline client={db} gate={gate} ctx={ctx} items={collection}/></React.Suspense></>:page==="skills"?<Skills ctx={ctx}/>:page==='account'||page==='reset'?<Member ctx={ctx}/>:page==='admin'?<Admin ctx={ctx}/>:<>
 <div className="pageTitle">{!home&&<h1 className="sr92">{saved?tx("我的收藏"):tx("作品库")}</h1>}<h2>{saved?tx("我的收藏"):home?tx("精选作品"):tx("作品库")} <small key={results.length} className="count93">{results.length.toLocaleString('en-US')}</small></h2>
 <div className="actions8"><label className="query8" data-ds="search"><Search size={16}/><input type="search" autoComplete="off" aria-keyshortcuts="Control+k Meta+k" aria-label={tx("搜索作品")} value={keyword} onChange={e=>Q(e.target.value)} ref={search} placeholder={tx("搜索作品")} title={l("按名称、作者或来源搜索","Search work, creator or site")}/></label>
 <button aria-label={paused?l("播放动态预览","Play"):l("暂停动态预览","Pause")} aria-pressed={paused} onClick={()=>{P(!paused);persist("ds-stop",!paused)}}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>
 <button aria-expanded={extra} aria-pressed={extra} onClick={()=>E(!extra)}><SlidersHorizontal size={16}/>{l("筛选","Filter")}</button></div></div>
 {saved&&<div className="tabs8">{['',...new Set(cloud.saved.map(x=>x.board).filter(Boolean))].map(x=><button key={x} aria-pressed={board===x} onClick={()=>B(x)}>{x||tx('我的收藏')}</button>)}{!cloud.user&&<button onClick={ctx.login}>{l("登录同步收藏","Sign in to sync")}</button>}</div>}
 <div className="tabs8 cats8" ref={catsRail} data-ds="rail">{['',...new Set(collection.map(w=>w.category))].map(x=><button key={x} aria-pressed={cat===x} onClick={e=>{C(x);e.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"})}}>{tx(x||"全部")}</button>)}</div>
 {extra&&<div className="tabs8 facets8">
 <select aria-label={l("形式","Format")} value={level} onChange={e=>F(e.target.value)}><option value="">{l('全部形式','All formats')}</option>{['live','reel','scroll','reference'].map(x=><option key={x} value={x}>{label({level:x},l)} · {collection.filter(w=>w.level===x).length}</option>)}</select>
 <select aria-label={l("来源","Source")} value={origin} onChange={e=>O(e.target.value)}><option value="">{l("全部来源","All sources")}</option>{[...new Set(collection.map(w=>w.origin))].sort().map(x=><option key={x}>{x}</option>)}</select>
 <select aria-label={l("许可","License")} value={filter} onChange={e=>A(e.target.value)}><option value="">{l("全部许可","All licenses")}</option><option value="code">{l('提供源码','Code available')}</option>{['MIT','Apache','CC BY','BSD'].map(x=><option key={x}>{x}</option>)}</select>
 <button onClick={reset}>{l('清空条件','Clear filters')}</button></div>}
 {!loading&&!!results.length&&<div className="pageGrid">{results.slice(0,limit).map((w,i)=><Item key={w.id} {...{w,ctx,i}}/>)}</div>}
 {!results.length&&<div className="empty8" role="status">{loading?l('载入作品…','Loading…'):error||l("没有符合条件的作品","No matching works")} <button onClick={reset}>{l("清空条件","Reset")}</button></div>}
 {limit<results.length&&<button className="more8" onClick={()=>N(limit+32)}>{l("加载更多","Load more")} <ChevronDown size={16}/></button>}</>}
 <footer><span>Design Studio　/　12.0</span><a href={repo}>GitHub ↗</a><a href="./privacy.html">{l('隐私与账户','Privacy')}</a><a href={repo+"/blob/main/NOTICE.md"}>{l('署名与许可','Attribution')}</a><a href="./CREDITS.txt">{l('作品声明','Credits')}</a><a href="./third-party.txt">{l("依赖许可","Dependencies")}</a></footer></main>}
 {spot&&<Spotlight online initial={keyword} close={()=>spotlight(false)} items={collection} view={view} title={w=>titleFor(w,en)} all={q=>{reset();Q(q);location.hash="collection"}}/>}
 {shown&&<Viewer key={id+(cloud.user?.id||"")} w={shown} ctx={ctx}/>}
 {id&&!loading&&!shown&&<div className="notice8"><button onClick={close}>{l('此作品暂不可用，返回','Unavailable. Go back')}</button></div>}
 {guest&&(!id||!loading)&&<SignIn ctx={ctx} close={()=>{authMessage('');signin(false);if(route==='reset')location.hash='account'}}/>}
 {message&&<div className="notice8" role="status">{message}</div>}
 </>
}
