import { createRequire } from "node:module";
import { inspectPage, patterns } from "./inspect.mjs";
import { writeFileSync } from "node:fs";
import path from "node:path";
const args = process.argv.slice(2),
  arg = (name, fallback) =>
    args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
if (!args[0] || args.includes("--help")) {
  console.log(
    "node scripts/audit.mjs URL [--widths 390,1440] [--wait '.ready'] [--out audit.json] [--reduced] [--dark] [--shot prefix] [--channel chrome]\nRun from a project with Playwright and Chromium installed. Local project or Design Studio Pages only.",
  );
  process.exit(0);
}
const url = new URL(args[0]),
  allowed = (u) =>
    ["http:", "https:"].includes(u.protocol) &&
    !u.username &&
    !u.password &&
    (["localhost", "127.0.0.1", "[::1]"].includes(u.hostname) ||
      (u.origin === "https://ggbond2424648901.github.io" &&
        u.pathname.startsWith("/design-studio/")));
if (!allowed(url))
  throw Error("Use a local project URL or Design Studio Pages");
const widths = [...new Set(arg("--widths", "390,1440").split(",").map(Number))];
if (
  widths.length > 8 ||
  !widths.every((w) => Number.isInteger(w) && w >= 320 && w <= 3840)
)
  throw Error("Invalid widths");
const { chromium } = createRequire(path.join(process.cwd(), "package.json"))(
  "playwright",
);
const browser = await chromium.launch({
  headless: true,
  channel: arg("--channel"),
});
const report = { schema: "studio-audit/1", time: Date.now(), runs: [] };
try {
  for (const width of widths) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      locale: "zh-CN",
      colorScheme: args.includes("--dark") ? "dark" : "light",
      reducedMotion: args.includes("--reduced") ? "reduce" : "no-preference",
    });
    await page.route("**/*", (route) =>
      route.request().isNavigationRequest() &&
      route.request().frame() === page.mainFrame() &&
      !allowed(new URL(route.request().url()))
        ? route.abort()
        : route.continue(),
    );
    const response = await page.goto(url.href, {
      waitUntil: "domcontentloaded",
    });
    if (!response?.ok()) throw Error("Cannot load target");
    if (arg("--wait"))
      await page.waitForSelector(arg("--wait"), { timeout: 25000 });
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.waitForTimeout(850);
    if (
      !(await page
        .locator("body")
        .innerText()
        .then((t) => t.trim()))
    )
      throw Error("Empty page");
    const result = await page.evaluate(inspectPage);
    report.runs.push(result);
    if (arg("--shot"))
      await page.screenshot({ path: arg("--shot") + "-" + width + ".png" });
    await page.close();
  }
} finally {
  await browser.close();
}
report.checks = Object.fromEntries(
  Object.entries(patterns).filter(([k]) =>
    report.runs.some((r) => r.counters[k]),
  ),
);
const json = JSON.stringify(report, null, 2);
if (arg("--out")) writeFileSync(arg("--out"), json + "\n");
else console.log(json);
