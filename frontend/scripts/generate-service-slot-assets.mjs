/**
 * Hybrid asset pipeline: reuse V2 webps for matching hero/overview/story slots,
 * generate remaining slots via pollinations (subject prompts) → WebP via sharp.
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const require = createRequire(
  path.join(
    root,
    "node_modules/.pnpm/sharp@0.35.6_@types+node@20.19.43/node_modules/sharp/package.json",
  ),
);
const sharp = require(".");

const OUT = path.join(root, "public", "vordec-services");

const DIMS = {
  a01: [2400, 1500],
  b01: [1200, 1600],
  b02: [1600, 1200],
  c01: [1600, 1200],
  d01: [1920, 1080],
  d02: [1600, 900],
  d03: [1600, 900],
  d04: [1600, 900],
  d05: [1600, 900],
  e01: [1200, 1600],
  e02: [1200, 900],
  f01: [1200, 1600],
  f02: [1200, 900],
  g01: [2400, 1790],
  g02: [960, 1200],
  h01: [2400, 1476],
  i01: [2400, 1476],
};

/** V2 reuse map: existing file → slot (unique per service; subject-matched). */
const REUSE = {
  "flight-booking": {
    a01: "hero.webp",
    c01: "overview.webp",
    e01: "story.webp",
  },
  "truck-dispatch": {
    a01: "hero.webp",
    c01: "overview.webp",
    g01: "story.webp",
  },
  "finance-accounting": {
    a01: "hero.webp",
    c01: "overview.webp",
    f01: "story.webp",
  },
  "technology-services": {
    a01: "hero.webp",
    e01: "story.webp",
  },
};

const PROMPTS = {
  "flight-booking": {
    b01: "traveller sitting in bright airport lounge waiting area, editorial photo, natural light",
    b02: "hands holding phone with travel itinerary, close-up, soft desk light, no readable personal data",
    d01: "airline booking desk with computer screens showing flight schedules, professional office",
    d02: "domestic passenger aircraft parked at airport gate, daylight",
    d03: "busy international airport terminal concourse, wide angle",
    d04: "suitcase and travel bag being packed, home interior, soft light",
    d05: "travel agent helping passenger at service counter, friendly professional",
    e02: "passport and boarding pass on table without readable personal data, overhead",
    f01: "travel consultant advising passenger at airport desk",
    f02: "hands typing laptop itinerary on wooden desk",
    g02: "traveller with suitcase walking through arrivals hall",
    h01: "person comparing flight routes on laptop screen in cafe",
    i01: "modern airport departure hall with clear wayfinding signs",
  },
  "truck-dispatch": {
    b01: "logistics dispatcher at multi monitor desk, headset, night operations room",
    b02: "truck driver inspecting semi truck before departure, yard daylight",
    d01: "load planning workstation with logistics software screens",
    d02: "abstract route planning map on monitor without private data",
    d03: "dispatcher speaking on headset in operations center",
    d04: "freight pallets on loading dock beside truck",
    d05: "clipboard paperwork review at dispatch desk, no readable private data",
    e01: "semi truck moving through distribution yard",
    e02: "close-up truck wheel and trailer hitch",
    f01: "truck driver talking with dispatcher outdoors",
    f02: "dispatcher reviewing schedule printouts and screens",
    g02: "aerial view of warehouse and truck yard",
    h01: "fleet of semi trucks parked at logistics depot",
    i01: "semi truck departing logistics yard at dawn",
  },
  "finance-accounting": {
    b01: "accountant reviewing financial statements at tidy desk, daylight office",
    b02: "calculator and organised invoices close-up, no readable private numbers",
    d01: "bookkeeping workstation with ledger and laptop",
    d02: "reconciliation spreadsheet on monitor with blurred figures",
    d03: "monthly reporting binder beside laptop on desk",
    d04: "payroll preparation documents stacked neatly",
    d05: "advisor discussing printed reports with client across table",
    e01: "organised finance desk with folders and computer",
    e02: "stamped invoices and labelled folders close-up",
    f02: "hands annotating financial summary printout",
    g01: "modern business district exterior for finance context",
    g02: "tablet showing abstract charts, no readable private data",
    h01: "consultation desk ready for finance meeting",
    i01: "calm modern office ready for finance kickoff meeting",
  },
  "technology-services": {
    b01: "product designer working on interface at large monitor",
    b02: "sketchbook and stylus on desk close-up",
    c01: "team reviewing digital prototype on wall screen",
    d01: "web development workstation with dual monitors",
    d02: "mobile app design board with device mockups",
    d03: "software engineer coding at clean desk",
    d04: "qa testing setup with laptop and checklist",
    d05: "technical consultation conversation in studio",
    e02: "hands typing on mechanical keyboard at workstation",
    f01: "product team collaboration around table with laptops",
    f02: "interface design detail on large monitor",
    g01: "digital product review session in bright studio",
    g02: "laptop showing abstract UI wireframes",
    h01: "project planning workspace with sticky notes and laptop",
    i01: "tech team discussing next project in meeting room",
  },
};

async function writeWebp(buf, dest, width, height) {
  await sharp(buf)
    .rotate()
    .resize(width, height, { fit: "cover", position: "attention" })
    .webp({ quality: 82 })
    .toFile(dest);
}

async function fromFile(src, dest, width, height) {
  await sharp(src)
    .rotate()
    .resize(width, height, { fit: "cover", position: "attention" })
    .webp({ quality: 84 })
    .toFile(dest);
}

async function generate(prompt, width, height) {
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    `${prompt}, photorealistic editorial photography, natural color, no text overlay, no watermark, no logo`,
  )}?width=${width}&height=${height}&nologo=true&seed=${Math.abs(
    hash(prompt + width + height),
  )}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "vordech-asset-pipeline/1.0" },
  });
  if (!res.ok) throw new Error(`gen ${res.status} ${prompt.slice(0, 40)}`);
  return Buffer.from(await res.arrayBuffer());
}

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

async function main() {
  const services = Object.keys(PROMPTS);
  for (const slug of services) {
    const dir = path.join(OUT, slug);
    fs.mkdirSync(dir, { recursive: true });
    const reuse = REUSE[slug] || {};
    const prompts = PROMPTS[slug];
    for (const [slot, dim] of Object.entries(DIMS)) {
      const dest = path.join(dir, `${slot}.webp`);
      const [w, h] = dim;
      if (reuse[slot]) {
        const src = path.join(dir, reuse[slot]);
        if (!fs.existsSync(src)) throw new Error(`missing reuse ${src}`);
        await fromFile(src, dest, w, h);
        console.log("reuse", slug, slot);
        continue;
      }
      if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
        console.log("skip", slug, slot);
        continue;
      }
      const prompt = prompts[slot];
      if (!prompt || prompt === true) {
        throw new Error(`missing prompt ${slug}/${slot}`);
      }
      let attempt = 0;
      while (attempt < 4) {
        try {
          const buf = await generate(prompt, w, h);
          await writeWebp(buf, dest, w, h);
          console.log("gen", slug, slot);
          break;
        } catch (e) {
          attempt += 1;
          console.warn("retry", slug, slot, String(e).slice(0, 120));
          await new Promise((r) => setTimeout(r, 1200 * attempt));
          if (attempt >= 4) throw e;
        }
      }
      await new Promise((r) => setTimeout(r, 400));
    }
  }
  console.log("done");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
