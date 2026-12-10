import type { FastifyInstance } from "fastify";
import { parseCurrency } from "../../shared/server/inputParsing.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import {
  brandPredicate,
  datePredicate,
  DEFAULT_CURRENCY,
  parsePeriod,
  requireFinance,
  resolveBrandFilter,
} from "./trackerScope.js";

type TotalRow = { brand_id: string | null; total: string };
type Totals = { income: number; expenses: number; salaries: number };

/** Params: $1 corp, $2 start, $3 end, $4 brand, $5 allowed brands, $6 currency. */
const incomeSql = `
  SELECT brand_id, COALESCE(SUM(amount_minor), 0)::text AS total
  FROM income_entries
  WHERE corporation_id = $1 AND currency = $6
    AND ${datePredicate("received_on", "$2", "$3")}
    AND ${brandPredicate("brand_id", "$4", "$5")}
  GROUP BY brand_id`;

const expenseSql = `
  SELECT brand_id, COALESCE(SUM(amount_minor), 0)::text AS total
  FROM expenses
  WHERE corporation_id = $1 AND currency = $6
    AND payment_status = 'paid' AND is_salary = false
    AND ${datePredicate("spent_at", "$2", "$3")}
    AND ${brandPredicate("brand_id", "$4", "$5")}
  GROUP BY brand_id`;

/** Params: $1 corp, $2 year, $3 month, $4 brand, $5 allowed brands, $6 currency. */
const salarySql = `
  SELECT brand_id, COALESCE(SUM(amount_minor), 0)::text AS total
  FROM salary_entries
  WHERE corporation_id = $1 AND currency = $6
    AND payment_status = 'paid'
    AND ($2::int IS NULL OR year = $2::int)
    AND ($3::int IS NULL OR month = $3::int)
    AND ${brandPredicate("brand_id", "$4", "$5")}
  GROUP BY brand_id`;

/** Params: $1 corp, $2 start, $3 end, $4 brand, $5 allowed, $6 currency, $7 year, $8 month. */
const otherCurrencySql = `
  SELECT DISTINCT currency::text AS currency FROM (
    SELECT currency FROM income_entries
    WHERE corporation_id = $1 AND currency <> $6
      AND ${datePredicate("received_on", "$2", "$3")}
      AND ${brandPredicate("brand_id", "$4", "$5")}
    UNION ALL
    SELECT currency FROM expenses
    WHERE corporation_id = $1 AND currency <> $6
      AND payment_status = 'paid' AND is_salary = false
      AND ${datePredicate("spent_at", "$2", "$3")}
      AND ${brandPredicate("brand_id", "$4", "$5")}
    UNION ALL
    SELECT currency FROM salary_entries
    WHERE corporation_id = $1 AND currency <> $6
      AND payment_status = 'paid'
      AND ($7::int IS NULL OR year = $7::int)
      AND ($8::int IS NULL OR month = $8::int)
      AND ${brandPredicate("brand_id", "$4", "$5")}
  ) mixed
  ORDER BY 1`;
function addTotal(
  rows: Map<string | null, Totals>,
  source: TotalRow[],
  key: keyof Totals,
): void {
  for (const row of source) {
    const entry = rows.get(row.brand_id) ?? { income: 0, expenses: 0, salaries: 0 };
    entry[key] += Number(row.total);
    rows.set(row.brand_id, entry);
  }
}

export async function registerOverviewRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get<{ Querystring: Record<string, unknown> }>(
    "/api/v1/admin/finance/overview",
    async (request) => {
      const user = requireFinance(request);
      const period = parsePeriod(request.query);
      const scope = resolveBrandFilter(user, request, request.query);
      const currency =
        request.query.currency === undefined || request.query.currency === ""
          ? DEFAULT_CURRENCY
          : parseCurrency(request.query.currency);
      const corpId = await ensureCorporation(pool);
      const shared = [scope.brandId, scope.allowedBrandIds, currency];
      const dateParams = [corpId, period.start, period.end, ...shared];
      const salaryParams = [corpId, period.year, period.month, ...shared];
      const mixedParams = [...dateParams, period.year, period.month];

      const [income, expenses, salaries, mixed] = await Promise.all([
        pool.query<TotalRow>(incomeSql, dateParams),
        pool.query<TotalRow>(expenseSql, dateParams),
        pool.query<TotalRow>(salarySql, salaryParams),
        pool.query<{ currency: string }>(otherCurrencySql, mixedParams),
      ]);
      const byBrand = new Map<string | null, Totals>();
      addTotal(byBrand, income.rows, "income");
      addTotal(byBrand, expenses.rows, "expenses");
      addTotal(byBrand, salaries.rows, "salaries");

      const brandIds = [...byBrand.keys()].filter(
        (id): id is string => id !== null,
      );
      const names = await pool.query<{ id: string; name: string }>(
        `SELECT id, name FROM brands WHERE id = ANY($1::uuid[])`,
        [brandIds],
      );
      const nameById = new Map(names.rows.map((row) => [row.id, row.name]));

      const brands = [...byBrand.entries()]
        .map(([brandId, totals]) => ({
          brandId,
          brandName: brandId ? (nameById.get(brandId) ?? "Unknown brand") : "Unassigned",
          incomeMinor: totals.income,
          expensesExcludingSalariesMinor: totals.expenses,
          salariesMinor: totals.salaries,
          netSurplusMinor: totals.income - totals.expenses - totals.salaries,
        }))
        .sort((a, b) => {
          if (a.brandId === null) return 1;
          if (b.brandId === null) return -1;
          return a.brandName.localeCompare(b.brandName);
        });

      const sum = (pick: (row: (typeof brands)[number]) => number) =>
        brands.reduce((total, row) => total + pick(row), 0);
      const incomeMinor = sum((row) => row.incomeMinor);
      const expensesMinor = sum((row) => row.expensesExcludingSalariesMinor);
      const salariesMinor = sum((row) => row.salariesMinor);

      return {
        currency,
        period: { year: period.year, month: period.month },
        totals: {
          incomeMinor,
          expensesExcludingSalariesMinor: expensesMinor,
          salariesMinor,
          netSurplusMinor: incomeMinor - expensesMinor - salariesMinor,
        },
        brands,
        excludedCurrencies: mixed.rows.map((row) => row.currency),
      };
    },
  );
}
