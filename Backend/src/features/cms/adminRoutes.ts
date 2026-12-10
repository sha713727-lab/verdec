import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";
import {
  getInsightById,
  insertRevision,
  listInsightsAdmin,
} from "./insightQueries.js";
import { registerCmsAdminExtraRoutes } from "./adminExtraRoutes.js";

export async function registerCmsAdminRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/insights", async (request) => {
    requirePermission(request, "cms.read");
    const corpId = await ensureCorporation(pool);
    return { items: await listInsightsAdmin(pool, corpId) };
  });

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/insights/:id",
    async (request) => {
      requirePermission(request, "cms.read");
      return { insight: await getInsightById(pool, request.params.id) };
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    "/api/v1/admin/insights",
    async (request) => {
      requirePermission(request, "cms.write");
      const body = request.body ?? {};
      const slug = typeof body.slug === "string" ? body.slug.trim() : "";
      const title = typeof body.title === "string" ? body.title.trim() : "";
      if (!slug || !title) throw badRequest("slug and title required");
      const corpId = await ensureCorporation(pool);
      const status =
        typeof body.status === "string" &&
        ["draft", "published", "archived"].includes(body.status)
          ? body.status
          : "draft";
      const result = await pool.query(
        `INSERT INTO cms_insights (
           corporation_id, slug, title, summary, role, sort_order,
           department, format, author, body, cover, seo, status, published_at
         ) VALUES (
           $1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb,$13,
           CASE WHEN $13 = 'published' THEN now() ELSE NULL END
         )
         RETURNING *`,
        [
          corpId,
          slug,
          title,
          typeof body.summary === "string" ? body.summary : "",
          typeof body.role === "string" ? body.role : "index",
          typeof body.sortOrder === "number" ? body.sortOrder : 0,
          typeof body.department === "string" ? body.department : "",
          typeof body.format === "string" ? body.format : "",
          typeof body.author === "string" ? body.author : "",
          JSON.stringify(body.body ?? {}),
          JSON.stringify(body.cover ?? {}),
          JSON.stringify(body.seo ?? {}),
          status,
        ],
      );
      return { insight: result.rows[0] };
    },
  );

  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>(
    "/api/v1/admin/insights/:id",
    async (request) => {
      requirePermission(request, "cms.write");
      const current = await getInsightById(pool, request.params.id);
      const body = request.body ?? {};
      const asRecord = (value: unknown): Record<string, unknown> =>
        value && typeof value === "object" && !Array.isArray(value)
          ? (value as Record<string, unknown>)
          : {};
      const nextBody =
        body.body !== undefined &&
        body.body &&
        typeof body.body === "object" &&
        !Array.isArray(body.body)
          ? { ...asRecord(current.body), ...(body.body as Record<string, unknown>) }
          : null;
      const nextCover =
        body.cover !== undefined &&
        body.cover &&
        typeof body.cover === "object" &&
        !Array.isArray(body.cover)
          ? {
              ...asRecord(current.cover),
              ...(body.cover as Record<string, unknown>),
            }
          : null;
      const nextSeo =
        body.seo !== undefined &&
        body.seo &&
        typeof body.seo === "object" &&
        !Array.isArray(body.seo)
          ? { ...asRecord(current.seo), ...(body.seo as Record<string, unknown>) }
          : null;
      const status =
        typeof body.status === "string" &&
        ["draft", "published", "archived"].includes(body.status)
          ? body.status
          : null;
      const result = await pool.query(
        `UPDATE cms_insights SET
           title = COALESCE($2, title),
           summary = COALESCE($3, summary),
           role = COALESCE($4, role),
           sort_order = COALESCE($5, sort_order),
           department = COALESCE($6, department),
           format = COALESCE($7, format),
           author = COALESCE($8, author),
           body = COALESCE($9::jsonb, body),
           cover = COALESCE($10::jsonb, cover),
           seo = COALESCE($11::jsonb, seo),
           status = COALESCE($12, status),
           published_at = CASE
             WHEN COALESCE($12, status) = 'published'
               THEN COALESCE(published_at, now())
             ELSE published_at
           END,
           admin_edited_at = now(),
           updated_at = now()
         WHERE id = $1
         RETURNING *`,
        [
          request.params.id,
          typeof body.title === "string" ? body.title : null,
          typeof body.summary === "string" ? body.summary : null,
          typeof body.role === "string" ? body.role : null,
          typeof body.sortOrder === "number" ? body.sortOrder : null,
          typeof body.department === "string" ? body.department : null,
          typeof body.format === "string" ? body.format : null,
          typeof body.author === "string" ? body.author : null,
          nextBody ? JSON.stringify(nextBody) : null,
          nextCover ? JSON.stringify(nextCover) : null,
          nextSeo ? JSON.stringify(nextSeo) : null,
          status,
        ],
      );
      const insight = result.rows[0];
      if (!insight) throw notFound("Insight not found");
      await insertRevision(
        pool,
        "cms_insights",
        current.id,
        insight,
        request.auth!.user.id,
      );
      return { insight };
    },
  );

  for (const action of ["publish", "unpublish", "archive", "restore"] as const) {
    app.post<{ Params: { id: string } }>(
      `/api/v1/admin/insights/:id/${action}`,
      async (request) => {
        requirePermission(
          request,
          action === "publish" ? "cms.publish" : "cms.write",
        );
        const status =
          action === "publish"
            ? "published"
            : action === "archive"
              ? "archived"
              : "draft";
        const result = await pool.query(
          `UPDATE cms_insights SET
             status = $2,
             published_at = CASE WHEN $2 = 'published' THEN COALESCE(published_at, now()) ELSE published_at END,
             admin_edited_at = now(),
             updated_at = now()
           WHERE id = $1
           RETURNING *`,
          [request.params.id, status],
        );
        if (!result.rows[0]) throw notFound("Insight not found");
        await insertRevision(
          pool,
          "cms_insights",
          request.params.id,
          result.rows[0],
          request.auth!.user.id,
        );
        return { insight: result.rows[0] };
      },
    );
  }

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/insights/:id/revisions",
    async (request) => {
      requirePermission(request, "cms.read");
      const result = await pool.query(
        `SELECT id, revision, actor_user_id, created_at
         FROM cms_revisions
         WHERE entity_type = 'cms_insights' AND entity_id = $1
         ORDER BY revision DESC`,
        [request.params.id],
      );
      return { items: result.rows };
    },
  );

  app.delete<{ Params: { id: string } }>(
    "/api/v1/admin/insights/:id",
    async (request) => {
      requirePermission(request, "cms.write");
      const result = await pool.query(
        `DELETE FROM cms_insights WHERE id = $1 RETURNING id`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("Insight not found");
      return { ok: true, id: result.rows[0].id };
    },
  );

  await registerCmsAdminExtraRoutes(app, pool);
}
