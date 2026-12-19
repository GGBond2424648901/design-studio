import fs from 'node:fs'
const rows=JSON.parse(fs.readFileSync(new URL('../references/sources.json',import.meta.url),'utf8'))
const terms=process.argv.slice(2).filter(s=>s!=='--json')
const hits=rows.filter(r=>terms.every(t=>JSON.stringify(r).toLowerCase().includes(t.toLowerCase())))
if(process.argv.includes('--json')) console.log(JSON.stringify(hits,null,2))
else for(const r of hits) console.log([r.name+' · '+r.author+' · '+r.license,r.note,r.site,r.reference,r.licenseURL].join('\n')+'\n')
if (!hits.length) process.exitCode=1
