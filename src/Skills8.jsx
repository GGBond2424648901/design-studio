import React from "react";
import { Code2, Download } from "lucide-react";
import { repo } from "./cloud8";
export default function Skills({ ctx }) {
  const { l } = ctx;
  return (
    <>
      <h1>{l("设计师 Skill", "Designer skills")}</h1>
      <div className="pageGrid sevenSkills">
        {[
          [
            "design-studio",
            l("全领域设计师", "Design Studio"),
            "11.0",
            l(
              "比较提案与情绪板，生成 DESIGN.md。实测间距与对齐，复核层级、组件和布局稳定性。",
              "Compare concepts, export DESIGN.md and review spacing, alignment, hierarchy, components and layout stability.",
            ),
          ],
          [
            "ui-motion-designer",
            l("UI 动效设计师", "UI Motion Designer"),
            "4.0",
            l(
              "试调官网交互、弹簧曲线和液态玻璃。保存参数，导出可运行的示例。",
              "Tune site interactions, springs and Liquid Glass. Save presets and export working examples.",
            ),
          ],
          ["frontend-experience",l("前端开发经验","Frontend experience"),"1.0",l("检索品牌研究，落地控制层、交互反馈、无障碍和布局复测。","Search design studies, implement controls and check accessibility and layout stability.")],
        ].map(([slug, name, v, desc]) => (
          <article key={slug}>
            <small>SKILL　/　{v}</small>
            <h2>{name}</h2>
            <p>{desc}</p>
            <code>${slug}</code>
            <div>
              <a
                onClick={(e) => {
                  if (!ctx.cloud.user) {
                    e.preventDefault();
                    ctx.login();
                  }
                }}
                href={repo + "/raw/main/skill/" + slug + ".zip"}
              >
                <Download size={16} />
                {l("下载 ZIP", "Download ZIP")}
              </a>
              {slug==="frontend-experience"&&<a href="#workshop/themes/docs">{l("品牌研究","Brand studies")} ↗</a>}{slug==="design-studio"&&<a href="#workshop/review">{l("界面精修","Refinement")} ↗</a>}<a href="#lab/interactions/nav">{l("官网交互","Site UI")} ↗</a>{slug==="ui-motion-designer"&&<a href="#lab/glass/center">{l("体验液态玻璃","Liquid Glass")} ↗</a>}
              <a href={repo + "/tree/main/skill/" + slug}>
                <Code2 size={16} />
                {l("查看源码", "Source")}
              </a>
            </div>
          </article>
        ))}
      </div>
      <p>
        {l(
          "解压到 Codex 的 skills 目录，开启新会话后输入对应的 $ 名称和任务。主题与规范保留原始许可。",
          "Extract into the Codex skills directory. Start a new session and type the $ name and task. Original licenses apply to themes and guidelines.",
        )}
      </p>
    </>
  );
}
