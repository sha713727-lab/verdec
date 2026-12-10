import type { FastifyInstance } from "fastify";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";

export async function registerReportRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/reports/summary", async (request) => {
    requirePermission(request, "reports.read");
    const corpId = await ensureCorporation(pool);
    const brandFilter = request.auth!.user.isOwner
      ? null
      : request.auth!.user.brandIds;

    const clients = await pool.query<{ count: string }>(
      `SELECT count(*)::text AS count FROM clients
       WHERE corporation_id = $1 AND status = 'active'`,
      [corpId],
    );
    const projects = await pool.query<{ count: string }>(
      `SELECT count(*)::text AS count FROM projects
       WHERE corporation_id = $1 AND status = 'active'
         AND ($2::uuid[] IS NULL OR brand_id = ANY($2::uuid[]))`,
      [corpId, brandFilter],
    );
    const leadsOpen = await pool.query<{ count: string }>(
      `SELECT count(*)::text AS count FROM leads
       WHERE corporation_id = $1 AND stage NOT IN ('won','lost')
         AND ($2::uuid[] IS NULL OR brand_id = ANY($2::uuid[]))`,
      [corpId, brandFilter],
    );
    const invoicesByCurrency = await pool.query<{
      currency: string;
      issued_total_minor: string;
      paid_total_minor: string;
    }>(
      `SELECT currency,
              COALESCE(SUM(CASE WHEN status IN ('issued','overdue','paid') THEN total_minor ELSE 0 END),0)::text AS issued_total_minor,
              COALESCE(SUM(CASE WHEN status = 'paid' THEN total_minor ELSE 0 END),0)::text AS paid_total_minor
       FROM invoices
       WHERE corporation_id = $1
         AND ($2::uuid[] IS NULL OR brand_id = ANY($2::uuid[]))
       GROUP BY currency
       ORDER BY currency`,
      [corpId, brandFilter],
    );

    return {
      clientsActive: Number(clients.rows[0]?.count ?? 0),
      projectsActive: Number(projects.rows[0]?.count ?? 0),
      leadsOpen: Number(leadsOpen.rows[0]?.count ?? 0),
      invoicesByCurrency: invoicesByCurrency.rows,
      note: "Totals are per currency; no fake consolidation across currencies.",
    };
  });
}
