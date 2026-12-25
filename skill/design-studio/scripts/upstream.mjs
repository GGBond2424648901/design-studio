import { readFileSync, appendFileSync } from "node:fs";
import { checkSources } from "./monitor.mjs";
const sources = JSON.parse(
  readFileSync(new URL("../references/sources.json", import.meta.url)),
);
if (process.argv.includes("--help")) {
  console.log(
    "node scripts/upstream.mjs [--json] [--summary]   Public version checks only. No updates are applied.",
  );
  process.exit(0);
}
import { execFile } from "node:child_process";
import { promisify } from "node:util";
async function publicHead(url, init) {
  if (!url.startsWith("https://api.github.com/repos/")) return fetch(url, init);
  const repo = url
    .slice("https://api.github.com/repos/".length)
    .split("/commits/")[0];
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw Error("Invalid repo");
  try {
    const { stdout } = await promisify(execFile)(
      "git",
      [
        "-c",
        "credential.helper=",
        "-c",
        "http.version=HTTP/1.1",
        "ls-remote",
        "https://github.com/" + repo + ".git",
        "HEAD",
      ],
      {
        env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
        timeout: 15000,
        windowsHide: true,
      },
    );
    return Response.json({ sha: stdout.split(/\s/)[0] });
  } catch {
    return fetch(url, init);
  }
}
const report = await checkSources(sources, publicHead, true);
const lines = [
  "## Design Studio · Upstream review",
  new Date(report.time).toISOString(),
  "",
  "Source | Pin | Current | Status | Evidence",
  "--- | --- | --- | --- | ---",
];
for (const row of report.rows) {
  const g = sources.find((x) => x.key === row.key);
  const url =
    g.repo && row.state === "changed"
      ? "https://github.com/" + g.repo + "/compare/" + g.rev + "..." + row.head
      : g.reference;
  lines.push(
    [
      g.name,
      g.rev.slice(0, 9),
      row.head?.slice(0, 9) || "—",
      row.state,
      "[Review](" + url + ") · [License](" + g.licenseURL + ")",
    ].join(" | "),
  );
}
lines.push(
  "",
  "Review changed files, license scope and upstream notices before accepting a new pin. Unknown results need a retry. No code was applied.",
  "",
);
console.log(
  process.argv.includes("--json")
    ? JSON.stringify(report, null, 2)
    : lines.join("\n"),
);
if (process.argv.includes("--summary") && process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n"));
if (report.rows.every((r) => r.state === "unknown")) process.exitCode = 1;
