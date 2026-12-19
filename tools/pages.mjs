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
const rights=JSON.parse(fs.readFileSync("data/rights.json"))
const starter=JSON.parse(fs.readFileSync("data/works.json")).map(({id,title,category,kind,author,license})=>({id,title,category,kind,author:author||"Design Studio",origin:"Design Studio",license,site:rights[id].site,ref:rights[id].reference,proof:rights[id].licenseURL,level:"live",play:"studio",cover:"gallery/"+id+".webp",clip:"reels/"+id+".mp4",source:false}))
fs.writeFileSync(out+"/catalog.json",JSON.stringify(starter))
fs.copyFileSync("NOTICE.md",out+"/CREDITS.txt")
fix("lab/index.html",html=>html.replace("<head>",'<head><script>if(window===parent)location.replace("../#lab")</script>'))
fs.writeFileSync(out+"/.nojekyll","")
for(const name of fs.readdirSync(out)){
 if(![".nojekyll","index.html","license.txt","third-party.txt","lab","art","reels","gallery","assets","catalog.json","favicon.svg","favicon-32.png","apple-touch-icon.png","privacy.html","CREDITS.txt"].includes(name))throw Error("Unexpected entry "+name)
}
for(const icon of ["favicon.svg","favicon-32.png","apple-touch-icon.png"]){
  if(!fs.existsSync(out+"/"+icon)||!fs.readFileSync(out+"/index.html","utf8").includes('href="./'+icon+'"'))throw Error("Invalid Pages icon URL "+icon)
}
console.log("Static demo ready in pages-dist/")
