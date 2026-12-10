import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const root =
  "c:/Users/apex/Downloads/vordech/.design-audit/verdec-about-v2/implementation";
fs.mkdirSync(path.join(root, "screenshots", "desktop-1431"), { recursive: true });
const url = "http://localhost:3000/about";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1431, height: 771 },
  deviceScaleFactor: 1,
});
await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(2800);
await page.screenshot({
  path: path.join(root, "screenshots", "desktop-1431", "F01-hero.png"),
});
const total = await page.evaluate(
  () => document.documentElement.scrollHeight - innerHeight,
);
const marks = [
  ["F02-story", 0.08],
  ["F03-values", 0.18],
  ["F04-benefits", 0.4],
  ["F05-benefits-bottom", 0.48],
  ["F06-social", 0.58],
  ["F07-gallery", 0.62],
  ["F08-work", 0.72],
];
for (const [name, pct] of marks) {
  await page.evaluate(
    ([yy]) => window.scrollTo({ top: yy, behavior: "instant" }),
    [Math.round(total * pct)],
  );
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(root, "screenshots", "desktop-1431", `${name}.png`),
  });
}
await browser.close();
console.log("v2 impl capture complete");
