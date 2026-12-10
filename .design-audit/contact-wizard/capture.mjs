import { chromium } from "../../frontend/node_modules/playwright/index.mjs";
import fs from "fs";
import path from "path";

const out = path.resolve("c:/Users/apex/Downloads/vordech/.design-audit/contact-wizard");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1672, height: 941 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

await page.goto("http://localhost:3000/contact", {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(out, "contact-1672x941.png") });

const contactBits = await page.evaluate(() => {
  const title = document.querySelector("#contact-title")?.textContent?.trim();
  const email = document.querySelector(".contact-email")?.textContent?.trim();
  const circle = document.querySelector(".contact-project");
  const form = document.querySelector("form");
  const footer = document.querySelector("footer");
  return {
    title,
    email,
    hasForm: Boolean(form),
    hasFooter: Boolean(footer),
    circleW: circle ? Math.round(circle.getBoundingClientRect().width) : null,
    bg: getComputedStyle(document.querySelector(".contact-page")).backgroundColor,
  };
});

await page.click(".contact-project");
await page.waitForURL("**/start-a-project");
await page.waitForTimeout(800);
await page.screenshot({
  path: path.join(out, "wizard-service-1672.png"),
  fullPage: false,
});

await page.getByRole("button", { name: "Truck Dispatch" }).click();
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(out, "wizard-budget-1672.png") });

await page.getByRole("button", { name: "€10k–25k" }).click();
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(out, "wizard-details-1672.png") });

await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(out, "contact-390.png") });

const report = { contactBits, errors, routes: ["/contact", "/start-a-project"] };
fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
