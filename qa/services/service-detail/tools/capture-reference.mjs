import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(__dirname, "..", "reference-captures");
fs.mkdirSync(out, { recursive: true });

const viewports = [
  ["desktop-1440", 1440, 900],
  ["desktop-1280", 1280, 800],
  ["tablet-768", 768, 1024],
  ["mobile-390", 390, 844],
  ["mobile-360", 360, 800],
];

const browser = await chromium.launch({ headless: true });
const notes = {
  url: "https://www.hotel6000.ch/en",
  capturedAt: new Date().toISOString(),
  viewports: {},
  selection: null,
  motion: null,
};

for (const [name, w, h] of viewports) {
  const page = await browser.newPage({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    isMobile: w < 800,
    hasTouch: w < 800,
  });
  await page.goto("https://www.hotel6000.ch/en", {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await page.waitForTimeout(2000);
  try {
    await page.getByRole("button", { name: /Accept All/i }).click({ timeout: 2000 });
  } catch {
    /* cookie banner optional */
  }
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(out, `${name}-initial.png`) });

  const total = await page.evaluate(
    () => document.documentElement.scrollHeight - innerHeight,
  );
  const samples = [];
  for (let i = 0; i < 5; i++) {
    const y = Math.round((total * i) / 4);
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(out, `${name}-scroll-${String(i).padStart(2, "0")}.png`),
    });
    samples.push(
      await page.evaluate(() => ({
        y: scrollY,
        visible: [...document.querySelectorAll("h1,h2,img,[data-w-id]")]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return r.bottom > 0 && r.top < innerHeight;
          })
          .slice(0, 20)
          .map((e) => ({
            text: (e.innerText || "").slice(0, 50),
            transform: getComputedStyle(e).transform,
            opacity: getComputedStyle(e).opacity,
            transition: getComputedStyle(e).transition,
          })),
      })),
    );
  }

  if (name === "desktop-1440") {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(400);
    const links = page.locator("a:visible,button:visible");
    const count = Math.min(await links.count(), 6);
    for (let i = 0; i < count; i++) {
      try {
        await links.nth(i).hover({ timeout: 1500 });
        await page.waitForTimeout(400);
        await page.screenshot({
          path: path.join(out, `desktop-hover-${String(i).padStart(2, "0")}.png`),
        });
      } catch {
        /* skip unavailable hover targets */
      }
    }
    notes.selection = await page.evaluate(() => {
      const e = document.querySelector("h1");
      if (!e) return null;
      const r = document.createRange();
      r.selectNodeContents(e);
      const s = getSelection();
      s?.removeAllRanges();
      s?.addRange(r);
      const sel = getComputedStyle(e, "::selection");
      return {
        color: sel.color,
        background: sel.backgroundColor,
        text: e.innerText?.slice(0, 80),
      };
    });
    await page.screenshot({ path: path.join(out, "desktop-selection.png") });
    notes.motion = await page.evaluate(() => ({
      gsap: !!window.gsap,
      scrollTrigger: !!window.ScrollTrigger,
      webflow: !!window.Webflow,
      lenis: !!window.lenis,
    }));
  }

  notes.viewports[name] = { w, h, samples };
  await page.close();
}

fs.writeFileSync(path.join(out, "capture-notes.json"), JSON.stringify(notes, null, 2));
await browser.close();
console.log("capture done", out);
