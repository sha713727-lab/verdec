import { badRequest } from "../../shared/server/errors.js";
import type { DbClient, DbPool } from "../../shared/server/pool.js";
import type { EmployeeWrite } from "./employeeModel.js";

export function employeeSelect(includeSensitive: boolean): string {
  return `e.id, e.employee_code, e.full_name, e.email, e.phone, e.status,
    e.hired_on::text AS hired_on, e.designation, e.shift_timings,
    e.department_id, d.name AS department_name,
    pb.id AS primary_brand_id, pb.name AS primary_brand_name,
    e.salary_currency, e.created_at, e.updated_at,
    ${
      includeSensitive
        ? "e.sensitive_notes, e.monthly_salary_minor::text AS monthly_salary_minor"
        : "NULL AS sensitive_notes, NULL AS monthly_salary_minor"
    }`;
}

export const employeeJoins = `
  FROM employees e
  LEFT JOIN departments d ON d.id = e.department_id
  LEFT JOIN LATERAL (
    SELECT b.id, b.name
    FROM employee_brand_assignments a
    JOIN brands b ON b.id = a.brand_id
    WHERE a.employee_id = e.id
    ORDER BY b.name
    LIMIT 1
  ) pb ON true`;

export async function assertWriteReferences(
  db: DbPool | DbClient,
  corpId: string,
  write: EmployeeWrite,
): Promise<void> {
  if (write.departmentId) {
    const found = await db.query(
      `SELECT 1 FROM departments WHERE id = $1 AND corporation_id = $2`,
      [write.departmentId, corpId],
    );
    if (!found.rows[0]) {
      throw badRequest("Department not found", { departmentId: "Unknown department" });
    }
  }
  if (write.brandIds && write.brandIds.length > 0) {
    const found = await db.query<{ id: string }>(
      `SELECT id FROM brands WHERE corporation_id = $1 AND id = ANY($2::uuid[])`,
      [corpId, write.brandIds],
    );
    if (found.rows.length !== write.brandIds.length) {
      throw badRequest("Brand not found", { brandIds: "Unknown brand" });
    }
  }
}

export async function replaceBrandAssignments(
  client: DbClient,
  employeeId: string,
  brandIds: string[],
): Promise<void> {
  await client.query(
    `DELETE FROM employee_brand_assignments WHERE employee_id = $1`,
    [employeeId],
  );
  if (brandIds.length === 0) return;
  await client.query(
    `INSERT INTO employee_brand_assignments (employee_id, brand_id)
     SELECT $1, brand_id FROM unnest($2::uuid[]) AS brand_id`,
    [employeeId, brandIds],
  );
}
