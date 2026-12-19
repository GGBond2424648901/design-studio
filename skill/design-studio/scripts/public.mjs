// Read public metadata only. No accounts or privileged keys needed.
import {readFile} from 'node:fs/promises'
import {parseArgs} from 'node:util'
const {values:o}=parseArgs({options:{file:{type:"string"},query:{type:"string"},id:{type:"string"},format:{type:"string"},limit:{type:"string"},source:{type:"boolean"},stats:{type:"boolean"}}})
const site="https://ggbond2424648901.github.io/design-studio/"
const rows=o.file?JSON.parse(await readFile(o.file,'utf8')):await fetch(site+'catalog.json',{signal:AbortSignal.timeout(18000)}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()})
if(!Array.isArray(rows)||new Set(rows.map(w=>w.id)).size!==rows.length)throw Error("Invalid or duplicate index")
const selected=rows.filter(w=>(!o.id||o.id===w.id)&&(!o.source||w.source)&&(!o.format||w.level===o.format)&&(o.query||'').toLowerCase().split(/\s+/).every(q=>[w.title,w.id,w.origin,w.author,w.category,w.license].join(' ').toLowerCase().includes(q)))
const summary={entries:selected.length,formats:Object.fromEntries(['live','reel','scroll','reference'].map(k=>[k,selected.filter(w=>w.level===k).length])),withSource:selected.filter(w=>w.source).length}
const data=selected.slice(0,Math.min(200,Math.max(1,Number(o.limit||10)))).map(({id,title,level,author,site:origin,ref,license,proof,adapted,source})=>({id,title,level,author,origin,ref,license,proof,adapted:!!adapted,source:!!source,preview:site+'#work/'+id}))
console.log(JSON.stringify(o.stats?summary:{...summary,results:data},null,2))
if(o.id&&!selected.length)process.exitCode=1
