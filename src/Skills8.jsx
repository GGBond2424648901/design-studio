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
            "9.3",
            l(
              "比较三套提案与情绪板，匹配七站参考，生成项目 DESIGN.md。自动评审并记录复测结果。",
              "Compare three directions, match seven sources, export DESIGN.md and audit the result.",
            ),
          ],
          [
            "ui-motion-designer",
            l("UI 动效设计师", "UI Motion Designer"),
            "3.0",
            l(
              "调试过渡与弹簧曲线，在站内实验室测试液态玻璃和触控反馈。",
              "Tune transitions and springs. Try Liquid Glass and touch feedback in the Motion Lab.",
            ),
          ],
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
              {slug==="ui-motion-designer"&&<a href="#lab/glass/center">{l("体验液态玻璃","Liquid Glass")} ↗</a>}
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
