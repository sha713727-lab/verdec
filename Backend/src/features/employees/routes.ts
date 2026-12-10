import type { FastifyInstance } from "fastify";
import { forbidden, notFound } from "../../shared/server/errors.js";
import { parseOptionalQueryUuid, parseUuid } from "../../shared/server/inputParsing.js";
import type { DbPool } from "../../shared/server/pool.js";
import { withTransaction } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";
import { registerDepartmentRoutes } from "./departmentRoutes.js";
import { parseEmployeeWrite } from "./employeeModel.js";
import {
  assertWriteReferences,
  employeeJoins,
  employeeSelect,
  replaceBrandAssignments,
} from "./employeeStore.js";

type AuthedRequest = {
  auth: { user: { isOwner: boolean; permissions: ReadonlySet<string> } } | null;
};

function canReadSensitive(request: AuthedRequest): boolean {
  const user = request.auth?.user;
  if (!user) return false;
  return user.isOwner || user.permissions.has("payroll.manage");
}

async function loadEmployeeDetail(
  pool: DbPool,
  corpId: string,
  employeeId: string,
  includeSensitive: boolean,
) {
  const result = await pool.query(
    `SELECT ${employeeSelect(includeSensitive)} ${employeeJoins}
     WHERE e.id = $1 AND e.corporation_id = $2`,
    [employeeId, corpId],
  );
  const employee = result.rows[0];
  if (!employee) throw notFound("Employee not found");
  const assignments = await pool.query<{ brand_id: string }>(
    `SELECT brand_id FROM employee_brand_assignments WHERE employee_id = $1`,
    [employeeId],
  );
  return {
    employee,
    brandIds: assignments.rows.map((row) => row.brand_id),
    canManageSalary: includeSensitive,
  };
}

export async function registerEmployeeRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  await registerDepartmentRoutes(app, pool);

  app.get<{ Querystring: { departmentId?: string } }>(
    "/api/v1/admin/employees",
    async (request) => {
      requirePermission(request, "employees.manage");
      const corpId = await ensureCorporation(pool);
      const departmentId = parseOptionalQueryUuid(
        request.query.departmentId,
        "departmentId",
      );
      const result = await pool.query(
        `SELECT ${employeeSelect(canReadSensitive(request))} ${employeeJoins}
         WHERE e.corporation_id = $1
           AND ($2::uuid IS NULL OR e.department_id = $2::uuid)
         ORDER BY e.full_name`,
        [corpId, departmentId],
      );
      return { items: result.rows };
    },
  );

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/employees/:id",
    async (request) => {
      requirePermission(request, "employees.manage");
      const corpId = await ensureCorporation(pool);
      return loadEmployeeDetail(
        pool,
        corpId,
        parseUuid(request.params.id, "id"),
        canReadSensitive(request),
      );
    },
  );

  app.post<{ Body: unknown }>("/api/v1/admin/employees", async (request) => {
    requirePermission(request, "employees.manage");
    const canWriteSalary = canReadSensitive(request);
    const write = parseEmployeeWrite(request.body, {
      mode: "create",
      canWriteSalary,
    });
    const corpId = await ensureCorporation(pool);
    await assertWriteReferences(pool, corpId, write);

    const employeeId = await withTransaction(pool, async (client) => {
      const columns = ["corporation_id", ...write.columns.map((c) => c.column)];
      const values = [corpId, ...write.columns.map((c) => c.value)];
      const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
      const inserted = await client.query<{ id: string }>(
        `INSERT INTO employees (${columns.join(", ")})
         VALUES (${placeholders}) RETURNING id`,
        values,
      );
      const id = inserted.rows[0]?.id;
      if (!id) throw new Error("Employee insert returned no row");
      await replaceBrandAssignments(client, id, write.brandIds ?? []);
      return id;
    });
    return loadEmployeeDetail(pool, corpId, employeeId, canWriteSalary);
  });

  app.patch<{ Params: { id: string }; Body: unknown }>(
    "/api/v1/admin/employees/:id",
    async (request) => {
      requirePermission(request, "employees.manage");
      const employeeId = parseUuid(request.params.id, "id");
      const canWriteSalary = canReadSensitive(request);
      const write = parseEmployeeWrite(request.body, {
        mode: "patch",
        canWriteSalary,
      });
      const corpId = await ensureCorporation(pool);
      await assertWriteReferences(pool, corpId, write);

      await withTransaction(pool, async (client) => {
        if (write.columns.length > 0) {
          const assignments = write.columns.map(
            (entry, index) => `${entry.column} = $${index + 3}`,
          );
          const updated = await client.query(
            `UPDATE employees SET ${[...assignments, "updated_at = now()"].join(", ")}
             WHERE id = $1 AND corporation_id = $2
             RETURNING id`,
            [employeeId, corpId, ...write.columns.map((entry) => entry.value)],
          );
          if (!updated.rows[0]) throw notFound("Employee not found");
        } else {
          const exists = await client.query(
            `SELECT id FROM employees WHERE id = $1 AND corporation_id = $2`,
            [employeeId, corpId],
          );
          if (!exists.rows[0]) throw notFound("Employee not found");
        }
        if (write.brandIds) {
          await replaceBrandAssignments(client, employeeId, write.brandIds);
        }
      });
      return loadEmployeeDetail(pool, corpId, employeeId, canWriteSalary);
    },
  );

  app.get("/api/v1/admin/payroll/runs", async (request) => {
    if (!canReadSensitive(request)) {
      throw forbidden("Payroll access denied");
    }
    requirePermission(request, "payroll.manage");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT * FROM payroll_runs WHERE corporation_id = $1 ORDER BY period_start DESC`,
      [corpId],
    );
    return { items: result.rows };
  });
}
