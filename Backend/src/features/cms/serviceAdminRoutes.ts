import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";
import {
  mergeCardContent,
  parseCard,
  readCardInput,
} from "./serviceCardModel.js";

export async function registerServiceAdminRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/cms/services/:id",
    async (request) => {
      requirePermission(request, "cms.read");
      const result = await pool.query(
        `SELECT s.*, l.brand_id, l.assignment_status, b.name AS brand_name
         FROM services s
         LEFT JOIN service_brand_links l ON l.service_id = s.id
         LEFT JOIN brands b ON b.id = l.brand_id
         WHERE s.id = $1`,
        [request.params.id],
      );
      const row = result.rows[0];
      if (!row) throw notFound("Service not found");
      return { service: { ...row, card: parseCard(row.content) } };
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    "/api/v1/admin/cms/services",
    async (request) => {
      requirePermission(request, "cms.write");
      let parsed;
      try {
        parsed = readCardInput(request.body ?? {});
      } catch (error) {
        throw badRequest(error instanceof Error ? error.message : "Invalid body");
      }
      if (!parsed.slug || !parsed.title) {
        throw badRequest("slug and title required");
      }
      const corpId = await ensureCorporation(pool);
      const createCard: Partial<import("./serviceCardModel.js").ServiceCardFields> =
        {
          number: parsed.card.number ?? "01",
          descriptor: parsed.card.descriptor ?? "",
          href: parsed.card.href ?? "/start-a-project",
          sortOrder: parsed.card.sortOrder ?? 0,
          showOnHome: parsed.card.showOnHome ?? true,
        };
      if (parsed.card.sectionEyebrow) {
        createCard.sectionEyebrow = parsed.card.sectionEyebrow;
      }
      if (parsed.card.sectionHeading) {
        createCard.sectionHeading = parsed.card.sectionHeading;
      }
      const content = mergeCardContent({}, createCard);
      const status = parsed.status ?? "published";
      const result = await pool.query(
        `INSERT INTO services (
           corporation_id, slug, title, summary, content, status, published_at
         ) VALUES ($1,$2,$3,$4,$5::jsonb,$6,
           CASE WHEN $6 = 'published' THEN now() ELSE NULL END)
         RETURNING *`,
        [
          corpId,
          parsed.slug,
          parsed.title,
          parsed.summary ?? "",
          JSON.stringify(content),
          status,
        ],
      );
      await pool.query(
        `INSERT INTO service_brand_links (service_id, assignment_status)
         VALUES ($1, 'unassigned')
         ON CONFLICT DO NOTHING`,
        [result.rows[0].id],
      );
      return {
        service: {
          ...result.rows[0],
          card: parseCard(result.rows[0].content),
        },
      };
    },
  );

  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>(
    "/api/v1/admin/cms/services/:id",
    async (request) => {
      requirePermission(request, "cms.write");
      const current = await pool.query(`SELECT * FROM services WHERE id = $1`, [
        request.params.id,
      ]);
      if (!current.rows[0]) throw notFound("Service not found");
      let parsed;
      try {
        parsed = readCardInput(request.body ?? {});
      } catch (error) {
        throw badRequest(error instanceof Error ? error.message : "Invalid body");
      }
      const content = mergeCardContent(current.rows[0].content, parsed.card);
      const result = await pool.query(
        `UPDATE services SET
           title = COALESCE($2, title),
           summary = COALESCE($3, summary),
           content = $4::jsonb,
           status = COALESCE($5, status),
           published_at = CASE
             WHEN COALESCE($5, status) = 'published'
               THEN COALESCE(published_at, now())
             ELSE published_at
           END,
           updated_at = now()
         WHERE id = $1
         RETURNING *`,
        [
          request.params.id,
          parsed.title ?? null,
          parsed.summary ?? null,
          JSON.stringify(content),
          parsed.status ?? null,
        ],
      );
      return {
        service: {
          ...result.rows[0],
          card: parseCard(result.rows[0].content),
        },
      };
    },
  );

  app.post<{ Params: { id: string } }>(
    "/api/v1/admin/cms/services/:id/archive",
    async (request) => {
      requirePermission(request, "cms.write");
      const result = await pool.query(
        `UPDATE services SET status = 'archived', updated_at = now()
         WHERE id = $1 RETURNING *`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("Service not found");
      return { service: result.rows[0] };
    },
  );

  app.delete<{ Params: { id: string } }>(
    "/api/v1/admin/cms/services/:id",
    async (request) => {
      requirePermission(request, "cms.write");
      const result = await pool.query(
        `DELETE FROM services WHERE id = $1 RETURNING id`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("Service not found");
      return { ok: true, id: result.rows[0].id };
    },
  );
}
