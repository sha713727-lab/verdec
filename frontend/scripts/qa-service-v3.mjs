import { chromium, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";

const out = ".design-audit/v3-qa";
fs.mkdirSync(out, { recursive: true });
const slugs = [
  "truck-dispatch",
  "finance-accounting",
  "technology-services",
];
const report = [];

function assetPath(src) {
  try {
    const u = new URL(src, "http://localhost:3000");
    if (u.pathname.includes("/_next/image")) {
      return decodeURIComponent(u.searchParams.get("url") || "");
    }
    return u.pathname;
  } catch {
    return src;
  }
}

async function checkDetail(page, slug, label) {
  const h1 = await page.locator("h1").first().innerText();
  const service = await page.locator("[data-service]").getAttribute("data-service");
  const count = await page.locator("[data-image-slot]").count();
  for (let i = 0; i < count; i += 1) {
    const el = page.locator("[data-image-slot]").nth(i);
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
  }
  const slots = await page.locator("[data-image-slot]").evaluateAll((els) =>
    els.map((el) => {
      const img = el.querySelector("img");
      return {
        slot: el.getAttribute("data-image-slot"),
        src: img?.currentSrc || img?.getAttribute("src") || "",
        natural: img ? [img.naturalWidth, img.naturalHeight] : [0, 0],
      };
    }),
  );
  const decoded = slots.map((s) => ({
    ...s,
    path: assetPath(s.src),
  }));
  const bad = decoded.filter(
    (s) =>
      !s.path.includes(`/vordec-services/${slug}/`) ||
      !s.path.includes(`/${s.slot}.webp`) ||
      s.natural[0] < 2,
  );
  const paths = decoded.map((s) => s.path);
  const dups = paths.filter((s, i, a) => a.indexOf(s) !== i);
  const railCards = await page.locator(".vd-carousel-slide").count();
  report.push({
    label,
    slug,
    h1,
    service,
    slotCount: slots.length,
    railCards,
    bad: bad.map((b) => b.slot),
    dups: [...new Set(dups)],
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(out, `${label}.png`) });
  await page.evaluate(() =>
    window.scrollTo(0, Math.min(1800, document.body.scrollHeight / 3)),
  );
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(out, `${label}-mid.png`) });
  return (
    bad.length === 0 &&
    dups.length === 0 &&
    service === slug &&
    slots.length >= 17 &&
    railCards === 5
  );
}

const browser = await chromium.launch();
const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desk.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("response", (r) => {
  if (r.status() >= 400 && r.url().includes("vordec-services")) {
    errors.push(`${r.status()} ${r.url()}`);
  }
});

await page.goto("http://localhost:3000/services", { waitUntil: "networkidle" });
await page.screenshot({ path: path.join(out, "listing-desktop.png") });

let pass = true;
for (const slug of slugs) {
  await page.goto("http://localhost:3000/services", {
    waitUntil: "domcontentloaded",
  });
  const anchors = page.locator("a[href]");
  let clicked = false;
  const n = await anchors.count();
  for (let i = 0; i < n; i += 1) {
    const el = anchors.nth(i);
    const h = await el.evaluate((e) => e.getAttribute("href"));
    if (h === `/services/${slug}` || h?.endsWith(`/services/${slug}`)) {
      if (await el.isVisible()) {
        await el.click();
        clicked = true;
        break;
      }
    }
  }
  if (!clicked) {
    await page.goto(`http://localhost:3000/services/${slug}`, {
      waitUntil: "networkidle",
    });
    report.push({ slug, warn: "direct navigation; card click missed" });
  } else {
    await page.waitForURL(
      (u) => u.pathname.replace(/\/$/, "") === `/services/${slug}`,
      { timeout: 15000 },
    );
  }
  await page.waitForTimeout(700);
  const ok = await checkDetail(page, slug, `desk-${slug}`);
  if (!ok) pass = false;
}

const mob = await browser.newContext({ ...devices["iPhone 12"] });
const mp = await mob.newPage();
for (const slug of slugs) {
  await mp.goto(`http://localhost:3000/services/${slug}`, {
    waitUntil: "networkidle",
  });
  await mp.waitForTimeout(500);
  await mp.screenshot({ path: path.join(out, `mob-${slug}.png`) });
  await mp.evaluate(() => window.scrollTo(0, 900));
  await mp.waitForTimeout(350);
  await mp.screenshot({ path: path.join(out, `mob-${slug}-mid.png`) });
}

fs.writeFileSync(
  path.join(out, "qa-report.json"),
  JSON.stringify({ pass, errors, report }, null, 2),
);
console.log(JSON.stringify({ pass, errorCount: errors.length }, null, 2));
for (const r of report) {
  console.log(
    r.warn || r.slug,
    r.h1?.slice(0, 42) || "",
    "slots",
    r.slotCount,
    "rail",
    r.railCards,
    "bad",
    r.bad,
    "dups",
    r.dups?.length || 0,
  );
}
await browser.close();
process.exitCode = pass && errors.length === 0 ? 0 : 1;
