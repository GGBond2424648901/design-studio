// Shared between file:// previews and the Node search command.
globalThis.rankCases=function(rows,query){
 const q=query.trim().toLowerCase()
 if(!q)return rows.map(r=>({...r,score:0}))
 const vocabulary=new Set(rows.flatMap(r=>(r.tags+' '+r.category).match(/[\u4e00-\u9fff]{2,}/g)||[]))
 const tokens=new Set(q.split(/[\s，、,。！?]+/).filter(Boolean))
 for(const tag of vocabulary)if(q.includes(tag))tokens.add(tag)
 if(/\bai\b/.test(q))tokens.add('ai')
 function match(s,w){
  if(w==='ai')return /\bai\b/i.test(s)
  return s.toLowerCase().includes(w)
 }
 return rows.map(r=>{
  const parts=[r.name,r.category,r.tags,r.summary+' '+r.how,r.license+' '+r.kind]
  let score=0
  for(const w of tokens)parts.forEach((s,i)=>{if(match(s,w))score+=[14,6,5,1,1][i]})
  if(/工作台|仪表板|后台|dashboard/.test(q)&&/Manim|Remotion Skills|Blender|Motion Canvas/.test(r.name))score*=.25
  return {...r,score}
 }).filter(r=>r.score).sort((a,b)=>b.score-a.score)
}
