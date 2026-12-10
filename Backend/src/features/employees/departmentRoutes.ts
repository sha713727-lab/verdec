import type { FastifyInstance } from "fastify";
import { badRequest, conflict, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";
import {
  parseNullableUuid,
  parseUuid,
} from "../../shared/server/inputParsing.js";

function slugKey(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);
}

export async function registerDepartmentRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/departments", async (request) => {
    requirePermission(request, "employees.manage");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT id, key, name, brand_id, corporation_id
       FROM departments
       WHERE corporation_id = $1
       ORDER BY name`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.post<{ Body: { name?: unknown; key?: unknown; brandId?: unknown } }>(
    "/api/v1/admin/departments",
    async (request) => {
      requirePermission(request, "employees.manage");
      const name =
        typeof request.body?.name === "string" ? request.body.name.trim() : "";
      if (!name) throw badRequest("name required");
      const requestedKey =
        typeof request.body?.key === "string" ? request.body.key.trim() : "";
      const key = slugKey(requestedKey || name);
      if (!key) throw badRequest("Invalid department name");
      const corpId = await ensureCorporation(pool);
      try {
        const result = await pool.query(
          `INSERT INTO departments (corporation_id, brand_id, key, name)
           VALUES ($1, $2, $3, $4)
           RETURNING id, key, name, brand_id`,
          [
            corpId,
            parseNullableUuid(request.body?.brandId, "brandId"),
            key,
            name,
          ],
        );
        return { department: result.rows[0] };
      } catch (error) {
        const code =
          error && typeof error === "object" && "code" in error
            ? String(error.code)
            : "";
        if (code === "23505") throw conflict("Department already exists");
        throw error;
      }
    },
  );

  app.patch<{ Params: { id: string }; Body: { name?: unknown } }>(
    "/api/v1/admin/departments/:id",
    async (request) => {
      requirePermission(request, "employees.manage");
      const name =
        typeof request.body?.name === "string" ? request.body.name.trim() : "";
      if (!name) throw badRequest("name required");
      const key = slugKey(name);
      if (!key) throw badRequest("Invalid department name");
      try {
        const result = await pool.query(
          `UPDATE departments SET name = $2, key = $3
           WHERE id = $1
           RETURNING id, key, name, brand_id`,
          [parseUuid(request.params.id, "id"), name, key],
        );
        if (!result.rows[0]) throw notFound("Department not found");
        return { department: result.rows[0] };
      } catch (error) {
        const code =
          error && typeof error === "object" && "code" in error
            ? String(error.code)
            : "";
        if (code === "23505") throw conflict("Department name already used");
        throw error;
      }
    },
  );
}
