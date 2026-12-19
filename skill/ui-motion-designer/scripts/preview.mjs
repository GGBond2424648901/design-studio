import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
const file=fileURLToPath(new URL('../assets/playground/index.html',import.meta.url))
console.log(file)
if(!process.argv.includes('--path')){
 const [cmd,...args]=process.platform==='win32'?['explorer.exe',file]:[process.platform==='darwin'?'open':'xdg-open',file]
 spawn(cmd,args,{detached:true,stdio:'ignore'}).unref()
}

