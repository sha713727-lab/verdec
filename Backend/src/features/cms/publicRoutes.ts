import type { FastifyInstance } from "fastify";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import {
  getPublishedInsightBySlug,
  listPublishedInsights,
} from "./insightQueries.js";

export async function registerCmsPublicRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/public/insights", async () => {
    const corpId = await ensureCorporation(pool);
    const items = await listPublishedInsights(pool, corpId);
    return {
      items: items.map((item) => ({
        id: item.id,
        slug: item.slug,
        title: item.title,
        summary: item.summary,
        role: item.role,
        sortOrder: item.sort_order,
        department: item.department,
        format: item.format,
        author: item.author,
        body: item.body,
        cover: item.cover,
        seo: item.seo,
        publishedAt: item.published_at,
        sampleDate: item.sample_date,
        wordCount: item.word_count,
        readingTimeMinutes: item.reading_time_minutes,
      })),
    };
  });

  app.get<{ Params: { slug: string } }>(
    "/api/v1/public/insights/:slug",
    async (request) => {
      const corpId = await ensureCorporation(pool);
      const item = await getPublishedInsightBySlug(
        pool,
        corpId,
        request.params.slug,
      );
      return {
        insight: {
          id: item.id,
          slug: item.slug,
          title: item.title,
          summary: item.summary,
          role: item.role,
          sortOrder: item.sort_order,
          department: item.department,
          format: item.format,
          author: item.author,
          body: item.body,
          cover: item.cover,
          seo: item.seo,
          publishedAt: item.published_at,
          sampleDate: item.sample_date,
          wordCount: item.word_count,
          readingTimeMinutes: item.reading_time_minutes,
        },
      };
    },
  );

  app.get("/api/v1/public/services", async () => {
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT s.slug, s.title, s.summary, s.content, l.assignment_status, b.slug AS brand_slug
       FROM services s
       LEFT JOIN service_brand_links l ON l.service_id = s.id
       LEFT JOIN brands b ON b.id = l.brand_id
       WHERE s.corporation_id = $1 AND s.status = 'published'
       ORDER BY s.slug`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.get("/api/v1/public/home/departments", async () => {
    const { parseCard } = await import("./serviceCardModel.js");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT id, slug, title, summary, content
       FROM services
       WHERE corporation_id = $1
         AND status = 'published'
         AND COALESCE((content->'card'->>'showOnHome')::boolean, false) = true
       ORDER BY COALESCE((content->'card'->>'sortOrder')::int, 999), slug`,
      [corpId],
    );
    const items = result.rows.map((row) => {
      const card = parseCard(row.content);
      return {
        id: row.id as string,
        slug: row.slug as string,
        number: card.number,
        name: row.title as string,
        descriptor: card.descriptor,
        copy: row.summary as string,
        href: card.href,
        sortOrder: card.sortOrder,
        sectionEyebrow: card.sectionEyebrow,
        sectionHeading: card.sectionHeading,
      };
    });
    const first = items[0];
    return {
      eyebrow: first?.sectionEyebrow ?? "WHAT WE DO",
      heading:
        first?.sectionHeading ?? "Three departments. One connected company.",
      items,
    };
  });

  app.get<{ Params: { slug: string } }>(
    "/api/v1/public/services/:slug",
    async (request) => {
      const corpId = await ensureCorporation(pool);
      const result = await pool.query(
        `SELECT s.slug, s.title, s.summary, s.content, l.assignment_status, b.slug AS brand_slug, b.name AS brand_name
         FROM services s
         LEFT JOIN service_brand_links l ON l.service_id = s.id
         LEFT JOIN brands b ON b.id = l.brand_id
         WHERE s.corporation_id = $1 AND s.slug = $2 AND s.status = 'published'`,
        [corpId, request.params.slug],
      );
      const service = result.rows[0];
      if (!service) {
        const { notFound } = await import("../../shared/server/errors.js");
        throw notFound("Service not found");
      }
      return { service };
    },
  );

  app.get<{ Params: { slug: string } }>(
    "/api/v1/public/pages/:slug",
    async (request) => {
      const corpId = await ensureCorporation(pool);
      const pageResult = await pool.query(
        `SELECT id, slug, title, seo, published_at
         FROM cms_pages
         WHERE corporation_id = $1 AND slug = $2 AND status = 'published'`,
        [corpId, request.params.slug],
      );
      const page = pageResult.rows[0];
      if (!page) {
        const { notFound } = await import("../../shared/server/errors.js");
        throw notFound("Page not found");
      }
      const sections = await pool.query(
        `SELECT section_key, sort_order, payload
         FROM cms_sections WHERE page_id = $1 ORDER BY sort_order`,
        [page.id],
      );
      return { page, sections: sections.rows };
    },
  );

  app.get("/api/v1/public/faqs", async () => {
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT id, question, answer, sort_order
       FROM cms_faqs
       WHERE corporation_id = $1 AND status = 'published'
       ORDER BY sort_order ASC, created_at ASC`,
      [corpId],
    );
    return {
      items: result.rows.map((row) => ({
        id: row.id,
        question: row.question,
        answer: row.answer,
        sortOrder: row.sort_order,
      })),
    };
  });

  app.get<{ Params: { docKey: string } }>(
    "/api/v1/public/legal/:docKey",
    async (request) => {
      const corpId = await ensureCorporation(pool);
      const result = await pool.query(
        `SELECT doc_key, title, body, published_at
         FROM cms_legal_docs
         WHERE corporation_id = $1 AND doc_key = $2 AND is_published = true`,
        [corpId, request.params.docKey],
      );
      const doc = result.rows[0];
      if (!doc) {
        const { notFound } = await import("../../shared/server/errors.js");
        throw notFound("Legal document not found");
      }
      return { document: doc };
    },
  );
}
