import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import {
  requireBrandAccess,
  requirePermission,
} from "../auth/requireAuth.js";

const STATUSES = [
  "pending",
  "in_progress",
  "on_hold",
  "completed",
  "cancelled",
] as const;

export async function registerProjectWriteRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>(
    "/api/v1/admin/projects/:id",
    async (request) => {
      requirePermission(request, "projects.manage");
      const current = await pool.query(`SELECT * FROM projects WHERE id = $1`, [
        request.params.id,
      ]);
      const project = current.rows[0] as
        | { id: string; brand_id: string | null }
        | undefined;
      if (!project) throw notFound("Project not found");
      requireBrandAccess(request, project.brand_id);

      const body = request.body ?? {};
      const status =
        typeof body.status === "string" &&
        (STATUSES as readonly string[]).includes(body.status)
          ? body.status
          : null;
      if (typeof body.status === "string" && !status) {
        throw badRequest("Invalid status");
      }

      const result = await pool.query(
        `UPDATE projects SET
           name = COALESCE($2, name),
           description = COALESCE($3, description),
           status = COALESCE($4, status),
           client_id = COALESCE($5::uuid, client_id),
           brand_id = COALESCE($6::uuid, brand_id),
           start_on = COALESCE($7::date, start_on),
           deadline_on = COALESCE($8::date, deadline_on),
           progress_percent = COALESCE($9, progress_percent),
           notes = COALESCE($10, notes),
           deliverables = COALESCE($11, deliverables),
           updated_at = now()
         WHERE id = $1
         RETURNING *`,
        [
          request.params.id,
          typeof body.name === "string" ? body.name.trim() : null,
          typeof body.description === "string" ? body.description : null,
          status,
          typeof body.clientId === "string" ? body.clientId : null,
          typeof body.brandId === "string" ? body.brandId : null,
          typeof body.startOn === "string" ? body.startOn : null,
          typeof body.deadlineOn === "string" ? body.deadlineOn : null,
          typeof body.progressPercent === "number"
            ? body.progressPercent
            : null,
          typeof body.notes === "string" ? body.notes : null,
          typeof body.deliverables === "string" ? body.deliverables : null,
        ],
      );

      if (Array.isArray(body.assigneeIds)) {
        const ids = body.assigneeIds.filter(
          (id): id is string => typeof id === "string",
        );
        await pool.query(
          `DELETE FROM project_assignees WHERE project_id = $1`,
          [request.params.id],
        );
        for (const employeeId of ids) {
          await pool.query(
            `INSERT INTO project_assignees (project_id, employee_id)
             VALUES ($1, $2) ON CONFLICT DO NOTHING`,
            [request.params.id, employeeId],
          );
        }
      }

      return { project: result.rows[0] };
    },
  );
}
