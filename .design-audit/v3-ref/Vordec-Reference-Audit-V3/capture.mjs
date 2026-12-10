/**
 * Node port of capture.py — Python unavailable on this machine.
 * Same evidence: scroll geometry JSON + screenshots for reference and local.
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(
  path.join(
    __dirname,
    "../../../frontend/package.json",
  ),
);
const { chromium } = require("playwright");
const REF = "https://www.hotel6000.ch/en";
const SIZES = [
  [1440, 900],
  [1280, 800],
  [768, 1024],
  [390, 844],
];

function readGeometry() {
  const props = [
    "display",
    "position",
    "overflow",
    "objectFit",
    "objectPosition",
    "aspectRatio",
    "borderRadius",
    "width",
    "height",
    "maxWidth",
    "minHeight",
    "margin",
    "padding",
    "gap",
    "gridTemplateColumns",
    "transform",
    "opacity",
    "clipPath",
    "transitionDuration",
    "transitionTimingFunction",
    "zIndex",
    "fontFamily",
    "fontSize",
    "fontWeight",
    "lineHeight",
    "letterSpacing",
    "backgroundColor",
    "color",
  ];
  const pathOf = (e) => {
    const a = [];
    let node = e;
    while (node && node.nodeType === 1) {
      const p = node.parentElement;
      const i = p ? [...p.children].indexOf(node) + 1 : 1;
      a.unshift(`${node.tagName.toLowerCase()}:nth-child(${i})`);
      node = p;
    }
    return a.join(" > ");
  };
  const box = (e) => {
    const r = e.getBoundingClientRect();
    const s = getComputedStyle(e);
    const css = {};
    for (const k of props) css[k] = s[k];
    return {
      selector: pathOf(e),
      tag: e.tagName,
      id: e.id,
      classes: typeof e.className === "string" ? e.className : "",
      rect: {
        x: r.x,
        y: r.y,
        documentX: r.x + window.scrollX,
        documentY: r.y + window.scrollY,
        w: r.width,
        h: r.height,
      },
      css,
    };
  };
  const assets = [...document.querySelectorAll("img,video")].map((e) => {
    let p = e.parentElement;
    const ancestors = [];
    for (let i = 0; p && i < 5; i += 1, p = p.parentElement) {
      ancestors.push(box(p));
    }
    return {
      ...box(e),
      src: e.currentSrc || e.src || "",
      alt: e.alt || "",
      natural: [e.naturalWidth || 0, e.naturalHeight || 0],
      ancestors,
    };
  });
  const headings = [...document.querySelectorAll("h1,h2,h3")].map((e) => ({
    ...box(e),
    text: (e.textContent || "").trim().slice(0, 160),
  }));
  const sections = [...document.querySelectorAll("main,section,[role='region']")].map(
    box,
  );
  return {
    url: location.href,
    viewport: [window.innerWidth, window.innerHeight],
    scrollY: window.scrollY,
    documentHeight: document.documentElement.scrollHeight,
    documentWidth: document.documentElement.scrollWidth,
    assets,
    headings,
    sections,
    selection: {
      bg: getComputedStyle(document.body, "::selection").backgroundColor,
      fg: getComputedStyle(document.body, "::selection").color,
    },
  };
}

function save(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

async function capturePage(page, folder, { motion }) {
  fs.mkdirSync(folder, { recursive: true });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  const height = page.viewportSize().height;
  let y = 0;
  let index = 0;
  const records = [];
  while (index < 80) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await page.waitForTimeout(500);
    const early = await page.evaluate(readGeometry);
    let settled = early;
    if (motion) {
      await page.waitForTimeout(650);
      settled = await page.evaluate(readGeometry);
    }
    await page.screenshot({ path: path.join(folder, `scroll-${String(index).padStart(2, "0")}.png`) });
    save(path.join(folder, `scroll-${String(index).padStart(2, "0")}.json`), { early, settled });
    records.push({
      index,
      y: settled.scrollY,
      documentHeight: settled.documentHeight,
    });
    const bottom = Math.max(0, settled.documentHeight - height);
    if (settled.scrollY >= bottom - 3) break;
    const nextY = Math.min(y + Math.round(height * 0.72), bottom);
    if (nextY <= y) break;
    y = nextY;
    index += 1;
  }
  save(path.join(folder, "scroll-index.json"), records);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(500);
  await page.screenshot({
    path: path.join(folder, "full-page.png"),
    fullPage: true,
  });
  save(path.join(folder, "geometry-top.json"), await page.evaluate(readGeometry));

  if (page.viewportSize().width >= 1024) {
    const candidates = page.locator(
      "main a, main button, main img, section a, section button, section img, h1",
    );
    const count = await candidates.count();
    let taken = 0;
    for (let i = 0; i < Math.min(count, 250) && taken < 16; i += 1) {
      const el = candidates.nth(i);
      if (!(await el.isVisible().catch(() => false))) continue;
      try {
        await el.scrollIntoViewIfNeeded({ timeout: 2500 });
        await page.waitForTimeout(300);
        const r = await el.boundingBox();
        if (!r || r.width < 30 || r.height < 15) continue;
        await page.mouse.move(1, 1);
        await page.waitForTimeout(350);
        const read = () =>
          el.evaluate((e) =>
            [e, e.parentElement, ...e.querySelectorAll("img,svg,span")]
              .filter(Boolean)
              .slice(0, 12)
              .map((n) => ({
                tag: n.tagName,
                classes: String(n.className),
                transform: getComputedStyle(n).transform,
                opacity: getComputedStyle(n).opacity,
                transition: getComputedStyle(n).transition,
                rect: n.getBoundingClientRect().toJSON(),
              })),
          );
        const before = await read();
        await el.hover({ timeout: 2000 });
        const samples = [];
        const start = Date.now();
        for (const delay of [0, 100, 200, 400, 800]) {
          const remaining = delay - (Date.now() - start);
          if (remaining > 0) await page.waitForTimeout(remaining);
          samples.push({ ms: Date.now() - start, state: await read() });
        }
        const text = ((await el.innerText().catch(() => "")) || "").slice(0, 100);
        save(path.join(folder, `hover-${String(taken).padStart(2, "0")}.json`), {
          before,
          samples,
          text,
        });
        await page.screenshot({
          path: path.join(folder, `hover-${String(taken).padStart(2, "0")}.png`),
        });
        taken += 1;
      } catch {
        /* skip */
      }
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const quick = args.includes("--quick");
  const headed = args.includes("--headed");
  const referenceOnly = args.includes("--reference-only");
  const localOnly = args.includes("--local-only");
  let local = "http://localhost:3000/services";
  const localIdx = args.indexOf("--local");
  if (localIdx >= 0 && args[localIdx + 1]) local = args[localIdx + 1];
  const out = path.join(__dirname, "audit-capture");
  fs.mkdirSync(out, { recursive: true });
  const fail = [];
  const sizes = quick ? SIZES.slice(0, 1) : SIZES;

  const browser = await chromium.launch({ headless: !headed });
  for (const [w, h] of sizes) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      deviceScaleFactor: 1,
      hasTouch: w < 768,
      isMobile: w < 768,
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(`HTTP ${r.status()} ${r.url()}`);
    });

    const targets = [];
    if (!localOnly) targets.push(["reference", REF]);
    if (!referenceOnly) targets.push(["local-listing", local]);

    for (const [name, url] of targets) {
      const folder = path.join(out, `${w}x${h}`, name);
      errors.length = 0;
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
        // Consent: click common accept if visible (no DOM rewrite of banner content)
        const consent = page.getByRole("button", {
          name: /accept|agree|allow|ok|got it|verstanden|akzept/i,
        });
        if (await consent.first().isVisible({ timeout: 2500 }).catch(() => false)) {
          await consent.first().click({ timeout: 3000 }).catch(() => undefined);
          await page.waitForTimeout(800);
        }
        await capturePage(page, folder, { motion: !quick });
        if (name === "local-listing") {
          const links = await page.locator("a[href]").evaluateAll((es) =>
            es.map((e) => ({ href: e.href, text: e.innerText.trim() })),
          );
          const base = new URL(local);
          const prefix = `${base.pathname.replace(/\/$/, "")}/`;
          const routes = [
            ...new Set(
              links
                .map((l) => l.href.split("#")[0])
                .filter((href) => {
                  try {
                    const u = new URL(href);
                    return (
                      u.host === base.host &&
                      u.pathname.startsWith(prefix) &&
                      u.pathname.replace(/\/$/, "") !==
                        base.pathname.replace(/\/$/, "")
                    );
                  } catch {
                    return false;
                  }
                }),
            ),
          ];
          save(path.join(folder, "detail-routes.json"), routes);
          if (routes.length !== 4) {
            fail.push({
              viewport: w,
              error: `Expected four detail hrefs, found ${routes.length}`,
            });
          }
          for (let j = 0; j < routes.length; j += 1) {
            const route = routes[j];
            const dest = path.join(out, `${w}x${h}`, `local-detail-${String(j + 1).padStart(2, "0")}`);
            errors.length = 0;
            try {
              await page.goto(local, { waitUntil: "domcontentloaded" });
              const anchors = page.locator("a[href]");
              const n = await anchors.count();
              let matched = false;
              for (let k = 0; k < n; k += 1) {
                const el = anchors.nth(k);
                const href = await el.evaluate((e) => e.href.split("#")[0]);
                if (href === route && (await el.isVisible())) {
                  await el.click({ timeout: 5000 });
                  matched = true;
                  break;
                }
              }
              if (!matched) throw new Error(`No visible card for ${route}`);
              await page.waitForURL(
                (u) => u.toString().replace(/\/$/, "") === route.replace(/\/$/, ""),
                { timeout: 15000 },
              );
              await capturePage(page, dest, { motion: !quick });
              await page.reload({ waitUntil: "domcontentloaded" });
              await page.waitForTimeout(900);
              save(
                path.join(dest, "after-reload.json"),
                await page.evaluate(readGeometry),
              );
            } catch (e) {
              fail.push({ route, viewport: w, error: String(e) });
            } finally {
              save(path.join(dest, "browser-errors.json"), [...errors]);
            }
          }
        }
      } catch (e) {
        fail.push({ url, viewport: w, error: String(e) });
      } finally {
        save(path.join(folder, "browser-errors.json"), [...errors]);
      }
    }
    await ctx.close();
  }
  await browser.close();
  save(path.join(out, "failures.json"), fail);
  console.log(
    `Capture saved to ${out}; ${fail.length} failures. Review screenshots and JSON before implementation.`,
  );
  if (fail.length) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
