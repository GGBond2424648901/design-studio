import React,{useState,useEffect,useRef} from 'react'
import {ArrowUpRight,X,Bookmark,RefreshCw,Check,Link2,ArrowLeft,ArrowRight,Copy,Code2,Download,FolderPlus,Play,Pause} from 'lucide-react'
import {Pop} from './Account8'
import {db,mainUrl,check,saveBlob} from './cloud8'
import {frameMarkup} from './frame8.mjs'
import {useReduced,useVisible} from './Motion'
import {tx} from './locale'
export const label=(w,l)=>({live:l("实时交互","Interactive"),reel:l("视频实录","Recording"),scroll:l("滚动预览","Scroll preview"),reference:l("来源索引","Reference")})[w.level]
export const titleFor=(w,en)=>en?w.title.replace(/[\s]*[—·]\s*[\u4e00-\u9fff].*$/,'').trim()||w.title:w.title
export function Art({w,paused=false,small=false}){
 const ref=useRef(null),visible=useVisible(ref),low=useReduced()
 useEffect(()=>{
   let c=ref.current,t=0,raf
   if(!c||!w.params)return
   const [g,j,period]=w.params;const run=visible&&!paused&&(!small||!low)
   const draw=now=>{if(!t)t=now;window.paintCase(c,g,j,((now-t)/(1000*period)+0.42)%1);if(run)raf=requestAnimationFrame(draw)}
   draw(performance.now());return()=>cancelAnimationFrame(raf)
 },[visible,paused,w,low,small])
 return <canvas width={small?540:1320} height={small?297:726} ref={ref}/>
}
function Media({w,ctx}){
 const {l,en}=ctx
 const [doc,set]=useState(""),[fail,bad]=useState(false),[playing,play]=useState(!matchMedia('(prefers-reduced-motion: reduce)').matches),[badClip,clip]=useState(false)
 const external=w.play&&w.play!=='studio'&&w.play!=='canvas'
 useEffect(()=>{let ok=true;if(external)frameMarkup(w,mainUrl,document.documentElement.dataset.theme,en).then(s=>{if(ok)set(s)}).catch(()=>bad(true));return()=>{ok=false}},[w.id])
 if(w.play==='canvas')return <div className="canvas8"><Art w={w} paused={!playing}/><button className="control8" aria-label={playing?'Pause':'Play'} onClick={()=>play(!playing)}>{playing?<Pause/>:<Play/>}</button></div>
 if(w.play==='studio'&&!fail)return <iframe title={w.title} src={"./?demo="+encodeURIComponent(w.id)} onError={()=>bad(true)} onLoad={e=>{e.currentTarget.contentWindow.addEventListener('keydown',ev=>{if(ev.key==='Escape')ctx.close()})}}/>
 if(external&&!fail)return <>{doc?<iframe title={w.title} sandbox="allow-scripts" referrerPolicy="no-referrer" srcDoc={doc}/>:<span>{l('正在加载…','Loading…')}</span>}{w.clip&&<button className="control8" onClick={()=>bad(true)}>{l("切换实录","Watch recording")}</button>}</>
 if(w.clip&&!badClip)return w.clip.endsWith('mp4')?<video controls playsInline muted autoPlay={playing} loop src={'./'+w.clip} poster={'./'+w.cover} onError={()=>clip(true)}/>:<div className="scroll8"><img alt={w.title} src={'./'+w.clip}/></div>
 return <article className="out8"><small>{w.origin}</small><h2>{w.title}</h2>
 <p>{w.level==='reference'?l('仅收录出处。未确认展示或再分发权限。','Reference only. The rights to host this work have not been confirmed.'):l('暂时无法加载此预览。','The preview is unavailable.')}</p>
 <a className="solid8" target="_blank" rel="noreferrer" href={w.ref}>{l("打开原作","Visit original")} ↗</a></article>
}
const mark=(w)=>['# '+w.title,'',w.author,'',w.site,w.ref,w.license,w.proof,mainUrl+'#work/'+w.id].filter(Boolean).join('\n\n')
export function Viewer({w,ctx}){
 const {l,en,cloud:c,login,notify}=ctx,[run,replay]=useState(0),[pack,P]=useState(null),[key,K]=useState(''),[board,B]=useState(false),[data,D]=useState(null),[busy,W]=useState(false)
 const items=ctx.results,at=items.findIndex(v=>v.id===w.id)
 const [width,size]=useState(0)
 const saved=c.likes.includes(w.id),boards=[...new Set(c.saved.map(s=>s.board).filter(Boolean))]
 useEffect(()=>{c.record(w.id).catch(c.error)},[w.id,c.user?.id])
 async function copy(s){try{await navigator.clipboard.writeText(s);notify(l('已复制','Copied'))}catch{alert(l("复制失败，请选择文本手动复制","Copy failed. Select the text to copy manually."))}}
 async function source(kind){
  if(!c.user)return login()
  if(busy)return
  W(true)
  try{
   if(kind==='md'){saveBlob(w.id+'.md',mark(w));await c.record(w.id,'view');return}
   const payload=pack||check(await db.rpc('studio_download',{item:w.id}))
   P(payload);c.record(w.id,'download').catch(c.error)
   const names=Object.keys(payload).sort((a,b)=>Number(a.endsWith('.txt'))-Number(b.endsWith('.txt')))
   if(kind==='zip'){
     const {zipSync,strToU8}=await import('fflate')
     const files=Object.fromEntries(Object.entries({...payload,'SOURCE.md':mark(w)}).filter(([k])=>!/[\/\\]/.test(k)&&!k.startsWith('.')).map(([k,v])=>[k,strToU8(v)]))
     saveBlob(w.id+'.zip',zipSync(files),'application/zip')
   }else{K(names[0]);D(names)}
  }catch(e){c.error(e)}finally{W(false)}
 }
 return <Pop title={titleFor(w,en)} close={ctx.close} cls="viewer8">
 <div className="toolbar8">
 {[[-1,ArrowLeft],[1,ArrowRight]].map(([n,I])=><button key={n} aria-label={n===1?'Next':'Previous'} disabled={at<0||!items[at+n]} onClick={()=>ctx.view(items[at+n],true)}><I/></button>)}
 {w.level!=='reference'&&<><button aria-label={l('重播','Restart')} onClick={()=>replay(run+1)}><RefreshCw/></button>
 <select aria-label="Viewport" value={width} onChange={e=>size(+e.target.value)}><option value="0">{l('适应窗口','Fit to screen')}</option><option value="768">768 px</option><option value="390">390 px</option></select></>}
 <span className="flex8"/><button title={l("复制链接","Copy link")} onClick={()=>copy(mainUrl+'#work/'+w.id)}><Link2/></button>
 <button onClick={()=>c.toggle(w.id)} aria-pressed={saved}><Bookmark fill={saved?'currentColor':'none'}/>{l("收藏","Save")}</button>
 <button onClick={()=>c.user?B(!board):login()}><FolderPlus/>{l("灵感板","Board")}</button></div>
 {board&&<form className="boards8" onSubmit={e=>{e.preventDefault();const val=e.target.board.value.trim();if(val&&!c.saved.some(x=>x.board===val&&x.work_id===w.id))c.toggle(w.id,val);B(false)}}>
 {boards.map(b=><button key={b} type="button" aria-pressed={c.saved.some(x=>x.board===b&&x.work_id===w.id)} onClick={()=>c.toggle(w.id,b)}>{b}</button>)}
 <input name="board" required maxLength={60} placeholder={l("新建灵感板","New board")}/><button>{l("加入","Add")}</button></form>}
 <div className="display8">{data&&pack?<div className="source8"><div className="toolbar8"><small>{l("已授权的示例文件","Licensed example files")}</small>
 <select value={key} onChange={e=>K(e.target.value)}>{data.map(n=><option key={n}>{n}</option>)}</select><button onClick={()=>copy(mark(w)+'\n\n'+key+'\n'+pack[key]+'\n\n'+pack['LICENSE.txt'])}><Copy/>{l('复制给 AI','Copy for AI')}</button><button onClick={()=>saveBlob(key,pack[key])}><Download/>{l('文件','File')}</button><button onClick={()=>D(null)}>{l('返回预览','Preview')}</button></div><pre>{pack[key]}</pre></div>:<div className="stage8" style={{maxWidth:width||'100%'}}><Media key={run} w={w} ctx={ctx}/></div>}</div>
 <div className="foot8"><div><b>{w.author}</b><small>{label(w,l)} · {tx(w.category)}{w.adapted&&l(" · 适配预览"," · Adapted")}</small></div>
 {[[w.ref,l('参考链接','Reference')],[w.site,l('源站','Website')],[w.proof,w.license]].map(([url,text],i)=>url?<a href={url} key={i} target="_blank" rel="noreferrer">{text} ↗</a>:<span key={i}>{text}</span>)}<span className="flex8"/>
 <button onClick={()=>source('md')}>MD ↓</button>
 {w.source&&<><button disabled={busy} onClick={()=>source('code')}><Code2/>{l('源码','Code')}</button><button disabled={busy} className="solid8" title={l("下载已授权文件和许可声明","Download licensed files and notices")} onClick={()=>source('zip')}>ZIP ↓</button></>}</div>
 {ctx.message&&<div role='status' className='notice8'>{ctx.message}</div>}
 </Pop>
}
