import { config as loadDotenv } from "dotenv";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { pathToFileURL } from "node:url";
import pg from "pg";
import { ensureCorporation } from "../../src/features/auth/bootstrapOwner.js";
import { emptyCounts } from "./counts.js";
import {
  importBrands,
  importFaqs,
  importInsights,
  importServices,
} from "./importEntities.js";
import { buildInventory } from "./inventory.js";

loadDotenv({ path: join(fileURLToPath(new URL(".", import.meta.url)), "..", "..", ".env") });
loadDotenv({
  path: join(fileURLToPath(new URL(".", import.meta.url)), "..", "..", ".env.local"),
});

const dryRun = process.argv.includes("--dry-run");
const here = fileURLToPath(new URL(".", import.meta.url));
const repoRoot = join(here, "..", "..", "..");
const frontendSrc = join(repoRoot, "frontend", "src");

async function loadModule<T>(rel: string): Promise<T> {
  const full = join(frontendSrc, rel);
  return import(pathToFileURL(full).href) as Promise<T>;
}

async function main(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    console.error("BLOCKER: DATABASE_URL is not set — cannot apply import.");
    console.error("Run content:inventory without DB, or set DATABASE_URL.");
    const inventory = buildInventory();
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          blocked: true,
          inventoryCount: inventory.length,
          insightKeys: inventory
            .filter((i) => i.entityType === "cms_insights")
            .map((i) => i.sourceKey),
        },
        null,
        2,
      ),
    );
    process.exit(dryRun ? 0 : 1);
  }

  const pool = new pg.Pool({ connectionString: databaseUrl });
  const counts = emptyCounts();

  try {
    const corpId = await ensureCorporation(pool);
    const insightsMod = await loadModule<{
      insightsRecords: Array<Record<string, unknown>>;
    }>("features/insights/model/insightsRecordList.ts");
    const brandsMod = await loadModule<{
      brandsManifest: ReadonlyArray<{
        id: string;
        name: string;
        href: string;
        logo: string;
        hoverLogo: string;
        shape: string;
        logoWidth?: number;
        logoHeight?: number;
        isWordmark?: boolean;
      }>;
    }>("features/about/model/brandsManifest.ts");

    const brandIdBySlug = await importBrands(
      pool,
      corpId,
      brandsMod.brandsManifest,
      dryRun,
      counts,
    );
    await importServices(
      pool,
      corpId,
      frontendSrc,
      brandIdBySlug,
      dryRun,
      counts,
    );
    await importInsights(
      pool,
      corpId,
      insightsMod.insightsRecords,
      dryRun,
      counts,
    );

    const faqsMod = await loadModule<{
      faqs: ReadonlyArray<{ question: string; answer: string }>;
    }>("features/home/model/vordechContent.ts");
    await importFaqs(pool, corpId, faqsMod.faqs, dryRun, counts);

    console.log(
      JSON.stringify(
        {
          dryRun,
          counts,
          brands: [...brandIdBySlug.keys()],
          insightCount: insightsMod.insightsRecords.length,
          faqCount: faqsMod.faqs.length,
        },
        null,
        2,
      ),
    );
  } finally {
    await pool.end();
  }
}

void main();
