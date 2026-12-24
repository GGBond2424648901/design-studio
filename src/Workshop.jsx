import React,{useState} from "react"
import {ArrowUpRight,BookOpen,ClipboardCheck,SlidersHorizontal,FileDown,RotateCcw,Check,Play,Code2} from "lucide-react"
import guides from "./guides.json"
import "./workshop.css"
const checks=[
 ['目标与层级','主操作明确，第一屏能回答用户下一步要做什么。','impeccable'],
 ['品牌与排版','字号和行宽有依据，去掉标志后仍能认出产品。','taste'],
 ['视觉对齐','嵌套圆角、图标中心、数字宽度及投影协调。','precision'],
 ['完整流程','加载、无结果、错误和成功均能识别，并能重试或撤销。','think'],
 ['界面辨识度','装饰不挤占内容，避免重复卡片和无意义的渐变。','uizze'],
 ['操作与焦点','Tab 顺序合理，弹窗可关闭并归还焦点，触控可命中。','vercel'],
 ['动态反馈','操作立即响应，可中断；低动态模式下仍能看清结果。','emil'],
 ['代理状态','执行、等待批准、失败与完成有真实依据，能看到处理结果。','affect']
]
const patterns={
 '品牌官网':['建立品牌辨识度，带用户进入作品或产品。','首屏叙事、主行动、案例佐证、联系方式','taste','impeccable'],
 '商业网站':['让访客看懂价值并完成选择。','价值说明、价格对比、服务边界、试用或购买','taste','precision'],
 '管理系统':['让高频操作保持快速、明确、可撤回。','搜索筛选、数据列表、批量操作、错误恢复','vercel','think'],
 'AI 产品':['让人看清代理在做什么，并保持控制权。','任务、执行轨迹、审批、结果与撤销','affect','think'],
 '创意交互':['让动效解释变化，同时保留操作效率。','响应、层级、节奏、手势和减少动态效果','emil','precision']
}
const tabs=[['设计知识',BookOpen],['细节实验室',SlidersHorizontal],['设计评审',ClipboardCheck],['规范生成器',FileDown]]
const pkg=k=>guides.find(g=>g.key===k)
function useLocal(key,initial){
 const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??initial}catch{return initial}})
 return [v,(next)=>{set(next);try{localStorage.setItem(key,JSON.stringify(next))}catch{}}]
}
export default function Workshop({offline=false,studio=false,open,gate}){
 const [tab,go]=useState(0),[choice,choose]=useState('impeccable'),g=pkg(choice)
 const [work,change]=useLocal("ds-brief7",{name:"",audience:"",goal:"",color:"#9670e8",radius:14,style:"品牌官网"})
 const [audits,set]=useLocal("ds-review7",{}),[target,update]=useLocal('ds-target7','首页')
 const review=audits[target]||{},mark=(i,v)=>set({...audits,[target]:{...review,[i]:v}})
 const [demo,pick]=useState(0),[run,replay]=useState(0),[active,toggle]=useState(false),[note,say]=useState("")
 const [duration,dur]=useState(260)
 const [direction,outline,a,b]=patterns[work.style]
 const text=['# '+(work.name||work.style),'','## 设计方向',work.style+' · '+direction,'目标用户　'+(work.audience||'待明确'),'主要操作　'+(work.goal||'待明确'),'页面结构　'+outline,'','## 设计令牌','- 强调色 '+work.color,'- 表面圆角 '+work.radius+'px','- 间距 4 / 8 / 12 / 16 / 24 / 40px','- 交互时长 '+duration+'ms，低动态模式立即显示最终状态。','','## 验收','当前页面　'+(target||'未命名'),...checks.map(([k,v],i)=>'- ['+(review[i]==='符合'?'x':' ')+'] '+k+' · '+(review[i]||'待检查')+'　'+v),'备注　'+(review.note||'无'),'','## 参考来源',...guides.map(x=>'- ['+x.name+']('+x.reference+') · '+x.author+' · ['+x.license+']('+x.licenseURL+') · '+x.site)].join('\n')
 async function exportFile(token=false){
 if(gate&&!(await gate("登录后下载设计规范")))return
 const data=token?JSON.stringify({accent:work.color,radius:work.radius,duration,reducedMotion:0},null,2):text
 const url=URL.createObjectURL(new Blob([data],{type:'text/plain;charset=utf-8'})),link=document.createElement("a")
 link.href=url;link.download=token?'tokens.json':'DESIGN.md';link.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
 }
 const link=k=>{choose(k);go(0)}
 const field=(label,key,attrs={})=><label>{label}<input {...attrs} value={work[key]} onChange={e=>change({...work,[key]:e.target.value})}/></label>
 return <section className="workshop">
 <div className="benchTabs" role="group" aria-label="设计工坊">{tabs.map(([title,Icon],i)=><button key={i} aria-pressed={tab===i} onClick={()=>go(i)}><Icon size={16}/>{title}</button>)}</div>
 {tab===0&&<div className="benchGrid">
 <div className="sources7">{guides.map((item,i)=><button key={item.key} aria-pressed={choice===item.key} onClick={()=>choose(item.key)}><small>{String(i+1).padStart(2,"0")}</small><b>{item.name}</b><span>{item.group}</span></button>)}</div>
 <article className="paper7" key={choice}><small>DESIGN LIBRARY　 /　{g.group}</small><h2>{g.name}</h2><p>{g.note}</p>
 <button className="suggest7" onClick={()=>go(2)}>评审要点　↗<br/>{checks.find(c=>c[2]===g.key)?.[1]||g.note}</button>
 <div className="credits7"><span>原作者</span><strong>{g.author}</strong><span>参考链接</span><a target="_blank" rel="noreferrer" href={g.reference}>{g.entry} ↗</a><span>源站网址</span><a href={g.site} target="_blank" rel="noreferrer">{new URL(g.site).hostname} ↗</a><span>许可依据</span><a href={g.licenseURL} target="_blank" rel="noreferrer">{g.license} ↗</a></div>
 <div className="benchActions">{studio&&g.key!=="structure"?<button className="filled7" onClick={()=>open("guide-"+g.key)}><Code2 size={16}/>查看源码</button>:<a className="filled7" href={g.reference} target="_blank" rel="noreferrer">上游源码 <ArrowUpRight size={15}/></a>}
 {g.repo?<a href={"https://github.com/"+g.repo+"/tree/"+g.rev} target="_blank" rel="noreferrer">GitHub · {g.rev.slice(0,7)} ↗</a>:<a href={g.notice} target="_blank" rel="noreferrer">NOTICE ↗</a>}
 {studio&&['affect','taste'].includes(g.key)&&<a href={'/library?q='+encodeURIComponent(g.key==='taste'?'Taste':g.name)}>体验原作 ↗</a>}</div>
 {g.key==='think'&&<p>托管 MCP 需另行授权。只收录公开 Skill，截图逐件核验。</p>}{g.key==='uizze'&&<p>仅检索公开工作流。保留上游分项许可及 NOTICE，未复制在线图库。</p>}</article></div>}
 {tab===1&&<article className="paper7">
 <div className="benchActions">{['按压反馈','空间与圆角','状态切换','信息层级'].map((x,i)=><button key={x} aria-pressed={demo===i} onClick={()=>{pick(i);replay(r=>r+1)}}>{x}</button>)}</div>
 <div className="benchGrid samples7" style={{'--speed':duration+'ms'}}>{[0,1].map(i=><section key={i}><small>{i?'B　精修后':'A　初始'}</small><div className={'test7 '+(i?'after':'')} key={demo===2?0:run}>
 {demo===0?<button onClick={()=>toggle(!active)}>{active?<><Check size={16}/>已保存</>:'保存到项目'}</button>:demo===1?<div className="nested"><div>Studio<br/><small>Design system</small></div></div>:demo===2?<button className={'lamp '+(active?'on':'')} role="switch" aria-checked={active} aria-label="启用提醒" onClick={()=>toggle(!active)}><i/></button>:<div className="teaser"><small>精选案例</small><b>让光线定义空间</b><span>建筑与室内设计</span></div>}</div></section>)}</div>
 <p>{['按下立即回应，松开快速复位。下方滑块调整回弹时长。','内层圆角使用外层半径减去间距，避免圆角中心错位。','点击两侧任意开关，比较瞬间跳转和可中断的滑动。','删掉多余标签和阴影，用字号与负空间强调唯一主标题。'][demo]}</p>
 <div className="benchActions">{(demo===0||demo===2)&&<label>过渡 {duration} ms<input type="range" min="80" max="720" step="20" value={duration} onChange={e=>dur(+e.target.value)}/></label>}{(demo===0||demo===2)&&<button onClick={()=>{if(demo===2)toggle(!active);replay(r=>r+1)}}><Play size={15}/>重播</button>}<button onClick={()=>link(['precision','precision','emil','impeccable'][demo])}>阅读设计依据 ↗</button><a href={offline?'#lab':'/lab'}>动效调试台 ↗</a></div>
 </article>}
 {tab===2&&<article className="paper7">
 <small>DESIGN REVIEW　/　手动检查</small><h2>{checks.filter((_,i)=>review[i]).length} / 8 项已检查</h2>
 <div className="benchActions"><label>评审页面<input list="targets7" value={target} placeholder="填写页面名称" maxLength={72} onChange={e=>update(e.target.value)}/></label>
 <datalist id="targets7">{[...new Set(['首页','作品库','动效实验室','登录流程',...Object.keys(audits)])].map(k=><option key={k} value={k}/>)}</datalist><span>仅保存在此浏览器</span></div>
 {checks.map(([name,c,k],i)=><div className="check7" key={name}><button onClick={()=>link(k)}>{name} ↗</button><span>{c}</span><select aria-label={name} value={review[i]||''} onChange={e=>mark(i,e.target.value)}><option value="">待检查</option><option>符合</option><option>需改进</option><option>不适用</option></select></div>)}
 <label>问题与修改建议<textarea rows="3" maxLength={2000} value={review.note||''} onChange={e=>mark('note',e.target.value)}/></label>
 <div className="benchActions"><button className="filled7" onClick={()=>exportFile()}><FileDown size={15}/>导出评审 MD</button><button onClick={()=>{if(confirm('清空本页评审？'))set({...audits,[target]:{}})}}><RotateCcw size={14}/>重置本页</button></div></article>}
 {tab===3&&<div className="benchGrid builder7"><article className="paper7">
 <small>DESIGN.MD　/　项目规范</small>
 <label>项目类型<select value={work.style} onChange={e=>change({...work,style:e.target.value})}>{Object.keys(patterns).map(v=><option key={v}>{v}</option>)}</select></label>
 {field("项目名称","name",{maxLength:70,placeholder:"如 Atelier"})}
 {field("目标用户","audience",{placeholder:"谁会使用这个产品？",maxLength:120})}
 {field("主要操作","goal",{placeholder:"最重要的一步是什么？",maxLength:160})}
 <div className="benchActions">{field("强调色","color",{type:'color'})}{field("圆角 "+work.radius+" px","radius",{type:"range",min:"0",max:"32"})}</div>
 <p>建议参考</p><div className="benchActions">{[a,b].map(x=><button key={x} onClick={()=>link(x)}>{pkg(x).name} ↗</button>)}</div></article>
 <article className="paper7"><div className="benchActions"><button className="filled7" onClick={()=>exportFile()}>下载 DESIGN.md</button><button onClick={()=>exportFile(true)}>tokens.json</button></div><pre>{text}</pre></article></div>}
 </section>
}
