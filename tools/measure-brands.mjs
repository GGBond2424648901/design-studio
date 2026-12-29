// Run with node tools/measure-brands.mjs after changing a scene. No network or login.
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
import assert from "node:assert/strict";
import { specs } from "../src/brands.mjs";
import { renderStudy } from "../src/stage12.mjs";
const signatures = {},
  errors = [];
const browser = await chromium.launch({ headless: true, channel: process.env.BRAND_BROWSER || "msedge" });
try {
  const queue = specs.slice();
  const worker = async () => {
    const p = await browser.newPage({ reducedMotion: "reduce", serviceWorkers: "block" });
    await p.route(/^https?:/, (route) => route.abort());
    p.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));
    for (let item; (item = queue.shift());) {
      const { id } = item;
      const { html, files13 } = renderStudy({ base: id });
      const views = [];
      for (const [width, height] of [
        [1024, 680],
        [375, 700],
      ]) {
        await p.setViewportSize({ width, height });
        await p.goto("about:blank");
        await p.setContent(html);
        if (files13)
          assert.equal(
            await p.locator("#experience").getAttribute("data-page"),
            "home",
            id + " " + errors.join(","),
          );
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all([...document.images].map((i) => i.decode()));
        });
        if (id === "nike")
          assert(
            await p.evaluate(() => {
              const shot = document.querySelector(".shoeShot").getBoundingClientRect();
              const cta = document.querySelector(".campaign button").getBoundingClientRect();
              return [shot, cta].every(
                (rect) =>
                  rect.width > 0 &&
                  document
                    .elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
                    ?.matches(".shoeShot,.campaign button"),
              );
            }),
            "Campaign image or CTA obscured at " + width,
          );
        const mask = await p.evaluate(() => {
          const cells = Array(14 * 12).fill(0);
          for (const el of document.querySelectorAll(
            "button,input,textarea,h1,h2,h3,p,svg,img,canvas,video",
          )) {
            const { x, y, width: w, height: h } = el.getBoundingClientRect();
            if (!w || !h || getComputedStyle(el).visibility === "hidden") continue;
            const group = el.matches("button,input,textarea")
              ? 1
              : el.matches("h1,h2,h3")
                ? 2
                : el.matches("p")
                  ? 4
                  : 8;
            for (
              let j = Math.max(0, Math.floor((12 * y) / innerHeight));
              j < Math.min(12, (12 * (y + h)) / innerHeight);
              j++
            )
              for (
                let i = Math.max(0, Math.floor((14 * x) / innerWidth));
                i < Math.min(14, (14 * (x + w)) / innerWidth);
                i++
              ) {
                const left = Math.floor((14 * x) / innerWidth),
                  right = Math.floor((14 * (x + w)) / innerWidth);
                const top = Math.floor((12 * y) / innerHeight),
                  bottom = Math.floor((12 * (y + h)) / innerHeight);
                if (i === left || i === right || j === top || j === bottom) cells[j * 14 + i] |= group;
              }
          }
          return cells.map((x) => x.toString(16)).join("");
        });
        const png = await p.screenshot({ animations: "disabled" });
        if (process.env.BRAND_QA && files13)
          fs.writeFileSync(process.env.BRAND_QA + "/" + id + "-" + width + ".png", png);
        const gray = await sharp(png).greyscale().resize(64, 48, { fit: "fill" }).raw().toBuffer();
        let edges = "";
        for (let j = 0; j < 12; j++)
          for (let i = 0; i < 16; i++) {
            let total = 0;
            for (let y = 0; y < 4; y++)
              for (let x = 0; x < 4; x++) {
                const k = (j * 4 + y) * 64 + i * 4 + x;
                if (k % 64) total += Math.abs(gray[k] - gray[k - 1]);
                if (k >= 64) total += Math.abs(gray[k] - gray[k - 64]);
              }
            edges += Math.min(15, Math.round(Math.sqrt(total / 12))).toString(16);
          }
        views.push([edges, mask]);
      }
      signatures[id] = views;
    }
  };
  await Promise.all([worker(), worker(), worker()]);
} finally {
  await browser.close();
}
assert.deepEqual(errors, []);
fs.writeFileSync(
  new URL("../src/visual13.json", import.meta.url),
  JSON.stringify(Object.fromEntries(specs.map((x) => [x.id, signatures[x.id]]))) + "\n",
);
console.log("Measured", specs.length, "studies at two widths");
