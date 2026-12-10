import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";
import { parseCard } from "./serviceCardModel.js";
import { registerFaqAdminRoutes } from "./faqAdminRoutes.js";
import { registerServiceAdminRoutes } from "./serviceAdminRoutes.js";

export async function registerCmsAdminExtraRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  await registerServiceAdminRoutes(app, pool);
  await registerFaqAdminRoutes(app, pool);
  app.get("/api/v1/admin/cms/pages", async (request) => {
    requirePermission(request, "cms.read");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT id, slug, title, status, seo, published_at, updated_at
       FROM cms_pages WHERE corporation_id = $1 ORDER BY slug`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.get("/api/v1/admin/cms/legal", async (request) => {
    requirePermission(request, "cms.read");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT id, doc_key, title, is_published, published_at, updated_at
       FROM cms_legal_docs WHERE corporation_id = $1 ORDER BY doc_key`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.get("/api/v1/admin/cms/services", async (request) => {
    requirePermission(request, "cms.read");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT s.*, l.brand_id, l.assignment_status, b.slug AS brand_slug, b.name AS brand_name
       FROM services s
       LEFT JOIN service_brand_links l ON l.service_id = s.id
       LEFT JOIN brands b ON b.id = l.brand_id
       WHERE s.corporation_id = $1
       ORDER BY COALESCE((s.content->'card'->>'sortOrder')::int, 999), s.slug`,
      [corpId],
    );
    return {
      items: result.rows.map((row) => ({
        ...row,
        card: parseCard(row.content),
      })),
    };
  });

  app.patch<{
    Params: { id: string };
    Body: { brandId?: unknown; assignmentStatus?: unknown; notes?: unknown };
  }>("/api/v1/admin/cms/services/:id/brand-link", async (request) => {
    requirePermission(request, "cms.write");
    const status =
      typeof request.body?.assignmentStatus === "string"
        ? request.body.assignmentStatus
        : "unassigned";
    if (!["assigned", "unassigned", "draft"].includes(status)) {
      throw badRequest("Invalid assignmentStatus");
    }
    const brandId =
      typeof request.body?.brandId === "string" ? request.body.brandId : null;
    if (status === "assigned" && !brandId) {
      throw badRequest("brandId required when assigned");
    }
    const result = await pool.query(
      `INSERT INTO service_brand_links (service_id, brand_id, assignment_status, notes, updated_at)
       VALUES ($1, $2, $3, $4, now())
       ON CONFLICT (service_id) DO UPDATE SET
         brand_id = EXCLUDED.brand_id,
         assignment_status = EXCLUDED.assignment_status,
         notes = EXCLUDED.notes,
         updated_at = now()
       RETURNING *`,
      [
        request.params.id,
        brandId,
        status,
        typeof request.body?.notes === "string" ? request.body.notes : "",
      ],
    );
    if (!result.rows[0]) throw notFound("Service link failed");
    return { link: result.rows[0] };
  });

  app.get("/api/v1/admin/cms/media", async (request) => {
    requirePermission(request, "cms.read");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT id, public_path, mime_type, width, height, alt_text, created_at
       FROM media_assets WHERE corporation_id = $1 ORDER BY public_path`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.get("/api/v1/admin/cms/contact", async (request) => {
    requirePermission(request, "cms.read");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT * FROM cms_contact_settings WHERE corporation_id = $1`,
      [corpId],
    );
    return { settings: result.rows[0] ?? null };
  });
}
