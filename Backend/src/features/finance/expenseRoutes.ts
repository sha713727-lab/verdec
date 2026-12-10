import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import {
  hasKey,
  parseCurrency,
  parseDateOnly,
  parseEnum,
  parseNullableUuid,
  parseOptionalQueryUuid,
  parseRequiredText,
  parseUuid,
  readBody,
} from "../../shared/server/inputParsing.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { parseAmountMinor } from "./moneyModel.js";
import { registerExpenseCategoryRoutes } from "./expenseCategories.js";
import {
  assertWritableBrand,
  brandPredicate,
  datePredicate,
  DEFAULT_CURRENCY,
  parsePeriod,
  requireFinance,
  resolveBrandFilter,
} from "./trackerScope.js";
import {
  assertBrandInCorporation,
  buildInsert,
  buildUpdate,
  moneyFields,
  type ColumnValue,
} from "./trackerStore.js";

const PAYMENT_STATUSES = ["paid", "unpaid"] as const;

type ExpenseRow = {
  id: string;
  brand_id: string | null;
  brand_name: string | null;
  category_id: string | null;
  category_name: string | null;
  description: string;
  amount_minor: string;
  currency: string;
  spent_at: string;
  payment_status: string;
  is_salary: boolean;
  created_at: Date;
};

const expenseSelect = `x.id, x.brand_id, b.name AS brand_name, x.category_id,
  c.name AS category_name, x.description, x.amount_minor::text AS amount_minor,
  x.currency::text AS currency, x.spent_at::text AS spent_at,
  x.payment_status, x.is_salary, x.created_at`;

const expenseJoins = `FROM expenses x
  LEFT JOIN brands b ON b.id = x.brand_id
  LEFT JOIN expense_categories c ON c.id = x.category_id`;

function toExpense(row: ExpenseRow) {
  return {
    id: row.id,
    brandId: row.brand_id,
    brandName: row.brand_name,
    categoryId: row.category_id,
    categoryName: row.category_name,
    description: row.description,
    ...moneyFields(row.amount_minor, row.currency),
    spentOn: row.spent_at,
    paymentStatus: row.payment_status,
    isSalary: row.is_salary,
    createdAt: row.created_at,
  };
}

function parseExpense(input: unknown, mode: "create" | "patch"): ColumnValue[] {
  const body = readBody(input);
  const columns: ColumnValue[] = [];
  const isCreate = mode === "create";
  if (isCreate || hasKey(body, "description")) {
    columns.push({ column: "description", value: parseRequiredText(body.description, "description", 500) });
  }
  if (isCreate || hasKey(body, "amount")) {
    columns.push({ column: "amount_minor", value: parseAmountMinor(body.amount) });
  }
  if (isCreate || hasKey(body, "spentOn")) {
    columns.push({ column: "spent_at", value: parseDateOnly(body.spentOn, "spentOn") });
  }
  if (hasKey(body, "currency")) {
    columns.push({ column: "currency", value: parseCurrency(body.currency) });
  } else if (isCreate) {
    columns.push({ column: "currency", value: DEFAULT_CURRENCY });
  }
  if (hasKey(body, "brandId")) {
    columns.push({ column: "brand_id", value: parseNullableUuid(body.brandId, "brandId") });
  }
  if (hasKey(body, "categoryId")) {
    columns.push({ column: "category_id", value: parseNullableUuid(body.categoryId, "categoryId") });
  }
  if (hasKey(body, "paymentStatus")) {
    columns.push({ column: "payment_status", value: parseEnum(body.paymentStatus, "paymentStatus", PAYMENT_STATUSES) });
  }
  return columns;
}

function valueOf(columns: ColumnValue[], column: string): unknown {
  return columns.find((item) => item.column === column)?.value;
}

async function assertCategoryInCorporation(
  pool: DbPool,
  corpId: string,
  categoryId: unknown,
): Promise<void> {
  if (typeof categoryId !== "string") return;
  const found = await pool.query(
    `SELECT 1 FROM expense_categories WHERE id = $1 AND corporation_id = $2`,
    [categoryId, corpId],
  );
  if (!found.rows[0]) {
    throw badRequest("Category not found", { categoryId: "Unknown category" });
  }
}

async function loadExpense(pool: DbPool, corpId: string, id: string | undefined) {
  const result = await pool.query<ExpenseRow>(
    `SELECT ${expenseSelect} ${expenseJoins}
     WHERE x.id = $1 AND x.corporation_id = $2`,
    [id ?? null, corpId],
  );
  const row = result.rows[0];
  if (!row) throw notFound("Expense not found");
  return { expense: toExpense(row) };
}

export async function registerExpenseRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  await registerExpenseCategoryRoutes(app, pool);

  app.get<{ Querystring: Record<string, unknown> }>(
    "/api/v1/admin/finance/expenses",
    async (request) => {
      const user = requireFinance(request);
      const period = parsePeriod(request.query);
      const scope = resolveBrandFilter(user, request, request.query);
      const categoryId = parseOptionalQueryUuid(request.query.categoryId, "categoryId");
      const status =
        request.query.paymentStatus === undefined || request.query.paymentStatus === ""
          ? null
          : parseEnum(request.query.paymentStatus, "paymentStatus", PAYMENT_STATUSES);
      const corpId = await ensureCorporation(pool);
      const result = await pool.query<ExpenseRow>(
        `SELECT ${expenseSelect} ${expenseJoins}
         WHERE x.corporation_id = $1
           AND ${datePredicate("x.spent_at", "$2", "$3")}
           AND ${brandPredicate("x.brand_id", "$4", "$5")}
           AND ($6::uuid IS NULL OR x.category_id = $6::uuid)
           AND ($7::text IS NULL OR x.payment_status = $7::text)
         ORDER BY x.spent_at DESC, x.created_at DESC`,
        [corpId, period.start, period.end, scope.brandId, scope.allowedBrandIds, categoryId, status],
      );
      return { items: result.rows.map(toExpense) };
    },
  );

  app.post<{ Body: unknown }>("/api/v1/admin/finance/expenses", async (request) => {
    const user = requireFinance(request);
    const columns = parseExpense(request.body, "create");
    const rawBrand = valueOf(columns, "brand_id");
    const brandId = typeof rawBrand === "string" ? rawBrand : null;
    assertWritableBrand(user, request, brandId);
    const corpId = await ensureCorporation(pool);
    await assertBrandInCorporation(pool, corpId, brandId);
    await assertCategoryInCorporation(pool, corpId, valueOf(columns, "category_id"));
    const insert = buildInsert(corpId, columns);
    const created = await pool.query<{ id: string }>(
      `INSERT INTO expenses (${insert.names})
       VALUES (${insert.placeholders}) RETURNING id`,
      insert.values,
    );
    return loadExpense(pool, corpId, created.rows[0]?.id);
  });

  app.patch<{ Params: { id: string }; Body: unknown }>(
    "/api/v1/admin/finance/expenses/:id",
    async (request) => {
      const user = requireFinance(request);
      const id = parseUuid(request.params.id, "id");
      const columns = parseExpense(request.body, "patch");
      const corpId = await ensureCorporation(pool);
      const current = await pool.query<{ brand_id: string | null }>(
        `SELECT brand_id FROM expenses WHERE id = $1 AND corporation_id = $2`,
        [id, corpId],
      );
      const existing = current.rows[0];
      if (!existing) throw notFound("Expense not found");
      assertWritableBrand(user, request, existing.brand_id);
      const nextBrand = valueOf(columns, "brand_id");
      if (nextBrand !== undefined) {
        const brandId = typeof nextBrand === "string" ? nextBrand : null;
        assertWritableBrand(user, request, brandId);
        await assertBrandInCorporation(pool, corpId, brandId);
      }
      await assertCategoryInCorporation(pool, corpId, valueOf(columns, "category_id"));
      const update = buildUpdate(columns, false);
      await pool.query(
        `UPDATE expenses SET ${update.assignments}
         WHERE id = $1 AND corporation_id = $2`,
        [id, corpId, ...update.values],
      );
      return loadExpense(pool, corpId, id);
    },
  );
}
