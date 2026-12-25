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
            "9.2",
            l(
              "按项目推荐方法与 UX 规范。检查真实页面，将问题、改动与复测记录留给下一个项目。",
              "Select methods and UX rules for your brief. Audit rendered pages and capture reusable corrections and retests.",
            ),
          ],
          [
            "ui-motion-designer",
            l("UI 动效设计师", "UI Motion Designer"),
            "3.0",
            l(
              "调试过渡与弹簧曲线，检查动态反馈。内含独立动效实验室。",
              "Tune transitions and springs and check interaction feedback in the standalone motion lab.",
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
