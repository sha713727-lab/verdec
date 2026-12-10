import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const root = "c:/Users/apex/Downloads/vordech/.design-audit/verdec-about/reference";
const shot = (vp, name) => path.join(root, "screenshots", vp, `${name}.png`);
for (const vp of ["desktop-1440", "desktop-1280", "mobile-390"]) {
  fs.mkdirSync(path.join(root, "screenshots", vp), { recursive: true });
}

const url = "https://mkvision.studio/over-ons/";
const browser = await chromium.launch({ headless: true });
const geometry = { url, capturedAt: new Date().toISOString(), viewports: {} };
const interactions = { url, effects: [] };

async function captureViewport(name, w, h, isMobile) {
  const page = await browser.newPage({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    isMobile,
    hasTouch: isMobile,
  });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(2500);
  try {
    await page.getByRole("button", { name: /Accept|Akkoord|Alles/i }).click({ timeout: 2500 });
  } catch {
    /* optional */
  }
  await page.waitForTimeout(800);
  await page.evaluate(() => document.fonts?.ready);
  await page.screenshot({ path: shot(name, "00-initial") });

  const data = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("main section, footer.section")].map(
      (el) => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        return {
          id: el.id || null,
          cls: String(el.className).slice(0, 120),
          text: (el.innerText || "").trim().slice(0, 80),
          box: { x: r.x, y: r.y + scrollY, w: r.width, h: r.height },
          display: s.display,
          position: s.position,
          padding: s.padding,
          background: s.backgroundColor,
          color: s.color,
        };
      },
    );
    const h1 = document.querySelector("h1");
    const hs = h1 ? getComputedStyle(h1) : null;
    return {
      scrollHeight: document.documentElement.scrollHeight,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      h1: h1?.innerText,
      h1Style: hs && {
        font: hs.fontFamily,
        size: hs.fontSize,
        weight: hs.fontWeight,
        lineHeight: hs.lineHeight,
        letterSpacing: hs.letterSpacing,
      },
      libs: {
        gsap: typeof window.gsap !== "undefined",
        scrollTrigger: typeof window.ScrollTrigger !== "undefined",
      },
      sections,
      hasNeed: !!document.querySelector(".mk-need"),
      hasTtm: !!document.querySelector(".mk-ttm"),
      hasRq: !!document.querySelector(".mk-rq"),
      numbersText:
        document.querySelector(".numbers-block")?.innerText?.slice(0, 400) ||
        null,
    };
  });
  geometry.viewports[name] = { w, h, ...data };

  const total = await page.evaluate(
    () => document.documentElement.scrollHeight - innerHeight,
  );
  for (let i = 0; i < 6; i++) {
    const y = Math.round((total * i) / 5);
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await page.waitForTimeout(350);
    await page.screenshot({
      path: shot(name, `scroll-${String(i).padStart(2, "0")}`),
    });
  }

  if (name === "desktop-1440") {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(400);
    try {
      const menuBtn = page
        .locator("button, a")
        .filter({ hasText: /menu|Menu/i })
        .first();
      await menuBtn.click({ timeout: 2000 });
      await page.waitForTimeout(700);
      await page.screenshot({ path: shot(name, "menu-open") });
      await page.keyboard.press("Escape");
    } catch {
      /* optional */
    }
    interactions.effects.push({
      id: "loader-observed",
      note: "Dark navy cover with large orange progress counter bottom-right on cold load",
    });
    interactions.effects.push({
      id: "benefits-mode",
      note: "mk-ttm tall section with five entries — Mode A static preferred",
    });
    interactions.effects.push({
      id: "contact-chips",
      note: "mk-need choose/drag service selection present",
    });
    interactions.effects.push({
      id: "numbers-social-combined",
      note: "numbers-block combines follow CTA + four stats",
    });
  }

  await page.close();
}

await captureViewport("desktop-1440", 1440, 900, false);
await captureViewport("desktop-1280", 1280, 800, false);
await captureViewport("mobile-390", 390, 844, true);

fs.writeFileSync(path.join(root, "geometry.json"), JSON.stringify(geometry, null, 2));
fs.writeFileSync(
  path.join(root, "interactions.json"),
  JSON.stringify(interactions, null, 2),
);
fs.writeFileSync(
  path.join(root, "assets.json"),
  JSON.stringify(
    {
      note: "Reference media inspected visually only — do not hotlink.",
      slots: {
        hero: "/images/about/about-hero.jpg",
        story: "/images/about/gallery/gallery-01-office.webp",
        person1: "/images/about/team/vordech-team-male.webp",
        person2: "/images/about/team/vordech-team-02.webp",
        gallery: [
          "/images/about/gallery/gallery-01-office.webp",
          "/images/about/gallery/gallery-02-pitch.webp",
          "/images/about/gallery/gallery-03-entrance.webp",
          "/images/about/gallery/gallery-04-team-male.webp",
          "/images/about/gallery/gallery-05-team-female.webp",
        ],
      },
    },
    null,
    2,
  ),
);

await browser.close();
console.log("capture complete");
