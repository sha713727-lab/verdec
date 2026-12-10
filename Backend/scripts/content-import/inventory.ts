import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { checksumOf } from "./checksum.js";

const here = fileURLToPath(new URL(".", import.meta.url));
const repoRoot = join(here, "..", "..", "..");
const frontendSrc = join(repoRoot, "frontend", "src");
const frontendPublic = join(repoRoot, "frontend", "public");

type InventoryItem = {
  sourceKey: string;
  entityType: string;
  path: string;
  checksum: string;
  meta?: Record<string, unknown>;
};

function read(relFromFrontendSrc: string): string {
  return readFileSync(join(frontendSrc, relFromFrontendSrc), "utf8");
}

function walkFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walkFiles(full, out);
    else out.push(full);
  }
  return out;
}

function extractSlugs(source: string): string[] {
  const matches = source.matchAll(/slug:\s*"([^"]+)"/g);
  return [...matches].map((m) => m[1]!).filter(Boolean);
}

export function buildInventory(): InventoryItem[] {
  const items: InventoryItem[] = [];

  const insightsList = read(
    "features/insights/model/insightsRecordList.ts",
  );
  for (const slug of extractSlugs(insightsList)) {
    const bodyCandidates = [
      "bodyFeature.ts",
      "bodyFinance.ts",
      "bodySystems.ts",
      "bodyDispatch.ts",
      "bodyTechnology.ts",
    ];
    const bodies = bodyCandidates.map((name) =>
      read(`features/insights/model/${name}`),
    );
    const payload = { slug, list: insightsList, bodies };
    items.push({
      sourceKey: `insight:${slug}`,
      entityType: "cms_insights",
      path: "features/insights/model/insightsRecordList.ts",
      checksum: checksumOf(payload),
      meta: { slug },
    });
  }

  const serviceFiles = [
    ["technology-services", "technologyServicesContent.ts"],
    ["finance-accounting", "financeAccountingContent.ts"],
    ["truck-dispatch", "truckDispatchContent.ts"],
    ["oak-rein", "oakReinContent.ts"],
  ] as const;
  for (const [slug, file] of serviceFiles) {
    const content = read(`features/serviceDetail/model/${file}`);
    items.push({
      sourceKey: `service:${slug}`,
      entityType: "services",
      path: `features/serviceDetail/model/${file}`,
      checksum: checksumOf(content),
      meta: {
        slug,
        brandAssignment:
          slug === "truck-dispatch" ? "unassigned" : "assigned",
      },
    });
  }

  const brands = read("features/about/model/brandsManifest.ts");
  for (const id of [
    "quantara-financial",
    "oak-rein",
    "jump-if-zero",
  ]) {
    items.push({
      sourceKey: `brand:${id}`,
      entityType: "brands",
      path: "features/about/model/brandsManifest.ts",
      checksum: checksumOf({ id, brands }),
      meta: { slug: id },
    });
  }

  const chrome = [
    ["page:home", "features/home"],
    ["page:about", "features/about"],
    ["page:how-we-work", "features/howWeWork"],
    ["page:contact", "features/contactPage"],
    ["legal:terms-privacy", "features/legalPages"],
    ["nav:services", "features/servicesNav"],
  ] as const;
  for (const [key, dir] of chrome) {
    const full = join(frontendSrc, dir);
    const files = walkFiles(full)
      .filter((f) => f.endsWith(".ts") || f.endsWith(".tsx"))
      .map((f) => ({
        rel: relative(frontendSrc, f),
        text: readFileSync(f, "utf8"),
      }));
    items.push({
      sourceKey: key,
      entityType: key.startsWith("legal") ? "cms_legal_docs" : "cms_pages",
      path: dir,
      checksum: checksumOf(files),
    });
  }

  for (const file of walkFiles(frontendPublic)) {
    const publicPath = "/" + relative(frontendPublic, file).replace(/\\/g, "/");
    if (publicPath.includes("flight")) continue;
    const buf = readFileSync(file);
    items.push({
      sourceKey: `media:${publicPath}`,
      entityType: "media_assets",
      path: publicPath,
      checksum: checksumOf(buf.toString("base64").slice(0, 64) + buf.byteLength),
      meta: { publicPath, bytes: buf.byteLength },
    });
  }

  return items;
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}` ||
  process.argv[1]?.endsWith("inventory.ts")) {
  const items = buildInventory();
  console.log(
    JSON.stringify(
      {
        count: items.length,
        byType: items.reduce<Record<string, number>>((acc, item) => {
          acc[item.entityType] = (acc[item.entityType] ?? 0) + 1;
          return acc;
        }, {}),
        insights: items
          .filter((i) => i.entityType === "cms_insights")
          .map((i) => i.meta?.slug),
        services: items
          .filter((i) => i.entityType === "services")
          .map((i) => i.meta),
      },
      null,
      2,
    ),
  );
}
