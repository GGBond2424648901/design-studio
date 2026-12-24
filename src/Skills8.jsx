import React from "react";import {Code2,Download} from "lucide-react";import {repo} from "./cloud8";
export default function Skills({ctx}){
 return <><h1>设计师 Skill</h1><div className="pageGrid sevenSkills">
 {[["design-studio","全领域设计师","9.1","从情绪板到设计评审。含 50 套品牌主题、141 条体验规范和历史对比工具。"],["ui-motion-designer","UI 动效设计师","3.0","调试过渡与弹簧曲线，检查动态反馈。内含独立动效实验室。"]].map(([slug,name,v,desc])=><article key={slug}>
 <small>SKILL　/　{v}</small><h2>{name}</h2><p>{desc}</p><code>${slug}</code><div>
 <a onClick={e=>{if(!ctx.cloud.user){e.preventDefault();ctx.login()}}} href={repo+"/raw/main/skill/"+slug+".zip"}><Download size={16}/>下载 ZIP</a><a href={repo+"/tree/main/skill/"+slug}><Code2 size={16}/>查看源码</a></div>
 </article>)}</div><p>解压到 Codex 的 skills 目录，开启新会话后输入对应的 $ 名称和任务。主题与规范保留原始许可。</p></>
}
