import { defineConfig } from 'vite'
import {pathToFileURL} from "node:url"
import path from 'node:path'
import fs from 'node:fs'
export default defineConfig(({mode})=>({
  plugins: [{
    name:'readable-study-downloads',
    async config(){
      const runtime = await import(pathToFileURL(path.resolve("src/flagship13.mjs")).href)
      return {define:{__DS13_SOURCE__:JSON.stringify(runtime.readableSources())}}
    }
  },{
    name:'browser-notices',
    generateBundle(){
      const names=['react','react-dom','scheduler','lucide-react','three','@fontsource-variable/inter']
      names.push('fflate','iceberg-js',...fs.readdirSync('node_modules/@supabase').filter(x=>fs.existsSync('node_modules/@supabase/'+x+'/LICENSE')).map(x=>'@supabase/'+x))
      names.push('@paper-design/shaders','@paper-design/shaders-react')
      const read=f=>fs.readFileSync('node_modules/'+f,'utf8')
      const notices=names.map(name=>{
        const notice=name+'/NOTICE'
        return name+'\n'+(fs.existsSync('node_modules/'+notice)?read(notice)+'\n':'')+read(name+'/LICENSE')
      })
      for(const file of ['liquidui/CREDITS.md','liquidui/LICENSE','SPEC-LICENSE'])notices.push(file+'\n'+fs.readFileSync('src/glass/'+file,'utf8'))
      notices.push(read('vite/LICENSE.md').split('# Licenses of bundled dependencies')[0])
      this.emitFile({type:'asset',fileName:'third-party.txt',source:notices.join('\n\n')})
    }
  }],
  esbuild: { jsx: 'automatic' },
  resolve: { alias: { '@': path.resolve('studio/orbui') } },
  build: { chunkSizeWarningLimit: 1400 },
}))
