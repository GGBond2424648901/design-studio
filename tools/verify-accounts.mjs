// Isolated identities and fake provider responses. No credentials or traffic leave this test.
import assert from 'node:assert/strict'
import {Readable} from 'node:stream'
import {randomBytes} from 'node:crypto'
process.env.STUDIO_IDENTITY_DB=':memory:'
process.env.STUDIO_ORIGIN='http://127.0.0.1:4290'
for(const p of ['GOOGLE','GITHUB']){
 process.env[p+'_CLIENT_ID']='offline-test-id'
 process.env[p+'_CLIENT_SECRET']='offline-test-secret'
}
const {auth,origin}=await import('../server/auth.mjs')
async function run(path,cookie='',body,from=origin){
 const headers={},req=Readable.from(body?[JSON.stringify(body)]:[])
 req.socket={remoteAddress:'127.0.0.1'}
 req.headers={'content-type':'application/json',origin:from,cookie}
 req.method=body?'POST':'GET'
 const r={setHeader(k,v){headers[k]=v},writeHead(code,values){r.status=code;Object.assign(headers,values)},end(data){if(data)r.body=JSON.parse(data)}}
 await auth(req,r,new URL('/api/auth/'+path,origin))
 return {...r,location:headers.Location,cookie:[headers['Set-Cookie']].flat()[0]?.split(';')[0],header:headers['Set-Cookie']}
}
const password=randomBytes(24).toString('hex')
const args={name:'银河Test',password}
assert.equal((await run('register','',args,'https://example.org')).status,403)
const a=await run('register','',args)
assert.equal(a.status,200)
assert(a.header[0].includes('HttpOnly'))
assert.equal((await run('register','',args)).status,409)
assert.equal((await run('login','',{...args,password:password+'x'})).status,401)
assert.equal((await run('session',a.cookie)).body.user.name,args.name)
const login=await run('login',a.cookie,args)
assert.notEqual(a.cookie,login.cookie)
assert.equal((await run('session',a.cookie)).body.user,null)
await run('logout',login.cookie,{})
assert.equal((await run('session',login.cookie)).body.user,null)
const accounts=[]
for(const k of ['google','github']){
 const first=await run('start/'+k),url=new URL(first.location)
 assert.equal(url.searchParams.get('redirect_uri'),origin+'/api/auth/callback/'+k)
 assert.equal(url.searchParams.get('code_challenge_method'),'S256')
 const state=url.searchParams.get('state')
 const callback='callback/'+k+'?code=demo&state='+state
 assert.equal((await run(callback)).location,'/auth-result?success=0')
 let count=0
 global.fetch=async (url,init)=>{
 count++
 if(init.method==='POST'){
 assert(init.body.get('code_verifier'));assert.equal(init.body.get('code'),'demo')
 return Response.json({access_token:'offline-test'})
 }
 assert.equal(init.headers.Authorization,'Bearer offline-test')
 return Response.json({id:123,sub:'123',name:args.name})
 }
 const back=await run(callback,first.cookie)
 assert.equal(back.location,'/auth-result?success=1')
 assert.equal(count,2)
 const u=(await run('session',back.cookie)).body.user
 accounts.push(u.id);assert.equal(u.provider,k)
 assert.equal((await run(callback,first.cookie)).location,'/auth-result?success=0')
}
assert.equal(new Set([a.body.user.id,...accounts]).size,3)
console.log('PASS: registration, login, logout, session rotation, origin, OAuth state, mocked Google/GitHub callbacks, independent identities')

