import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "individual-v2", "reference-captures");
fs.mkdirSync(out, { recursive: true });
const base = "http://localhost:3010";
const routes = [
  ["flight-booking", "/vordec-services/flight-booking/"],
  ["truck-dispatch", "/vordec-services/truck-dispatch/"],
  ["finance-accounting", "/vordec-services/finance-accounting/"],
  ["technology-services", "/vordec-services/technology-services/"],
];
const browser = await chromium.launch({ headless: true });
const notes = { routes: {}, unknown: null, picker: null, home: null, contact: null };

for (const [slug, assetPrefix] of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`${base}/services/${slug}`, { waitUntil: "networkidle", timeout: 60000 });
  const data = await page.evaluate(({ slug, assetPrefix }) => {
    const main = document.querySelector("main.vd-detail");
    const imgs = [...document.querySelectorAll("main img")].map((img) => ({
      slot: img.closest("[data-image-slot]")?.getAttribute("data-image-slot"),
      src: img.currentSrc || img.getAttribute("src"),
      naturalWidth: img.naturalWidth,
      complete: img.complete,
    }));
    const wrong = imgs.filter((i) => i.src && !i.src.includes(assetPrefix.replace(/\/$/, "")) && !i.src.includes("_next/image"));
    // next/image wraps — check decoded URL param
    const wrongDecoded = imgs.filter((i) => {
      try {
        const u = new URL(i.src, location.origin);
        const inner = u.searchParams.get("url");
        if (!inner) return !i.src.includes(slug);
        return !decodeURIComponent(inner).includes(`/vordec-services/${slug}/`);
      } catch { return true; }
    });
    return {
      dataService: main?.getAttribute("data-service"),
      h1: document.querySelector("h1")?.textContent?.trim(),
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      imgs,
      wrongDecoded,
      cta: [...document.querySelectorAll("a")].find((a) => /Contact about/i.test(a.textContent || ""))?.getAttribute("href"),
    };
  }, { slug, assetPrefix });
  await page.screenshot({ path: path.join(out, `v2-${slug}.png`) });
  notes.routes[slug] = { ...data, consoleErrors: errors };
  await page.close();
}

const page = await browser.newPage();
const res404 = await page.goto(`${base}/services/web-hosting`, { waitUntil: "domcontentloaded" });
notes.unknown = { status: res404?.status(), h1: await page.locator("h1").first().textContent().catch(() => null) };
await page.goto(`${base}/services`, { waitUntil: "networkidle" });
notes.picker = await page.evaluate(() => [...document.querySelectorAll("a[href^='/services/']")].map((a) => a.getAttribute("href")));
await page.goto(`${base}/`, { waitUntil: "networkidle" });
notes.home = { title: await page.title(), ok: true };
await page.goto(`${base}/contact`, { waitUntil: "networkidle" });
notes.contact = { title: await page.title(), form: !!(await page.locator("form").count()) };
fs.writeFileSync(path.join(out, "v2-qa-notes.json"), JSON.stringify(notes, null, 2));
await browser.close();
console.log(JSON.stringify(notes, null, 2));

