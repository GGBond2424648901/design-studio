// Static output is only available from the portable, rights-reviewed source tree.
import fs from "node:fs"
import {execFileSync} from "node:child_process"
import {build} from "vite"
if(!fs.existsSync("data/portable.json"))throw Error("Use a portable release for GitHub Pages.")
execFileSync(process.execPath,["tools/preflight.mjs"],{stdio:"inherit"})
const out="pages-dist"
await build({mode:"pages",base:"./",build:{outDir:out,emptyOutDir:true,sourcemap:false},plugins:[{
 name:"studio-pages-paths",enforce:"pre",
 transform(source,id){
   if(!/\/src\/[\w-]+\.(js|jsx)$/.test(id))return
   return source.replace(/(?<![\w.])\/(reels|art|gallery)\//g,"./$1/")
 }
}]})
const fix=(file,transform)=>{let f=out+"/"+file;fs.writeFileSync(f,transform(fs.readFileSync(f,"utf8")))}
fix("index.html",html=>html.replace(/(["'])\/lab\//g,"$1./lab/"))
fix("lab/index.html",html=>html.replace("<html ","<html data-open-demo "))
fs.writeFileSync(out+"/.nojekyll","")
for(const name of fs.readdirSync(out)){
 if(![".nojekyll","index.html","license.txt","third-party.txt","lab","art","reels","gallery","assets"].includes(name))throw Error("Unexpected entry "+name)
}
console.log("Static demo ready in pages-dist/")
