import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { capture, analyze, trackLayout, validRun } from "./measure.mjs";
const args = process.argv.slice(2);
const option = (key, d) =>
  args.includes("--" + key) ? args[args.indexOf("--" + key) + 1] : d;
if (!args.length || args.includes("--help")) {
  console.log(
    'node scripts/refine.mjs URL --out view.json [--width 1440] [--height 900] [--wait ".hero h1"] [--channel msedge] [--scenario still|lab|hero] [--anchors "header,nav"] [--light] [--motion] [--focus ".section"] [--shot preview.png]\nUse a local project or Design Studio Pages. Report includes a viewport screenshot. Do not publish private data.',
  );
  process.exit(0);
}
const url = new URL(args[0]),
  width = +option("width", 1440),
  height = +option("height", 900),
  scenario = option("scenario", "still");
function allowed(u) {
  return (
    ["http:", "https:"].includes(u.protocol) &&
    !u.username &&
    !u.password &&
    (["127.0.0.1", "localhost", "[::1]"].includes(u.hostname) ||
      (u.origin === "https://ggbond2424648901.github.io" &&
        u.pathname.startsWith("/design-studio/")))
  );
}
if (
  !allowed(url) ||
  ![width, height].every((v) => Number.isInteger(v) && v >= 320 && v <= 3840) ||
  !["still", "lab", "hero"].includes(scenario)
)
  throw Error("Check URL, viewport or scenario");
const { chromium } = createRequire(path.resolve("package.json"))("playwright");
const browser = await chromium.launch({
  headless: true,
  channel: option("channel", undefined),
});
try {
  const page = await browser.newPage({
    viewport: { width, height },
    locale: "zh-CN",
    colorScheme: args.includes("--light") ? "light" : "dark",
    reducedMotion: args.includes("--motion") ? "no-preference" : "reduce",
    serviceWorkers: "block",
  });
  await page.route("**/*", (r) =>
    r.request().isNavigationRequest() &&
    r.request().frame() === page.mainFrame() &&
    !allowed(new URL(r.request().url()))
      ? r.abort()
      : r.continue(),
  );
  await page.goto(url.href, { waitUntil: "domcontentloaded" });
  if (option("wait"))
    await page.locator(option("wait")).first().waitFor({ timeout: 22000 });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  if (option("focus"))
    await page
      .locator(option("focus"))
      .first()
      .evaluate((n) =>
        n.scrollIntoView({ block: "center", behavior: "instant" }),
      );
  await page.waitForTimeout(750);
  const data = await page.evaluate(capture);
  const shot = await page.screenshot({ type: "png", animations: "disabled" });
  data.image = "data:image/png;base64," + shot.toString("base64");
  if (!validRun(data))
    throw Error("Check visible targets or screenshot size (max 9 MB)");
  const diagnostics = analyze(data);
  const selector = option("anchors", undefined);
  const anchors = selector || "header,header nav,.labTop10,.hero .runner";
  const stability = (await page.locator(anchors).count())
    ? await page.evaluate(trackLayout, { scenario, selector })
    : null;
  const report = {
    schema: "studio-refine/1",
    time: Date.now(),
    scenario,
    data,
    diagnostics,
    stability,
  };
  writeFileSync(option("out", "refine.json"), JSON.stringify(report), {
    flag: "wx",
  });
  if (option("shot")) writeFileSync(option("shot"), shot, { flag: "wx" });
  console.log(
    JSON.stringify({
      width,
      height,
      elements: data.boxes.length,
      overflow: data.overflow,
      groups: diagnostics.groups.length,
      variations: diagnostics.issues.length,
      hierarchy: diagnostics.warnings,
      drift: stability?.peak,
      missing: stability?.missing,
    }),
  );
} finally {
  await browser.close();
}
