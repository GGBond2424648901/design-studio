import {createClient} from '@supabase/supabase-js'
import {useState,useEffect,useRef} from 'react'
const url=import.meta.env.VITE_STUDIO_SUPABASE_URL
const key=import.meta.env.VITE_STUDIO_SUPABASE_PUBLISHABLE_KEY
// Capture the return type before the SDK consumes the one-time code.
const oauthQuery=new URLSearchParams(location.search)
const oauthHash=new URLSearchParams(location.hash.slice(1))
const param=name=>oauthQuery.get(name)||oauthHash.get(name)
const providerError=param('error')||param('error_code')||param('error_description')
export const oauthReturn=providerError?(providerError==='access_denied'?'cancelled':'error'):oauthQuery.has('code')?'code':null

export function rememberReturnRoute(){
 const route=location.hash
 sessionStorage.setItem('ds-return',route)
 sessionStorage.removeItem('ds-lab-return')
 if(route!=='#lab'&&!route.startsWith('#lab/interactions')&&!route.startsWith('#lab/glass'))return
 try{
  const draft=route.startsWith('#lab/glass')?JSON.parse(sessionStorage.getItem('ds.glass.draft.1')):document.querySelector('iframe.lab')?.contentWindow?.studioDraft?.()
  if(draft)sessionStorage.setItem('ds-lab-return',JSON.stringify({route,draft,expires:Date.now()+15*60_000}))
 }catch{} // A draft must never prevent sign-in.
}
export function consumeReturnRoute(){
 let route=''
 try{route=sessionStorage.getItem('ds-return')||'';sessionStorage.removeItem('ds-return')}catch{}
 return /^#(work\/[\w-]+|home|saved|skills|collection|lab(?:\/(?:library|interactions(?:\/[a-z]+)?|glass(?:\/(?:center|color|merge|forest))?))?|workshop(?:\/(?:proposals|themes|ux|review|lessons|history|tools))?|account|admin)$/.test(route)?route:'#home'
}
export const db=url&&key?createClient(url,key,{auth:{flowType:"pkce",storageKey:'ds8-auth',detectSessionInUrl:true}}):null
export const mainUrl=new URL('./',location.href).href
export const repo="https://github.com/GGBond2424648901/design-studio"
export const stored=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
export function persist(k,x){try{localStorage.setItem(k,JSON.stringify(x))}catch{}}
export const check=({error,data})=>{if(error)throw error;return data}
export function saveBlob(name,data,type='text/plain'){
 const a=document.createElement("a"),link=URL.createObjectURL(new Blob([data],{type}))
 a.href=link;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(link),15000)
}
const savedKey="ds-demo-saved"
// Apply only confirmed writes. A late first read may predate the user’s click.
function applySave(list,{work_id,board,remove}){
 const rest=list.filter(row=>row.work_id!==work_id||row.board!==board)
 return remove?rest:[{work_id,board},...rest]
}
export function useCloud(notify,en){
 const [user,identity]=useState(null),[saved,update]=useState(()=>stored(savedKey,[]).map(work_id=>({work_id,board:''}))),[profile,details]=useState({}),[history,log]=useState([]),[admin,grant]=useState(false),[ready,start]=useState(!db)
 const owner=useRef(null),pending=useRef(new Set()),loadingSaves=useRef(null)
 function error(e){notify(e?.message||String(e))}
 useEffect(()=>{
  if(!db)return
  const {data}=db.auth.onAuthStateChange((event,session)=>{
    const u=session?.user||null
    if(event==='PASSWORD_RECOVERY')location.hash='reset'
    identity(u);start(true)
  })
  return()=>data.subscription.unsubscribe()
 },[])
 const uid=user?.id
 useEffect(()=>{
  owner.current=uid;grant(false);details({});log([])
  const guest=stored(savedKey,[]).map(work_id=>({work_id,board:''}))
  if(!uid){update(guest);return}
  const writes=[]
  loadingSaves.current=writes
  update([]);let alive=true
  ;(async()=>{
    const [m,r,h]=await Promise.all([db.from('studio_members').select('*').eq('user_id',uid).maybeSingle(),db.rpc("studio_is_admin"),db.from("studio_history").select("*").eq("user_id",uid).order('last_at',{ascending:false}).limit(80)])
    if(!alive)return
    details(check(m)||{});grant(check(r)===true);log(check(h))
    if(guest.length){
      check(await db.from('studio_saves').upsert(guest.map(x=>({...x,user_id:uid})),{ignoreDuplicates:true}))
      if(alive)persist(savedKey,[])
    }
    const mine=check(await db.from('studio_saves').select('work_id,board').eq("user_id",uid).order("saved_at",{ascending:false}))
    if(alive){loadingSaves.current=null;update(writes.reduce(applySave,mine))}
  })().catch(e=>{if(alive){loadingSaves.current=null;error(e)}})
  return()=>{alive=false;loadingSaves.current=null}
 },[uid])
 async function toggle(work_id,board=""){
  if(board&&!uid)return
  const exists=saved.some(s=>s.work_id===work_id&&s.board===board)
  const k=JSON.stringify([uid,work_id,board])
  if(pending.current.has(k))return
  pending.current.add(k)
  try{
    if(uid){
     const q=db.from('studio_saves')
     check(await(exists?q.delete().eq('user_id',uid).eq('work_id',work_id).eq('board',board):q.upsert({work_id,board,user_id:uid})))
     if(owner.current!==uid)return
    }
    const change={work_id,board,remove:exists}
    if(uid)loadingSaves.current?.push(change)
    update(prev=>{
      const next=applySave(prev,change)
      if(!uid)persist(savedKey,next.map(s=>s.work_id))
      return next
    })
    notify(en?(exists?"Removed":"Saved"):(exists?"已移除":uid?"已同步到云端":"已收藏到此设备"))
  }catch(e){error(e)}finally{pending.current.delete(k)}
 }
 async function record(work_id,kind='view'){
  if(!uid)return
  const row={user_id:uid,work_id,kind,last_at:new Date().toISOString()}
  if(kind==='view')check(await db.from("studio_history").upsert(row))
  if(owner.current===uid)log(v=>[row,...v.filter(x=>x.work_id!==work_id||x.kind!==kind)].slice(0,80))
 }
 async function edit(m){check(await db.from("studio_members").upsert({...m,user_id:uid,updated_at:new Date().toISOString()}));details(m);notify(en?'Profile updated':'个人资料已更新')}
 return {user,ready,admin,profile,edit,history,record,likes:saved.filter(x=>!x.board).map(x=>x.work_id),saved,toggle,error}
}
export async function readPublications(){
 if(!db)return []
 const data=[]
 for(let start=0;;start+=800){
  const rows=check(await db.from('studio_publications').select('work_id,state').neq('state','published').order('work_id').range(start,start+799))
  data.push(...rows)
  if(rows.length<800)return data
 }
}
