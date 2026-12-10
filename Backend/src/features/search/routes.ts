import type { FastifyInstance } from "fastify";
import { badRequest } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";

export async function registerSearchRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get<{ Querystring: { q?: string } }>(
    "/api/v1/admin/search",
    async (request) => {
      requirePermission(request, "admin.access");
      const q = request.query.q?.trim() ?? "";
      if (q.length < 2) throw badRequest("q must be at least 2 characters");
      const corpId = await ensureCorporation(pool);
      const pattern = `%${q.replace(/[%_]/g, "\\$&")}%`;

      const [clients, projects, leads, insights] = await Promise.all([
        pool.query(
          `SELECT id, name FROM clients
           WHERE corporation_id = $1 AND name ILIKE $2
           ORDER BY name LIMIT 10`,
          [corpId, pattern],
        ),
        pool.query(
          `SELECT id, name FROM projects
           WHERE corporation_id = $1 AND name ILIKE $2
           ORDER BY name LIMIT 10`,
          [corpId, pattern],
        ),
        pool.query(
          `SELECT id, title, contact_email FROM leads
           WHERE corporation_id = $1 AND (title ILIKE $2 OR contact_name ILIKE $2)
           ORDER BY updated_at DESC LIMIT 10`,
          [corpId, pattern],
        ),
        pool.query(
          `SELECT id, slug, title, status FROM cms_insights
           WHERE corporation_id = $1 AND (title ILIKE $2 OR slug ILIKE $2)
           ORDER BY updated_at DESC LIMIT 10`,
          [corpId, pattern],
        ),
      ]);

      return {
        groups: {
          clients: clients.rows,
          projects: projects.rows,
          leads: leads.rows.map((row: { id: string; title: string }) => ({
            id: row.id,
            title: row.title,
          })),
          insights: insights.rows,
        },
      };
    },
  );
}
