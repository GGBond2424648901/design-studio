// Optional offline interaction tests. Install Playwright and set BRAND_BROWSER to a local channel.
import { chromium } from "playwright";
import { renderStudy } from "../src/stage12.mjs";
import { flagshipIds } from "../src/flagship13.mjs";
import assert from "node:assert/strict";
const journeys = {
  apple: ["go:compare", "pick:0", "tone:1", "tier:1", "go:review", "?Plus kit", "back", "?Finish"],
  nike: [
    "go:collection",
    "shoe:0",
    "size:1",
    "input=2",
    "add",
    "?Bag (2)",
    "resize",
    "?Bag (2)",
    "go:checkout",
    "order",
    "?Run ready",
  ],
  airbnb: ["go:map", "visit", "day:15", "input=4", "more", "reserve", "?15 – 19", "book", "?Trip saved"],
  bmw: ["go:models", "model", "interior", "power:1", "kit:0", "go:summary", "?Performance"],
  pinterest: ["pick:0", "save:0", "go:board", "?2 saved", "save:0", "?1 saved"],
  "linear.app": [
    "go:workspace",
    "#new=Studio 13",
    "add",
    "?Studio 13",
    "view:1",
    "issue:6",
    "#subject=Design reviewed",
    "move:2",
    "save",
    "?Design reviewed",
  ],
  stripe: ["go:dashboard", "tx", "go:confirm", "refund", "?Refunded", "go:dashboard"],
  figma: ["go:editor", "align", "undo", "go:present", "?Edit design"],
  claude: ["go:conversation", "textarea=Check 13", "send", "?Check 13", "new", "revisit:0", "?Check 13"],
  github: [
    "go:files",
    "file",
    "textarea=Local only",
    "review",
    "?Local only",
    "merge",
    "?Merged successfully",
  ],
  notion: [
    "tick:0",
    "go:workspace",
    "#task=Quality check",
    "add",
    "?Quality check",
    "checkbox",
    "new",
    "#subject=Draft 13",
    "open:0",
    "?Quality check",
  ],
  vercel: [
    "go:deploy",
    "#project=studio-13",
    "run",
    "promote",
    "go:history",
    "?studio-13",
    "job:0",
    "promote",
    "?Current production",
  ],
};
assert.deepEqual(Object.keys(journeys).sort(), flagshipIds.slice().sort());
const browser = await chromium.launch({ headless: true, channel: process.env.BRAND_BROWSER || "msedge" });
try {
  const failures = [];
  for (const width of [1024, 375]) {
    const page = await browser.newPage({
      viewport: { width, height: 700 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    await page.route(/^https?:/, (r) => r.abort());
    page.setDefaultTimeout(5000);
    page.on("pageerror", (e) => failures.push(e.message.slice(0, 200)));
    const q = (x) => page.locator(x).first();
    for (const [base, steps] of Object.entries(journeys)) {
      for (const angle of ["scene", "task", "story"]) {
        const { profile, html } = renderStudy({ base, angle });
        await page.goto("about:blank");
        await page.setContent(html);
        const route = angle === "story" ? "home" : profile.journey[angle];
        assert.equal(await q("#experience").getAttribute("data-page"), route, base + " " + angle);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), base);
      }
      assert(await page.evaluate(() => document.body.scrollHeight > innerHeight), base);
      for (const step of steps) {
        if (step === "resize") {
          await page.setViewportSize({ width: 790, height: 680 });
          await page.setViewportSize({ width, height: 700 });
        } else if (step === "checkbox") await page.locator("input[type=checkbox]").last().check();
        else if (step.startsWith("?"))
          assert((await q("body").innerText()).includes(step.slice(1)), base + " " + step);
        else if (step.includes("=")) {
          const [sel, text] = step.split("=");
          await q(sel).fill(text);
        } else {
          const [k, v] = step.split(":");
          await q('[data-act="' + k + '"]' + (v ? '[data-val="' + v + '"]' : "")).click();
        }
      }
      assert.deepEqual(failures, []);
      console.log("PASS", width, base);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
