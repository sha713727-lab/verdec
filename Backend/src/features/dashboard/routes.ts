import type { FastifyInstance } from "fastify";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";

export async function registerDashboardRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/dashboard", async (request) => {
    requirePermission(request, "admin.access");
    const corpId = await ensureCorporation(pool);
    const brandFilter = request.auth!.user.isOwner
      ? null
      : request.auth!.user.brandIds;

    const [brands, clients, projects, leads, invoices, insights] =
      await Promise.all([
        pool.query<{ count: string }>(
          `SELECT count(*)::text AS count FROM brands
           WHERE corporation_id = $1 AND is_active = true
             AND ($2::uuid[] IS NULL OR id = ANY($2::uuid[]))`,
          [corpId, brandFilter],
        ),
        pool.query<{ count: string }>(
          `SELECT count(*)::text AS count FROM clients
           WHERE corporation_id = $1 AND status = 'active'`,
          [corpId],
        ),
        pool.query<{ count: string }>(
          `SELECT count(*)::text AS count FROM projects
           WHERE corporation_id = $1 AND status = 'active'
             AND ($2::uuid[] IS NULL OR brand_id = ANY($2::uuid[]))`,
          [corpId, brandFilter],
        ),
        pool.query<{ count: string }>(
          `SELECT count(*)::text AS count FROM leads
           WHERE corporation_id = $1 AND stage NOT IN ('won','lost')
             AND ($2::uuid[] IS NULL OR brand_id = ANY($2::uuid[]))`,
          [corpId, brandFilter],
        ),
        pool.query<{ currency: string; total_minor: string }>(
          `SELECT currency, COALESCE(SUM(total_minor),0)::text AS total_minor
           FROM invoices
           WHERE corporation_id = $1 AND status IN ('issued','overdue')
             AND ($2::uuid[] IS NULL OR brand_id = ANY($2::uuid[]))
           GROUP BY currency`,
          [corpId, brandFilter],
        ),
        pool.query<{ count: string }>(
          `SELECT count(*)::text AS count FROM cms_insights
           WHERE corporation_id = $1 AND status = 'published'`,
          [corpId],
        ),
      ]);

    return {
      kpis: {
        brandsActive: Number(brands.rows[0]?.count ?? 0),
        clientsActive: Number(clients.rows[0]?.count ?? 0),
        projectsActive: Number(projects.rows[0]?.count ?? 0),
        leadsOpen: Number(leads.rows[0]?.count ?? 0),
        insightsPublished: Number(insights.rows[0]?.count ?? 0),
        openInvoicesByCurrency: invoices.rows,
      },
    };
  });
}
