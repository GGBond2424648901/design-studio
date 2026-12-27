import {PresetCenter} from "./PresetCenter"
import React,{useEffect,useState,useRef} from "react"
import {X,ArrowUpRight,UserRound,Download,ArrowDown,Bookmark,History,ShieldCheck,LogOut} from 'lucide-react'
import {db,check,mainUrl,saveBlob,repo,rememberReturnRoute} from "./cloud8"
export function Pop({children,title,close,cls=''}) {
 const ref=useRef(null)
 useEffect(()=>{let d=ref.current;d.showModal();return()=>d.close()},[])
 return <dialog className={"ds8pop "+cls} ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current)close()}}>
 <div><div className="popTitle"><b>{title}</b><button aria-label="Close" onClick={close}><X size={18}/></button></div>{children}</div></dialog>
}
export function SignIn({ctx,close}){
 const {l}=ctx,[mode,change]=useState(location.hash==='#reset'?'reset':'login'),[email,E]=useState(''),[password,P]=useState(''),[error,F]=useState(ctx.authError||''),[busy,set]=useState(false)
 const titles={login:l("欢迎回来","Welcome back"),create:l("注册账户","Create account"),forgot:l("找回密码","Reset password"),reset:l("设置新密码","Set a new password")}
 const mail=import.meta.env.VITE_STUDIO_PUBLIC_EMAIL==='true'
 async function send(provider){
  if(!db)return F(l('此副本尚未连接云服务','Cloud service is not configured'))
  set(true);F('')
  try{
    if(provider){rememberReturnRoute();check(await db.auth.signInWithOAuth({provider,options:{redirectTo:mainUrl}}));return}
    if(mode==='forgot'){check(await db.auth.resetPasswordForEmail(email,{redirectTo:mainUrl}));F(l('请在邮箱中打开重置链接。','Check your email for a reset link.'));return}
    if(mode==='reset')check(await db.auth.updateUser({password}))
    else if(mode==='create'){
      const r=check(await db.auth.signUp({email,password,options:{emailRedirectTo:mainUrl}}))
      if(!r.session){F(l('请前往邮箱确认，再返回登录。','Confirm your email, then sign in.'));return}
    }else check(await db.auth.signInWithPassword({email,password}))
    close()
  }catch(e){F(e.message)}finally{set(false)}
 }
 return <Pop title={titles[mode]} close={close} cls="signin8">
 <form onSubmit={e=>{e.preventDefault();send()}}>
 {mode==='login'&&<><p>{l("同步收藏与灵感板，获取已授权的源码。","Sync your collection and access licensed files.")}</p>
 <div className="oauth8">{['github','google'].map(x=><button type="button" disabled={busy} onClick={()=>send(x)} key={x}>{x==='github'?'GitHub':'Google'} <ArrowUpRight size={15}/></button>)}</div>
 <div className="separator8">{mail?l("或使用邮箱","or use email"):l("已有邮箱账户","Existing email accounts")}</div></>}
 {mode!=='reset'&&<label>{l("电子邮箱","Email")}<input autoComplete="email" type="email" required value={email} onChange={e=>E(e.target.value)}/></label>}
 {mode!=='forgot'&&<label>{l("密码","Password")}<input type="password" autoComplete={mode==='login'?'current-password':'new-password'} minLength={mode==='login'?1:8} required value={password} onChange={e=>P(e.target.value)}/></label>}
 {error&&<p role="alert">{error}</p>}
 <button disabled={busy} className="solid8">{busy?'…':mode==='login'?l('登录','Sign in'):mode==='forgot'?l("发送重置链接","Send reset link"):titles[mode]}</button>
 <div className="between8">{(mode==='login'?(mail?['create','forgot']:[]):['login']).map(k=><button key={k} type="button" onClick={()=>{change(k);F('')}}>{k==='login'?l('返回登录','Back'):titles[k]}</button>)}</div>
 {!mail&&<small>{l("新用户请使用 GitHub 或 Google，邮箱注册暂未开放。","New here? Use GitHub or Google. Email registration is currently closed.")}</small>}<small>{l("登录后，此设备的游客收藏会合并到账户。","Guest bookmarks on this device merge on sign-in.")} <a href="./privacy.html" target="_blank">{l("隐私说明","Privacy")} ↗</a></small>
 </form></Pop>
}
export function Member({ctx}){
 const {cloud:c,l,collection}=ctx
 const [tab,T]=useState('view')
 if(!c.user)return <><div className="panel8"><h1>{l("用户中心","Account")}</h1><button className="solid8" onClick={ctx.login}>{l("登录","Sign in")}</button></div><PresetCenter key="guest" shelf={ctx.shelf}/></>
 const name=c.profile.display_name||c.user.user_metadata?.full_name||c.user.email?.split('@')[0]||'Studio'
 return <div className="member8">
 <form className="panel8" key={c.user.id+c.profile.updated_at} onSubmit={e=>{e.preventDefault();let data=new FormData(e.target);c.edit({display_name:data.get('name').trim(),bio:data.get('bio').trim()}).catch(c.error)}}>
 <span className="initial8">{name.slice(0,1)}</span><h2>{name}</h2><p>{c.user.email}</p>
 <p>{[...new Set((c.user.identities||[]).map(x=>({google:"Google",github:"GitHub",email:l("邮箱","Email")})[x.provider]).filter(Boolean)),c.admin?l("管理员","Administrator"):l("会员","Member")].join(" · ")}</p>
 <label>{l("显示名称","Display name")}<input name="name" maxLength={60} required defaultValue={name}/></label>
 <label>{l("个人简介","Bio")}<textarea maxLength={300} name="bio" defaultValue={c.profile.bio}/></label>
 <button className="solid8">{l("保存资料","Save profile")}</button>
 <a href="#saved"><Bookmark size={16}/>{l("我的收藏","Saved")} · {c.likes.length}</a>
 {c.admin&&<a href="#admin"><ShieldCheck size={17}/>{l('发布管理','Publishing')}</a>}
 <button type="button" onClick={async()=>{try{const row=check(await db.from("studio_workspaces").select("payload,revision,updated_at").eq("user_id",c.user.id).maybeSingle());saveBlob("studio.json",JSON.stringify({profile:c.profile,bookmarks:c.saved,presets:ctx.shelf.items,history:c.history,workspace:row},null,2))}catch(e){c.error(e)}}}><Download size={16}/>{l("导出我的数据","Export my data")}</button>
 <a href="#workshop/history">{l("工坊与设计历史","Workshop & design history")} ↗</a><button type="button" onClick={async()=>{try{check(await db.auth.signOut({scope:'local'}));location.hash='home'}catch(e){c.error(e)}}}><LogOut size={16}/>{l("退出登录","Sign out")}</button></form>
 <div className="memberActivity"><PresetCenter key={c.user.id} shelf={ctx.shelf}/><div className="tabs8">{['view','download'].map(k=><button key={k} aria-pressed={tab===k} onClick={()=>T(k)}>{k==='view'?l("最近浏览","Recent views"):l("下载与源码","Code & downloads")}</button>)}</div>
 {!c.history.some(x=>x.kind===tab)&&<p className="empty8">{l("暂无记录","No recent activity")}</p>}
 {c.history.filter(x=>x.kind===tab).map(x=>{let w=collection.find(r=>r.id===x.work_id);return w?<button className="line8" key={x.work_id} onClick={()=>ctx.view(w)}><span>{w.title}</span><time>{new Date(x.last_at).toLocaleDateString()}</time><ArrowUpRight size={17}/></button>:null})}</div>
 </div>
}
export function Admin({ctx}){
 const {l,cloud,all,refresh}=ctx
 const [q,type]=useState(''),[filter,choose]=useState('all'),[more,M]=useState(30),[audit,log]=useState([]),[waiting,W]=useState(false)
 const list=()=>db.rpc("studio_reviews").then(check).then(log).catch(cloud.error)
 useEffect(()=>{if(cloud.admin)list()},[cloud.admin])
 if(!cloud.admin)return <p className="empty8">{l('需要管理员账户','Administrator access required')}</p>
 const actions={published:l('按审核范围展示','Publish within scope'),reference:l('仅保留出处','Reference only'),hidden:l('从目录下架','Unlist')}
 async function review(w,decision){
  const note=prompt(w.title+' · '+actions[decision]+'\n'+l('填写原因，至少两个字。已发布的静态文件需另行撤回。','Reason (2+ characters). Static assets must be removed separately.'))
  if(!note)return
  try{W(true);check(await db.rpc('studio_review',{item:w.id,decision,note}));await refresh();await list()}catch(e){cloud.error(e)}finally{W(false)}
 }
 const items=all.filter(x=>(filter==='all'||filter===x.state)&&[x.title,x.id,x.author,x.license].join(' ').toLowerCase().includes(q.toLowerCase()))
 return <section><h1>{l("发布管理","Publishing")} <small>{items.length}</small></h1>
 <p>{l("下架会隐藏目录、关闭站内源码接口。若要彻底撤回公开文件，还需更新静态发布包。","Unlisting hides entries and blocks code access. Remove static assets in a new deployment for full withdrawal.")}</p>
 <div className="tabs8"><input type="search" aria-label="Filter" placeholder={l('名称、ID、许可、作者','Title, ID, license or author')} value={q} onChange={e=>type(e.target.value)}/><select value={filter} onChange={e=>choose(e.target.value)}><option value="all">{l('所有状态','All states')}</option>{Object.keys(actions).map(k=><option key={k} value={k}>{actions[k]}</option>)}</select><button onClick={()=>saveBlob('publication.json',JSON.stringify(items.map(({id,author,site,ref,proof,license,level,state,source})=>({id,author,site,ref,proof,license,level,state,source})),null,2))}>{l('导出清单','Export manifest')}</button></div>
 <details><summary>{l('最近审核','Latest reviews')}</summary>{audit.map((row,i)=><p key={i}>{row.work_id} · {actions[row.new_state]} · {row.reason} · {new Date(row.changed_at).toLocaleString()}</p>)}</details>
 {items.slice(0,more).map(w=><div className="line8" key={w.id}><div><a target="_blank" rel="noreferrer" href={w.ref}>{w.title} ↗</a><small>{w.author} · {w.license} · {w.level} {w.source?' · ZIP':''}</small></div>
 <select aria-label={w.title} value={w.state} disabled={waiting} onChange={e=>review(w,e.target.value)}>{Object.keys(actions).map(k=><option key={k} value={k}>{actions[k]}</option>)}</select></div>)}
 {more<items.length&&<button className="solid8" onClick={()=>M(more+30)}>{l('更多','More')}</button>}</section>
}
