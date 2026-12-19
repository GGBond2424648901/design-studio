import fs from 'node:fs'
import path from 'node:path'
const dir=path.resolve(process.argv[2]||'.')
const pkg=path.join(dir,'package.json')
if(fs.existsSync(pkg)){
 const p=JSON.parse(fs.readFileSync(pkg,'utf8').replace(/^\uFEFF/,''))
 console.log(p.name,Object.keys({...p.dependencies,...p.devDependencies}).filter(n=>/react|vue|angular|motion|anime|gsap|lottie|konva|three|svelte|playwright/.test(n)))
}
export function scan(root,pattern){
 let count=0
 function walk(folder){
  for(const f of fs.readdirSync(folder,{withFileTypes:true}).sort((a,b)=>Number(b.name==="src")-Number(a.name==="src"))){
   if(f.name.startsWith('.')||/^(node_modules|vendor|dist|build|coverage|outputs|target|public|ui-motion-designer)$/.test(f.name))continue
   const file=path.join(folder,f.name)
   if(f.isDirectory())walk(file)
   if(!f.isFile()||!(/\.(css|scss|[cm]?[jt]sx?|vue|svelte|html)$/i.test(file))||fs.statSync(file).size>1500000)continue
   fs.readFileSync(file,'utf8').split(/\r?\n/).forEach((line,i)=>{
    for(const hit of line.matchAll(new RegExp(pattern.source,"gi")))
    if(++count<=60)console.log(path.relative(dir,file)+':'+(i+1),hit[0])
   })
  }
 }
 walk(root)
 console.log('匹配项',count,'最多显示 60 项')
}
if(!process.argv[1].endsWith('audit.mjs'))scan(dir,/prefers-reduced-motion|transition\s*:|animation\s*:|\.animate\(|requestAnimationFrame|<motion\.|@keyframes/i)

