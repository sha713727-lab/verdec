import type { FastifyInstance } from "fastify";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requireFinance } from "./trackerScope.js";

type EmployeeOptionRow = {
  id: string;
  full_name: string;
  employee_code: string | null;
  monthly_salary_minor: string | null;
  salary_currency: string;
  primary_brand_id: string | null;
};

/** Active employees a finance user may record salaries for (finance.manage, not employees.manage). */
export async function registerSalaryEmployeeRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/finance/salary-employees", async (request) => {
    const user = requireFinance(request);
    const corpId = await ensureCorporation(pool);
    const result = await pool.query<EmployeeOptionRow>(
      `SELECT e.id, e.full_name, e.employee_code,
              e.monthly_salary_minor::text AS monthly_salary_minor,
              e.salary_currency::text AS salary_currency,
              (SELECT a.brand_id FROM employee_brand_assignments a
               JOIN brands b ON b.id = a.brand_id
               WHERE a.employee_id = e.id ORDER BY b.name LIMIT 1) AS primary_brand_id
       FROM employees e
       WHERE e.corporation_id = $1 AND e.status = 'active'
         AND ($2::uuid[] IS NULL OR EXISTS (
           SELECT 1 FROM employee_brand_assignments a
           WHERE a.employee_id = e.id AND a.brand_id = ANY($2::uuid[])))
       ORDER BY e.full_name`,
      [corpId, user.isOwner ? null : [...user.brandIds]],
    );
    return {
      items: result.rows.map((row) => ({
        id: row.id,
        fullName: row.full_name,
        employeeCode: row.employee_code,
        monthlySalaryMinor:
          row.monthly_salary_minor === null
            ? null
            : Number(row.monthly_salary_minor),
        salaryCurrency: row.salary_currency,
        primaryBrandId: row.primary_brand_id,
      })),
    };
  });
}
