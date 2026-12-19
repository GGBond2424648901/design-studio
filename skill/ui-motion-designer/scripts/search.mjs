import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=process.env.UI_REFERENCE_HOME||'UI-Design-Reference-Library'
const live=path.join(root,'catalog.json')
const here=path.dirname(fileURLToPath(import.meta.url))
const fallback=['../assets/playground/catalog.js','catalog.js'].map(p=>path.resolve(here,p)).find(p=>fs.existsSync(p))
const rows=JSON.parse(fs.existsSync(live)?fs.readFileSync(live,'utf8'):fs.readFileSync(fallback,'utf8').replace(/^const catalog = /,'').trim().replace(/;$/,''))
await import(fs.existsSync(path.join(here,'rank.js'))?'./rank.js':'../assets/playground/rank.js')
const args=process.argv.slice(2),q=args.filter(x=>!x.startsWith('--')).join(' ')
let records=rows
if(args.includes("--cases")){
 await import(fs.existsSync(path.join(here,"cases.js"))?"./cases.js":"../assets/playground/cases.js")
 records=globalThis.motionCases(rows)
}
const ranked=globalThis.rankCases(records,q).map(r=>({...r,available:!!r.local&&fs.existsSync(r.local)})).filter(r=>!args.includes('--local')||r.available)
if(args.includes('--json'))console.log(JSON.stringify(ranked,null,2))
else if(!ranked.length)console.log('没有匹配项，请按关键词分词重试。')
else for(const r of ranked)console.log([r.name+' · '+(r.source?r.source+' · ':'')+r.category+' · '+r.kind+' · '+r.license,r.summary,r.how,r.guard,r.site,r.available?r.local:r.deep,r.licensePath&&r.available?r.licensePath:''].filter(Boolean).join('\n')+'\n')

