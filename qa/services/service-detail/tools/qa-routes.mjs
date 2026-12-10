import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "reference-captures");
const routes = ["flight-booking","truck-dispatch","finance-accounting","technology-services"];
const browser = await chromium.launch({ headless: true });
const notes = { routes: {}, selection: null, reducedMotion: null };
for (const slug of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`http://localhost:3010/services/${slug}`, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(out, `vordech-${slug}-desktop.png`), fullPage: false });
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(out, `vordech-${slug}-mid.png`) });
  const cta = await page.evaluate(() => [...document.querySelectorAll("a")].find(a => /Contact about/i.test(a.textContent||""))?.getAttribute("href"));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  notes.routes[slug] = { cta, overflow, title: await page.title() };
  await page.close();
}
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://localhost:3010/services/finance-accounting", { waitUntil: "networkidle" });
await page.screenshot({ path: path.join(out, "vordech-finance-mobile.png") });
await page.emulateMedia({ reducedMotion: "reduce" });
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(500);
notes.reducedMotion = await page.evaluate(() => ({
  animating: document.querySelectorAll(".is-animating,.is-entering").length,
  parallaxShift: getComputedStyle(document.querySelector(".parallax")||document.body).getPropertyValue("--vd-shift"),
}));
await page.screenshot({ path: path.join(out, "vordech-finance-reduced-motion.png") });
await page.close();
const selPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await selPage.goto("http://localhost:3010/services/truck-dispatch", { waitUntil: "networkidle" });
notes.selection = await selPage.evaluate(() => {
  const h1 = document.querySelector("h1");
  if (!h1) return null;
  const r = document.createRange(); r.selectNodeContents(h1);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  const cs = getComputedStyle(h1, "::selection");
  return { color: cs.color, background: cs.backgroundColor };
});
await selPage.screenshot({ path: path.join(out, "vordech-selection.png") });
await selPage.goto("http://localhost:3010/services", { waitUntil: "networkidle" });
const pickerHrefs = await selPage.evaluate(() => [...document.querySelectorAll("a[href^='/services/']")].map(a => a.getAttribute("href")));
notes.pickerHrefs = [...new Set(pickerHrefs)];
await selPage.screenshot({ path: path.join(out, "vordech-services-picker.png") });
await selPage.close();
fs.writeFileSync(path.join(out, "vordech-qa-notes.json"), JSON.stringify(notes, null, 2));
await browser.close();
console.log(JSON.stringify(notes, null, 2));
