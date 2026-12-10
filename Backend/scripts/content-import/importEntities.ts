import { readFileSync } from "node:fs";
import { join } from "node:path";
import type pg from "pg";
import { checksumOf } from "./checksum.js";
import type { Counts } from "./counts.js";
import { tally, upsertWithLedger } from "./ledger.js";

type Brand = {
  id: string;
  name: string;
  href: string;
  logo: string;
  hoverLogo: string;
  shape: string;
  logoWidth?: number;
  logoHeight?: number;
  isWordmark?: boolean;
};

type Insight = Record<string, unknown>;

export async function importBrands(
  pool: pg.Pool,
  corpId: string,
  brands: readonly Brand[],
  dryRun: boolean,
  counts: Counts,
): Promise<Map<string, string>> {
  const brandIdBySlug = new Map<string, string>();
  for (const [index, brand] of brands.entries()) {
    const checksum = checksumOf(brand);
    const outcome = await upsertWithLedger(pool, {
      corpId,
      sourceKey: `brand:${brand.id}`,
      entityType: "brands",
      checksum,
      dryRun,
      apply: async () => {
        const result = await pool.query<{ id: string }>(
          `INSERT INTO brands (
             corporation_id, slug, name, external_url, logo_path, hover_logo_path,
             shape, is_active, sort_order, logo_width, logo_height, is_wordmark
           ) VALUES ($1,$2,$3,$4,$5,$6,$7,true,$8,$9,$10,$11)
           ON CONFLICT (corporation_id, slug) DO UPDATE SET
             name = EXCLUDED.name,
             external_url = EXCLUDED.external_url,
             logo_path = EXCLUDED.logo_path,
             hover_logo_path = EXCLUDED.hover_logo_path,
             shape = EXCLUDED.shape,
             sort_order = EXCLUDED.sort_order,
             logo_width = EXCLUDED.logo_width,
             logo_height = EXCLUDED.logo_height,
             is_wordmark = EXCLUDED.is_wordmark,
             updated_at = now()
           RETURNING id`,
          [
            corpId,
            brand.id,
            brand.name,
            brand.href,
            brand.logo,
            brand.hoverLogo,
            brand.shape,
            index,
            brand.logoWidth ?? 1200,
            brand.logoHeight ?? 1200,
            brand.isWordmark === true,
          ],
        );
        return result.rows[0]!.id;
      },
    });
    tally(counts, outcome);
    if (outcome.entityId) brandIdBySlug.set(brand.id, outcome.entityId);
  }
  return brandIdBySlug;
}

export async function importServices(
  pool: pg.Pool,
  corpId: string,
  frontendSrc: string,
  brandIdBySlug: Map<string, string>,
  dryRun: boolean,
  counts: Counts,
): Promise<void> {
  const serviceBrandMap: Record<string, string | null> = {
    "technology-services": "jump-if-zero",
    "finance-accounting": "quantara-financial",
    "oak-rein": "oak-rein",
    "truck-dispatch": null,
  };
  const fileBySlug: Record<string, string> = {
    "technology-services": "technologyServicesContent.ts",
    "finance-accounting": "financeAccountingContent.ts",
    "oak-rein": "oakReinContent.ts",
    "truck-dispatch": "truckDispatchContent.ts",
  };
  const homeCards: Record<
    string,
    {
      title: string;
      summary: string;
      number: string;
      descriptor: string;
      href: string;
      sortOrder: number;
      showOnHome: boolean;
    }
  > = {
    "finance-accounting": {
      title: "Finance & Accounting",
      summary:
        "Bookkeeping, reconciliations, and accounting support for businesses and professional firms.",
      number: "01",
      descriptor: "Finance",
      href: "/services/finance-accounting",
      sortOrder: 1,
      showOnHome: true,
    },
    "technology-services": {
      title: "Technology & Digital",
      summary:
        "Websites, applications, design, and digital services built around your business goals.",
      number: "02",
      descriptor: "Technology",
      href: "/services/technology-services",
      sortOrder: 2,
      showOnHome: true,
    },
    "truck-dispatch": {
      title: "Truck Dispatch",
      summary:
        "Dispatch communication, load coordination, documentation, and operational support.",
      number: "03",
      descriptor: "Dispatch",
      href: "/services/truck-dispatch",
      sortOrder: 3,
      showOnHome: true,
    },
    "oak-rein": {
      title: "Oak & Rein",
      summary: "Equestrian products brand listing.",
      number: "04",
      descriptor: "Brand",
      href: "/services/oak-rein",
      sortOrder: 4,
      showOnHome: false,
    },
  };

  for (const [slug, brandSlug] of Object.entries(serviceBrandMap)) {
    const contentPath = join(
      frontendSrc,
      "features/serviceDetail/model",
      fileBySlug[slug]!,
    );
    const raw = readFileSync(contentPath, "utf8");
    const card = homeCards[slug]!;
    const payload = {
      sourcePath: contentPath,
      rawLength: raw.length,
      card: {
        number: card.number,
        descriptor: card.descriptor,
        href: card.href,
        sortOrder: card.sortOrder,
        showOnHome: card.showOnHome,
        sectionEyebrow: "WHAT WE DO",
        sectionHeading: "Three departments. One connected company.",
      },
    };
    const checksum = checksumOf(payload);
    const outcome = await upsertWithLedger(pool, {
      corpId,
      sourceKey: `service:${slug}`,
      entityType: "services",
      checksum,
      dryRun,
      apply: async () => {
        const service = await pool.query<{ id: string }>(
          `INSERT INTO services (
             corporation_id, slug, title, summary, content, status, published_at
           ) VALUES ($1,$2,$3,$4,$5::jsonb,'published', now())
           ON CONFLICT (corporation_id, slug) DO UPDATE SET
             title = EXCLUDED.title,
             summary = EXCLUDED.summary,
             content = EXCLUDED.content,
             updated_at = now()
           RETURNING id`,
          [
            corpId,
            slug,
            card.title,
            card.summary,
            JSON.stringify(payload),
          ],
        );
        let serviceId = service.rows[0]?.id;
        if (!serviceId) {
          serviceId = (
            await pool.query<{ id: string }>(
              `SELECT id FROM services WHERE corporation_id = $1 AND slug = $2`,
              [corpId, slug],
            )
          ).rows[0]?.id;
        }
        if (!serviceId) throw new Error(`Service missing ${slug}`);
        const brandId = brandSlug ? brandIdBySlug.get(brandSlug) ?? null : null;
        await pool.query(
          `INSERT INTO service_brand_links (service_id, brand_id, assignment_status, notes)
           VALUES ($1,$2,$3,$4)
           ON CONFLICT (service_id) DO UPDATE SET
             brand_id = EXCLUDED.brand_id,
             assignment_status = EXCLUDED.assignment_status,
             updated_at = now()`,
          [
            serviceId,
            brandId,
            brandId ? "assigned" : "unassigned",
            brandId
              ? ""
              : "Dispatch brand unassigned until owner-approved name",
          ],
        );
        return serviceId;
      },
    });
    tally(counts, outcome);
  }
}

export async function importInsights(
  pool: pg.Pool,
  corpId: string,
  records: Insight[],
  dryRun: boolean,
  counts: Counts,
): Promise<void> {
  for (const record of records) {
    const slug = String(record.slug);
    const checksum = checksumOf(record);
    const outcome = await upsertWithLedger(pool, {
      corpId,
      sourceKey: `insight:${slug}`,
      entityType: "cms_insights",
      checksum,
      dryRun,
      protectAdminEdits: true,
      apply: async () => {
        const result = await pool.query<{ id: string }>(
          `INSERT INTO cms_insights (
             corporation_id, source_key, slug, title, summary, role, sort_order,
             department, format, author, body, cover, seo, status, published_at,
             sample_date, word_count, reading_time_minutes
           ) VALUES (
             $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11::jsonb,$12::jsonb,$13::jsonb,
             'published', now(), $14::date, $15, $16
           )
           ON CONFLICT (corporation_id, slug) DO UPDATE SET
             title = EXCLUDED.title,
             summary = EXCLUDED.summary,
             role = EXCLUDED.role,
             sort_order = EXCLUDED.sort_order,
             department = EXCLUDED.department,
             format = EXCLUDED.format,
             author = EXCLUDED.author,
             body = EXCLUDED.body,
             cover = EXCLUDED.cover,
             seo = EXCLUDED.seo,
             word_count = EXCLUDED.word_count,
             reading_time_minutes = EXCLUDED.reading_time_minutes,
             updated_at = now()
           WHERE cms_insights.admin_edited_at IS NULL
           RETURNING id`,
          [
            corpId,
            `insight:${slug}`,
            slug,
            String(record.title ?? ""),
            String(record.summary ?? ""),
            String(record.role ?? "index"),
            Number(record.order ?? 0),
            String(record.department ?? ""),
            String(record.format ?? ""),
            String(record.author ?? ""),
            JSON.stringify({
              intro: record.intro ?? [],
              sections: record.sections ?? [],
              titleLines: record.titleLines ?? [record.title],
              name: record.name ?? record.department,
              category: record.category ?? record.format,
              sampleDateLabel: record.sampleDateLabel ?? null,
            }),
            JSON.stringify(record.image ?? {}),
            JSON.stringify({
              title: record.seoTitle ?? null,
              description: record.seoDescription ?? null,
            }),
            typeof record.sampleDate === "string" ? record.sampleDate : null,
            typeof record.wordCount === "number" ? record.wordCount : null,
            typeof record.readingTimeMinutes === "number"
              ? record.readingTimeMinutes
              : null,
          ],
        );
        if (!result.rows[0]) {
          return (
            await pool.query<{ id: string }>(
              `SELECT id FROM cms_insights WHERE corporation_id = $1 AND slug = $2`,
              [corpId, slug],
            )
          ).rows[0]!.id;
        }
        return result.rows[0].id;
      },
    });
    tally(counts, outcome);
  }
}

type FaqSeed = {
  question: string;
  answer: string;
};

export async function importFaqs(
  pool: pg.Pool,
  corpId: string,
  faqs: readonly FaqSeed[],
  dryRun: boolean,
  counts: Counts,
): Promise<void> {
  for (const [index, faq] of faqs.entries()) {
    const sourceKey = `faq:${index}:${faq.question.slice(0, 48)}`;
    const checksum = checksumOf(faq);
    const outcome = await upsertWithLedger(pool, {
      corpId,
      sourceKey,
      entityType: "cms_faqs",
      checksum,
      dryRun,
      apply: async () => {
        const existing = await pool.query<{ id: string }>(
          `SELECT id FROM cms_faqs
           WHERE corporation_id = $1 AND question = $2
           LIMIT 1`,
          [corpId, faq.question],
        );
        if (existing.rows[0]) {
          await pool.query(
            `UPDATE cms_faqs SET
               answer = $2, sort_order = $3, status = 'published', updated_at = now()
             WHERE id = $1`,
            [existing.rows[0].id, faq.answer, index],
          );
          return existing.rows[0].id;
        }
        const result = await pool.query<{ id: string }>(
          `INSERT INTO cms_faqs (
             corporation_id, question, answer, sort_order, status
           ) VALUES ($1,$2,$3,$4,'published')
           RETURNING id`,
          [corpId, faq.question, faq.answer, index],
        );
        return result.rows[0]!.id;
      },
    });
    tally(counts, outcome);
  }
}
