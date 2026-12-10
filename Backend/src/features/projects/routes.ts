import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import {
  requireBrandAccess,
  requirePermission,
} from "../auth/requireAuth.js";
import { registerProjectWriteRoutes } from "./projectWriteRoutes.js";

export async function registerProjectRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  await registerProjectWriteRoutes(app, pool);

  app.get("/api/v1/admin/projects", async (request) => {
    requirePermission(request, "projects.manage");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT p.id, p.name, p.status, p.brand_id, p.client_id, p.created_at,
              p.progress_percent, p.deadline_on, p.start_on,
              c.name AS client_name, b.name AS brand_name
       FROM projects p
       JOIN clients c ON c.id = p.client_id
       LEFT JOIN brands b ON b.id = p.brand_id
       WHERE p.corporation_id = $1 AND p.status <> 'cancelled'
       ORDER BY p.updated_at DESC`,
      [corpId],
    );
    const items = request.auth!.user.isOwner
      ? result.rows
      : result.rows.filter(
          (row: { brand_id: string | null }) =>
            !row.brand_id ||
            request.auth!.user.brandIds.includes(row.brand_id),
        );
    return { items };
  });

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/projects/:id",
    async (request) => {
      requirePermission(request, "projects.manage");
      const result = await pool.query(`SELECT * FROM projects WHERE id = $1`, [
        request.params.id,
      ]);
      const project = result.rows[0] as { brand_id: string | null } | undefined;
      if (!project) throw notFound("Project not found");
      requireBrandAccess(request, project.brand_id);
      const tasks = await pool.query(
        `SELECT * FROM project_tasks WHERE project_id = $1 ORDER BY sort_order`,
        [request.params.id],
      );
      const assignees = await pool.query(
        `SELECT employee_id FROM project_assignees WHERE project_id = $1`,
        [request.params.id],
      );
      return {
        project: result.rows[0],
        tasks: tasks.rows,
        assigneeIds: assignees.rows.map(
          (row: { employee_id: string }) => row.employee_id,
        ),
      };
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    "/api/v1/admin/projects",
    async (request) => {
      requirePermission(request, "projects.manage");
      const body = request.body ?? {};
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const clientId = typeof body.clientId === "string" ? body.clientId : "";
      if (!name || !clientId) throw badRequest("name and clientId required");
      const brandId = typeof body.brandId === "string" ? body.brandId : null;
      requireBrandAccess(request, brandId);
      const status =
        typeof body.status === "string" &&
        ["pending", "in_progress", "on_hold", "completed", "cancelled"].includes(
          body.status,
        )
          ? body.status
          : "pending";
      const corpId = await ensureCorporation(pool);
      const result = await pool.query(
        `INSERT INTO projects (
           corporation_id, client_id, brand_id, name, description, status,
           start_on, deadline_on, progress_percent, notes, deliverables
         ) VALUES (
           $1,$2,$3,$4,$5,$6,$7::date,$8::date,$9,$10,$11
         ) RETURNING *`,
        [
          corpId,
          clientId,
          brandId,
          name,
          typeof body.description === "string" ? body.description : "",
          status,
          typeof body.startOn === "string" ? body.startOn : null,
          typeof body.deadlineOn === "string" ? body.deadlineOn : null,
          typeof body.progressPercent === "number" ? body.progressPercent : 0,
          typeof body.notes === "string" ? body.notes : "",
          typeof body.deliverables === "string" ? body.deliverables : "",
        ],
      );
      const project = result.rows[0] as { id: string };
      if (Array.isArray(body.assigneeIds)) {
        for (const employeeId of body.assigneeIds) {
          if (typeof employeeId !== "string") continue;
          await pool.query(
            `INSERT INTO project_assignees (project_id, employee_id)
             VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [project.id, employeeId],
          );
        }
      }
      return { project };
    },
  );

  app.post<{ Params: { id: string } }>(
    "/api/v1/admin/projects/:id/archive",
    async (request) => {
      requirePermission(request, "projects.manage");
      const result = await pool.query(
        `UPDATE projects SET status = 'cancelled', updated_at = now()
         WHERE id = $1 RETURNING *`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("Project not found");
      return { project: result.rows[0] };
    },
  );
}
