import { chromium, devices } from "playwright";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "../../qa/about/interactive-cta");
const BASE = process.env.QA_BASE_URL ?? "http://localhost:3000";
const results = [];

function record(id, pass, detail) {
  results.push({ id, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"} ${id}: ${detail}`);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${BASE}/about`, { waitUntil: "networkidle" });
  await page.locator("[data-interactive-cta]").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);

  const layout = await page.evaluate(() => {
    const section = document.querySelector("[data-interactive-cta]");
    const inner = section?.firstElementChild;
    const style = inner ? getComputedStyle(inner) : null;
    const tiles = [...document.querySelectorAll("[data-dept-tile]")];
    return {
      cols: style?.gridTemplateColumns ?? "",
      tileCount: tiles.length,
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      physics: document.querySelector("[data-interactive-cta] .stage, [data-physics]")
        ?.closest("[data-interactive-cta]")
        ?.querySelector("[data-physics], [class*='stage']")
        ?.getAttribute("data-physics"),
    };
  });

  // physics attr is on stage
  const physicsReady = await page.locator("[data-physics='ready']").count();
  record(
    "desktop-layout",
    layout.tileCount === 6 && !layout.overflowX,
    `tiles=${layout.tileCount} cols=${layout.cols} overflow=${layout.overflowX} physicsReady=${physicsReady}`,
  );

  await page.screenshot({
    path: join(__dirname, "capture-desktop-1440.png"),
    fullPage: false,
  });

  // Click select
  const finance = page.locator('[data-dept-tile="finance"]');
  await finance.click({ force: true });
  await page.waitForTimeout(200);
  const pressed = await finance.getAttribute("aria-pressed");
  const status = await page.locator("[aria-live='polite']").innerText();
  const ctaHref = await page
    .locator("[data-interactive-cta] a[href*='/contact']")
    .first()
    .getAttribute("href");
  record(
    "click-select",
    pressed === "true" && status.includes("Finance") && ctaHref?.includes("service=finance"),
    `pressed=${pressed} status=${status.trim()} href=${ctaHref}`,
  );

  // Drag should not toggle off if we drag — start from selected, drag travel, check still selected or at least no nav
  const before = await finance.evaluate((el) => el.style.transform);
  const box = await finance.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + 80, box.y + box.height / 2 - 40, {
      steps: 12,
    });
    await page.mouse.up();
    await page.waitForTimeout(400);
  }
  const after = await finance.evaluate((el) => el.style.transform);
  const stillPressed = await finance.getAttribute("aria-pressed");
  record(
    "drag-move",
    before !== after && stillPressed === "true",
    `before=${before} after=${after} pressed=${stillPressed}`,
  );

  // Collision: move finance into technology and check technology transform changed
  const tech = page.locator('[data-dept-tile="technology"]');
  const techBefore = await tech.evaluate((el) => el.style.transform);
  const techBox = await tech.boundingBox();
  const finBox = await finance.boundingBox();
  if (finBox && techBox) {
    await page.mouse.move(finBox.x + finBox.width / 2, finBox.y + finBox.height / 2);
    await page.mouse.down();
    await page.mouse.move(techBox.x + techBox.width / 2, techBox.y + techBox.height / 2, {
      steps: 16,
    });
    await page.mouse.up();
    await page.waitForTimeout(600);
  }
  const techAfter = await tech.evaluate((el) => el.style.transform);
  record(
    "collision",
    techBefore !== techAfter,
    `techBefore=${techBefore} techAfter=${techAfter}`,
  );

  // Bounds: centers stay inside stage (AABB of rotated pills may overhang slightly)
  await page.waitForTimeout(1500);
  const inBounds = await page.evaluate(() => {
    const stage = document.querySelector("[data-physics='ready']");
    if (!stage) {
      return { ok: false, detail: "no stage" };
    }
    const sr = stage.getBoundingClientRect();
    const outliers = [...stage.querySelectorAll("[data-dept-tile]")]
      .map((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const ok =
          cx >= sr.left + 2 &&
          cx <= sr.right - 2 &&
          cy >= sr.top + 2 &&
          cy <= sr.bottom - 2;
        return { id: el.getAttribute("data-dept-tile"), cx, cy, ok };
      })
      .filter((item) => !item.ok);
    return { ok: outliers.length === 0, outliers };
  });
  record("bounds", inBounds.ok, JSON.stringify(inBounds));

  // Mobile 390
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "networkidle" });
  await page.locator("[data-interactive-cta]").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  const mobile = await page.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    tiles: document.querySelectorAll("[data-dept-tile]").length,
    stacked:
      getComputedStyle(
        document.querySelector("[data-interactive-cta]")?.firstElementChild,
      ).gridTemplateColumns.split(" ").length === 1,
  }));
  await page.screenshot({ path: join(OUT_DIR, "capture-mobile-390.png") });
  record(
    "mobile-390",
    mobile.tiles === 6 && !mobile.overflowX && mobile.stacked,
    JSON.stringify(mobile),
  );

  // Reduced motion
  const context = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1280, height: 800 },
  });
  const rmPage = await context.newPage();
  await rmPage.goto(`${BASE}/about`, { waitUntil: "networkidle" });
  await rmPage.locator("[data-interactive-cta]").scrollIntoViewIfNeeded();
  await rmPage.waitForTimeout(500);
  const rmPhysics = await rmPage.locator("[data-physics='ready']").count();
  const rmTiles = await rmPage.locator("[data-dept-tile]").count();
  await rmPage.locator('[data-dept-tile="hosting"]').click();
  const rmHref = await rmPage
    .locator("[data-interactive-cta] a[href*='/contact']")
    .first()
    .getAttribute("href");
  record(
    "reduced-motion",
    rmPhysics === 0 && rmTiles === 6 && rmHref?.includes("service=hosting"),
    `physicsReady=${rmPhysics} tiles=${rmTiles} href=${rmHref}`,
  );
  await context.close();

  await browser.close();

  const summary = {
    base: BASE,
    deps: { "matter-js": "0.20.0", gsap: "3.15.1" },
    tokens: {
      panel: "--about-accent / --signal #9cc41c",
      ink: "--about-navy #0f1322",
      paper: "--about-paper / --paper #f0eee7",
    },
    results,
    passed: results.every((r) => r.pass),
  };
  writeFileSync(join(OUT_DIR, "QA-RESULTS.json"), JSON.stringify(summary, null, 2));
  writeFileSync(
    join(OUT_DIR, "QA-REPORT.md"),
    [
      "# Interactive CTA QA",
      "",
      `Base: ${BASE}`,
      `Overall: ${summary.passed ? "PASS" : "FAIL"}`,
      "",
      ...results.map((r) => `- ${r.pass ? "PASS" : "FAIL"} **${r.id}**: ${r.detail}`),
      "",
      "## Tokens",
      `- Lime panel: ${summary.tokens.panel}`,
      `- Ink: ${summary.tokens.ink}`,
      `- Paper: ${summary.tokens.paper}`,
      "",
      "## Notes",
      "- Safari / iOS touch: not executed in this headless Chromium run.",
      "- FPS profiling: not instrumented; visual settle observed in automation delays.",
      "",
    ].join("\n"),
  );

  if (!summary.passed) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
