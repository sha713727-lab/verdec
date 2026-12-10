import type { FastifyInstance } from "fastify";
import type { DbPool } from "../../shared/server/pool.js";
import { registerExpenseRoutes } from "./expenseRoutes.js";
import { registerIncomeRoutes } from "./incomeRoutes.js";
import { registerOverviewRoutes } from "./overviewRoutes.js";
import { registerSalaryEmployeeRoutes } from "./salaryEmployeeRoutes.js";
import { registerSalaryRoutes } from "./salaryRoutes.js";

/** Income, expenses, salaries and the finance overview (all `finance.manage`). */
export async function registerFinanceTrackerRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  await registerOverviewRoutes(app, pool);
  await registerIncomeRoutes(app, pool);
  await registerExpenseRoutes(app, pool);
  await registerSalaryRoutes(app, pool);
  await registerSalaryEmployeeRoutes(app, pool);
}
