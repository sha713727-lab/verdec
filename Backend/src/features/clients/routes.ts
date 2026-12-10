import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import {
  requireBrandAccess,
  requirePermission,
} from "../auth/requireAuth.js";

export async function registerClientRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/clients", async (request) => {
    requirePermission(request, "clients.manage");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT c.id, c.name, c.status, c.notes, c.created_at, c.updated_at,
              COALESCE(array_agg(e.brand_id) FILTER (WHERE e.brand_id IS NOT NULL), '{}') AS brand_ids
       FROM clients c
       LEFT JOIN client_brand_engagements e ON e.client_id = c.id
       WHERE c.corporation_id = $1 AND c.status <> 'archived'
       GROUP BY c.id
       ORDER BY c.name`,
      [corpId],
    );
    const items = request.auth!.user.isOwner
      ? result.rows
      : result.rows.filter((row: { brand_ids: string[] }) =>
          row.brand_ids.some((id) => request.auth!.user.brandIds.includes(id)),
        );
    return { items };
  });

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/clients/:id",
    async (request) => {
      requirePermission(request, "clients.manage");
      const client = await pool.query(`SELECT * FROM clients WHERE id = $1`, [
        request.params.id,
      ]);
      if (!client.rows[0]) throw notFound("Client not found");
      const engagements = await pool.query(
        `SELECT brand_id, status FROM client_brand_engagements WHERE client_id = $1`,
        [request.params.id],
      );
      for (const eng of engagements.rows) {
        requireBrandAccess(request, eng.brand_id as string);
      }
      const contacts = await pool.query(
        `SELECT * FROM client_contacts WHERE client_id = $1`,
        [request.params.id],
      );
      return {
        client: client.rows[0],
        engagements: engagements.rows,
        contacts: contacts.rows,
      };
    },
  );

  app.post<{ Body: { name?: unknown; notes?: unknown; brandId?: unknown } }>(
    "/api/v1/admin/clients",
    async (request) => {
      requirePermission(request, "clients.manage");
      const name =
        typeof request.body?.name === "string" ? request.body.name.trim() : "";
      if (!name) throw badRequest("name required");
      const brandId =
        typeof request.body?.brandId === "string"
          ? request.body.brandId
          : null;
      if (brandId) requireBrandAccess(request, brandId);
      const corpId = await ensureCorporation(pool);
      const result = await pool.query(
        `INSERT INTO clients (corporation_id, name, notes)
         VALUES ($1, $2, $3) RETURNING *`,
        [
          corpId,
          name,
          typeof request.body?.notes === "string" ? request.body.notes : "",
        ],
      );
      const client = result.rows[0];
      if (brandId && client) {
        await pool.query(
          `INSERT INTO client_brand_engagements (client_id, brand_id)
           VALUES ($1, $2)`,
          [client.id, brandId],
        );
      }
      return { client };
    },
  );

  app.post<{ Params: { id: string } }>(
    "/api/v1/admin/clients/:id/archive",
    async (request) => {
      requirePermission(request, "clients.manage");
      const result = await pool.query(
        `UPDATE clients SET status = 'archived', updated_at = now()
         WHERE id = $1 RETURNING *`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("Client not found");
      return { client: result.rows[0] };
    },
  );
}
