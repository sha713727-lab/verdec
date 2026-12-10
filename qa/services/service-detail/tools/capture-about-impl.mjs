import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const root =
  "c:/Users/apex/Downloads/vordech/.design-audit/verdec-about/implementation";
const url = "http://localhost:3000/about";
for (const vp of ["desktop-1440", "mobile-390"]) {
  fs.mkdirSync(path.join(root, "screenshots", vp), { recursive: true });
}

const browser = await chromium.launch({ headless: true });

async function capture(name, w, h, isMobile) {
  const page = await browser.newPage({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    isMobile,
    hasTouch: isMobile,
  });
  await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(2800);
  await page.screenshot({
    path: path.join(root, "screenshots", name, "00-initial.png"),
  });
  const total = await page.evaluate(
    () => document.documentElement.scrollHeight - innerHeight,
  );
  for (let i = 0; i < 6; i++) {
    const y = Math.round((total * i) / 5);
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(
        root,
        "screenshots",
        name,
        `scroll-${String(i).padStart(2, "0")}.png`,
      ),
    });
  }
  await page.close();
}

await capture("desktop-1440", 1440, 900, false);
await capture("mobile-390", 390, 844, true);
await browser.close();
console.log("impl capture complete");
