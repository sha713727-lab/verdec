/** Convert staged JPG/PNG in assets-staging/<slug>/<slot>.* → public webp. */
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

const STAGING = path.join(
  "C:/Users/apex/.cursor/projects/c-Users-apex-Downloads-vordech/assets",
);
const OUT = path.join(root, "public", "vordec-services");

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

function findStaged(slug, slot) {
  const prefixes = [
    `${slug}-${slot}`,
    `${slug}_${slot}`,
    slot,
    `${slug.slice(0, 6)}-${slot}`,
  ];
  // also flight-b02 style
  const short = {
    "flight-booking": "flight",
    "truck-dispatch": "truck",
    "finance-accounting": "finance",
    "technology-services": "tech",
  }[slug];
  prefixes.push(`${short}-${slot}`, `${short}_${slot}`);
  const files = fs.readdirSync(STAGING);
  for (const pre of prefixes) {
    const hit = files.find(
      (f) =>
        f.toLowerCase().startsWith(pre.toLowerCase()) &&
        /\.(jpe?g|png|webp)$/i.test(f),
    );
    if (hit) return path.join(STAGING, hit);
  }
  return null;
}

async function main() {
  for (const [slug, reuse] of Object.entries(REUSE)) {
    const dir = path.join(OUT, slug);
    fs.mkdirSync(dir, { recursive: true });
    for (const [slot, dim] of Object.entries(DIMS)) {
      const dest = path.join(dir, `${slot}.webp`);
      const [w, h] = dim;
      if (reuse[slot]) {
        const src = path.join(dir, reuse[slot]);
        await sharp(src)
          .rotate()
          .resize(w, h, { fit: "cover", position: "attention" })
          .webp({ quality: 84 })
          .toFile(dest);
        console.log("reuse", slug, slot);
        continue;
      }
      if (fs.existsSync(dest) && fs.statSync(dest).size > 8000 && !findStaged(slug, slot)) {
        console.log("keep", slug, slot);
        continue;
      }
      const staged = findStaged(slug, slot);
      if (!staged) {
        console.log("MISSING", slug, slot);
        continue;
      }
      await sharp(staged)
        .rotate()
        .resize(w, h, { fit: "cover", position: "attention" })
        .webp({ quality: 82 })
        .toFile(dest);
      console.log("convert", slug, slot, path.basename(staged));
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
