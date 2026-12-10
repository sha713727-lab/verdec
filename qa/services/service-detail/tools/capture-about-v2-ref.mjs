import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const root = "c:/Users/apex/Downloads/vordech/.design-audit/verdec-about-v2/reference";
fs.mkdirSync(path.join(root, "screenshots"), { recursive: true });
const url = "https://mkvision.studio/over-ons/";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1431, height: 771 },
  deviceScaleFactor: 1,
});
await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
await page.waitForTimeout(2800);
try {
  await page.getByRole("button", { name: /Accept|Akkoord|Alles/i }).click({ timeout: 2500 });
} catch {
  /* optional */
}
await page.waitForTimeout(600);
await page.evaluate(() => document.fonts?.ready);
await page.screenshot({ path: path.join(root, "screenshots", "00-settled.png") });

const geometry = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return {
      sel,
      box: { x: r.x, y: r.y + scrollY, w: r.width, h: r.height },
      padding: s.padding,
      radius: s.borderRadius,
      bg: s.backgroundColor,
      color: s.color,
      font: s.fontFamily,
      size: s.fontSize,
      weight: s.fontWeight,
      tracking: s.letterSpacing,
      leading: s.lineHeight,
    };
  };
  return {
    scrollHeight: document.documentElement.scrollHeight,
    h1: pick("h1"),
    need: !!document.querySelector(".mk-need"),
    ttm: !!document.querySelector(".mk-ttm"),
    plogos: !!document.querySelector(".mk-plogos"),
    numbers: pick(".numbers-block"),
    values: pick(".mk-values"),
  };
});

const interactions = {
  viewport: { w: 1431, h: 771 },
  effects: [
    {
      id: "cta-geometry",
      note: "Accent filled rect CTAs with circular icon disc — DEFAULT hover 240-320ms",
    },
    {
      id: "benefits-asymmetric",
      note: "Four-track 3+2 empty grid confirmed in F04/F05 screenshots",
    },
    {
      id: "stats-gallery",
      note: "Combined dark composition; stats loop + photo drag rail independent",
    },
    {
      id: "logo-slider",
      note: "Two-row geometric shapes with drag cue — implement Draggable",
    },
  ],
  geometry,
};

const total = await page.evaluate(
  () => document.documentElement.scrollHeight - innerHeight,
);
for (let i = 0; i < 8; i++) {
  const y = Math.round((total * i) / 7);
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
  await page.waitForTimeout(400);
  await page.screenshot({
    path: path.join(root, "screenshots", `scroll-${String(i).padStart(2, "0")}.png`),
  });
}

fs.writeFileSync(path.join(root, "geometry.json"), JSON.stringify(geometry, null, 2));
fs.writeFileSync(
  path.join(root, "interactions.json"),
  JSON.stringify(interactions, null, 2),
);
fs.writeFileSync(
  path.join(root, "notes.md"),
  `# About V2 live capture\n\nCaptured ${new Date().toISOString()} at 1431×771.\nBenefits Mode: asymmetric 4-track per F04/F05 LOCKED frames.\nMotion DEFAULTS from VERDEC-ABOUT-STRICT-DESIGN-V2.md until hover/drag timings refined from recordings.\n`,
);

await browser.close();
console.log("v2 reference capture complete");
