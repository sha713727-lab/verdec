import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const out = path.resolve("c:/Users/apex/Downloads/vordech/.design-audit/v4-qa");
fs.mkdirSync(out, { recursive: true });

const report = { routes: [], flight404: null, errors: [] };
const viewports = [
  { name: "1440x900", width: 1440, height: 900 },
  { name: "390x844", width: 390, height: 844 },
];
const slugs = [
  "truck-dispatch",
  "finance-accounting",
  "technology-services",
];

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (e) => report.errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") report.errors.push(m.text());
});

await page.goto("http://localhost:3000/services", {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.screenshot({
  path: path.join(out, "services-listing-1440.png"),
  fullPage: false,
});
const cards = await page.locator('a[href^="/services/"]').all();
const hrefs = [];
for (const c of cards) hrefs.push(await c.getAttribute("href"));
report.listingHrefs = [...new Set(hrefs)];

const flight = await page.goto(
  "http://localhost:3000/services/flight-booking",
  { waitUntil: "domcontentloaded", timeout: 30000 },
);
report.flight404 = { status: flight?.status(), url: page.url() };
await page.screenshot({ path: path.join(out, "flight-booking-status.png") });

for (const slug of slugs) {
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto(`http://localhost:3000/services/${slug}`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page.waitForTimeout(600);
    const sections = await page.evaluate(() => {
      const ids = [
        "hero",
        "intro",
        "editorial-intro",
        "capabilities",
        "story-one",
        "story-two",
        "outcome",
        "enquiry",
      ];
      const geom = {};
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) {
          geom[id] = null;
          continue;
        }
        const r = el.getBoundingClientRect();
        geom[id] = {
          w: Math.round(r.width),
          h: Math.round(r.height),
          top: Math.round(r.top),
        };
      }
      const ratio = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          w: Math.round(r.width),
          h: Math.round(r.height),
          ratio: +(r.width / r.height).toFixed(3),
        };
      };
      const shell = document.querySelector(".vd-shell");
      return {
        geom,
        shellW: shell ? Math.round(shell.getBoundingClientRect().width) : null,
        viewportW: window.innerWidth,
        b01: ratio(document.querySelector('[data-image-slot="b01"]')),
        b02: ratio(document.querySelector('[data-image-slot="b02"]')),
        b03: ratio(document.querySelector('[data-image-slot="b03"]')),
        carousel: ratio(
          document.querySelector('.vd-carousel-slide[data-role="active"]'),
        ),
        related: [
          ...document.querySelectorAll('.vd-discover a[href^="/services/"]'),
        ].map((a) => a.getAttribute("href")),
        hasFlightText: /flight/i.test(document.body.innerText),
      };
    });
    await page.screenshot({
      path: path.join(out, `${slug}-${vp.name}-hero.png`),
    });
    await page.locator("#editorial-intro").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(out, `${slug}-${vp.name}-editorial.png`),
    });
    await page.locator("#capabilities").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const next = page.locator(".vd-carousel-next");
    if (await next.count()) {
      await next.click();
      await page.waitForTimeout(700);
    }
    await page.screenshot({
      path: path.join(out, `${slug}-${vp.name}-capabilities.png`),
    });
    report.routes.push({ slug, viewport: vp.name, ...sections });
  }
}

const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const rp = await ctx.newPage();
await rp.goto("http://localhost:3000/services/truck-dispatch", {
  waitUntil: "networkidle",
});
await rp.waitForTimeout(500);
report.reducedMotion = await rp.evaluate(() => {
  const reveals = [...document.querySelectorAll("[data-reveal]")];
  return {
    revealVisible: reveals.every(
      (el) => getComputedStyle(el).opacity === "1",
    ),
    carouselPresent: !!document.querySelector(".vd-carousel"),
  };
});
await rp.screenshot({
  path: path.join(out, "truck-dispatch-reduced-motion.png"),
});
await ctx.close();

fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
console.log(
  JSON.stringify(
    {
      listing: report.listingHrefs,
      flight: report.flight404,
      errors: report.errors.slice(0, 10),
      routes: report.routes.length,
      reduced: report.reducedMotion,
      sample: report.routes[0],
    },
    null,
    2,
  ),
);
await browser.close();
