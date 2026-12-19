// Only curated work IDs are accepted. Untrusted projects run in opaque-origin frames.
export async function frameMarkup(w,site,theme="dark",en=false){
 const root=new URL("live/",site)
 const get=async file=>{let r=await fetch(new URL(file,root));if(!r.ok)throw Error("Missing preview");return r.json()}
 const name=String(w.id)
 if(!/^[\w-]+$/.test(name))throw Error("Invalid preview")
 let base=root.href,file='',query=''
 if(w.play==="component"){file='layout.json';query='?work='+name}
 if(w.play==="seven"){file='affect/layout.json';base+='affect/';query='?item='+name.slice(6)+'&theme='+theme}
 if(w.play==="gl"){file='gpu.json';query='?key='+encodeURIComponent(w.key)+'&seed='+Number(w.seed)}
 if(w.play==="hyper")file='hyper/'+name+'.json'
 if(w.play==="site"){file='sites/'+name+'/entry.json';base+='sites/'+name+'/'}
 if(!file)throw Error('Unsupported preview')
 let doc=await get(file)
 const allowed=root.origin+new URL(site).pathname
 const csp="default-src 'none'; script-src 'unsafe-inline' "+allowed+"live/; style-src 'unsafe-inline' "+allowed+"live/; font-src data: "+allowed+"live/; img-src data: blob: "+allowed+"; media-src blob: "+allowed+"reels/; connect-src "+allowed+"live/; form-action 'none'; object-src 'none'; frame-src 'none'; base-uri "+allowed+"live/"
 const head='<meta http-equiv="Content-Security-Policy" content="'+csp+'"><meta name="referrer" content="no-referrer"><base href="'+base+'"><script>window.studioEnglish='+!!en+';window.studioQuery='+JSON.stringify(query)+';document.addEventListener("submit",e=>e.preventDefault(),true);document.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();const hash=a.getAttribute("href");if(/^#[a-z\\d_-]+$/i.test(hash))document.getElementById(hash.slice(1))?.scrollIntoView({behavior:"smooth"})},true);<\/script>'
 if (en&&w.play==="gl") for(const [a,b] of Object.entries({"缩放":"Zoom","色调":"Hue","导出画面":"Export","亮度":"Light","色相":"Hue","速度":"Speed","重置":"Reset","暂停":"Pause","播放":"Play"}))doc=doc.replaceAll(a,b)
 return /<head\b[^>]*>/i.test(doc)?doc.replace(/<head\b[^>]*>/i,x=>x+head):doc.replace(/<html\b[^>]*>/i,x=>x+head)
}
