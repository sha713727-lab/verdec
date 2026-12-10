import type { FastifyInstance } from "fastify";
import { badRequest, conflict, notFound } from "../../shared/server/errors.js";
import {
  hasKey,
  isUniqueViolation,
  parseCurrency,
  parseEnum,
  parseIntegerInRange,
  parseNullableUuid,
  parseOptionalQueryUuid,
  parseText,
  parseUuid,
  readBody,
} from "../../shared/server/inputParsing.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { parseAmountMinor } from "./moneyModel.js";
import {
  assertWritableBrand,
  brandPredicate,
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
const CONFLICT_MESSAGE =
  "A salary entry already exists for this employee and month";

type SalaryRow = {
  id: string;
  employee_id: string;
  employee_name: string;
  employee_code: string | null;
  brand_id: string | null;
  brand_name: string | null;
  department_id: string | null;
  department_name: string | null;
  year: number;
  month: number;
  amount_minor: string;
  currency: string;
  payment_status: string;
  remarks: string;
  created_at: Date;
};

type EmployeeDefaults = {
  monthly_salary_minor: string | null;
  salary_currency: string;
  primary_brand_id: string | null;
};

const salarySelect = `s.id, s.employee_id, e.full_name AS employee_name,
  e.employee_code, s.brand_id, b.name AS brand_name,
  e.department_id, d.name AS department_name, s.year, s.month,
  s.amount_minor::text AS amount_minor, s.currency::text AS currency,
  s.payment_status, s.remarks, s.created_at`;

const salaryJoins = `FROM salary_entries s
  JOIN employees e ON e.id = s.employee_id
  LEFT JOIN brands b ON b.id = s.brand_id
  LEFT JOIN departments d ON d.id = e.department_id`;

function toSalary(row: SalaryRow) {
  return {
    id: row.id,
    employeeId: row.employee_id,
    employeeName: row.employee_name,
    employeeCode: row.employee_code,
    brandId: row.brand_id,
    brandName: row.brand_name,
    departmentId: row.department_id,
    departmentName: row.department_name,
    year: row.year,
    month: row.month,
    ...moneyFields(row.amount_minor, row.currency),
    paymentStatus: row.payment_status,
    remarks: row.remarks,
    createdAt: row.created_at,
  };
}

function parseSalaryFields(body: Record<string, unknown>): ColumnValue[] {
  const columns: ColumnValue[] = [];
  if (hasKey(body, "amount")) {
    columns.push({ column: "amount_minor", value: parseAmountMinor(body.amount) });
  }
  if (hasKey(body, "currency")) {
    columns.push({ column: "currency", value: parseCurrency(body.currency) });
  }
  if (hasKey(body, "year")) {
    columns.push({ column: "year", value: parseIntegerInRange(body.year, "year", 2000, 2100) });
  }
  if (hasKey(body, "month")) {
    columns.push({ column: "month", value: parseIntegerInRange(body.month, "month", 1, 12) });
  }
  if (hasKey(body, "brandId")) {
    columns.push({ column: "brand_id", value: parseNullableUuid(body.brandId, "brandId") });
  }
  if (hasKey(body, "paymentStatus")) {
    columns.push({ column: "payment_status", value: parseEnum(body.paymentStatus, "paymentStatus", PAYMENT_STATUSES) });
  }
  if (hasKey(body, "remarks")) {
    columns.push({ column: "remarks", value: parseText(body.remarks ?? "", "remarks", 2000) });
  }
  return columns;
}

function columnValue(columns: ColumnValue[], column: string): unknown {
  return columns.find((item) => item.column === column)?.value;
}

async function loadSalary(pool: DbPool, corpId: string, id: string | undefined) {
  const result = await pool.query<SalaryRow>(
    `SELECT ${salarySelect} ${salaryJoins}
     WHERE s.id = $1 AND s.corporation_id = $2`,
    [id ?? null, corpId],
  );
  const row = result.rows[0];
  if (!row) throw notFound("Salary entry not found");
  return { salary: toSalary(row) };
}

async function loadEmployeeDefaults(
  pool: DbPool,
  corpId: string,
  employeeId: string,
): Promise<EmployeeDefaults> {
  const result = await pool.query<EmployeeDefaults>(
    `SELECT e.monthly_salary_minor::text AS monthly_salary_minor, e.salary_currency::text AS salary_currency,
            (SELECT a.brand_id FROM employee_brand_assignments a
             JOIN brands b ON b.id = a.brand_id
             WHERE a.employee_id = e.id ORDER BY b.name LIMIT 1) AS primary_brand_id
     FROM employees e WHERE e.id = $1 AND e.corporation_id = $2`,
    [employeeId, corpId],
  );
  const row = result.rows[0];
  if (!row) throw badRequest("Employee not found", { employeeId: "Unknown employee" });
  return row;
}

export async function registerSalaryRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get<{ Querystring: Record<string, unknown> }>(
    "/api/v1/admin/finance/salaries",
    async (request) => {
      const user = requireFinance(request);
      const period = parsePeriod(request.query);
      const scope = resolveBrandFilter(user, request, request.query);
      const employeeId = parseOptionalQueryUuid(request.query.employeeId, "employeeId");
      const status =
        request.query.paymentStatus === undefined || request.query.paymentStatus === ""
          ? null
          : parseEnum(request.query.paymentStatus, "paymentStatus", PAYMENT_STATUSES);
      const corpId = await ensureCorporation(pool);
      const result = await pool.query<SalaryRow>(
        `SELECT ${salarySelect} ${salaryJoins}
         WHERE s.corporation_id = $1
           AND ($2::int IS NULL OR s.year = $2::int)
           AND ($3::int IS NULL OR s.month = $3::int)
           AND ${brandPredicate("s.brand_id", "$4", "$5")}
           AND ($6::uuid IS NULL OR s.employee_id = $6::uuid)
           AND ($7::text IS NULL OR s.payment_status = $7::text)
         ORDER BY s.year DESC, s.month DESC, e.full_name`,
        [corpId, period.year, period.month, scope.brandId, scope.allowedBrandIds, employeeId, status],
      );
      return { items: result.rows.map(toSalary) };
    },
  );

  app.post<{ Body: unknown }>("/api/v1/admin/finance/salaries", async (request) => {
    const user = requireFinance(request);
    const body = readBody(request.body);
    const employeeId = parseUuid(body.employeeId, "employeeId");
    const corpId = await ensureCorporation(pool);
    const defaults = await loadEmployeeDefaults(pool, corpId, employeeId);
    const fields = parseSalaryFields(body);
    const present = new Set(fields.map((item) => item.column));

    if (!present.has("year") || !present.has("month")) {
      throw badRequest("year and month are required", { month: "Required" });
    }
    if (!present.has("amount_minor")) {
      if (defaults.monthly_salary_minor === null) {
        throw badRequest("amount is required: employee has no monthly salary", { amount: "Required" });
      }
      fields.push({ column: "amount_minor", value: Number(defaults.monthly_salary_minor) });
      if (!present.has("currency")) {
        fields.push({ column: "currency", value: defaults.salary_currency });
      }
    }
    if (!fields.some((item) => item.column === "currency")) {
      fields.push({ column: "currency", value: DEFAULT_CURRENCY });
    }
    const requestedBrand = columnValue(fields, "brand_id");
    const brandId =
      typeof requestedBrand === "string"
        ? requestedBrand
        : present.has("brand_id")
          ? null
          : defaults.primary_brand_id;
    if (!present.has("brand_id")) fields.push({ column: "brand_id", value: brandId });
    assertWritableBrand(user, request, brandId);
    await assertBrandInCorporation(pool, corpId, brandId);

    const insert = buildInsert(corpId, [
      { column: "employee_id", value: employeeId },
      { column: "created_by", value: user.id },
      ...fields,
    ]);
    try {
      const created = await pool.query<{ id: string }>(
        `INSERT INTO salary_entries (${insert.names})
         VALUES (${insert.placeholders}) RETURNING id`,
        insert.values,
      );
      return loadSalary(pool, corpId, created.rows[0]?.id);
    } catch (error) {
      if (isUniqueViolation(error)) throw conflict(CONFLICT_MESSAGE);
      throw error;
    }
  });

  app.patch<{ Params: { id: string }; Body: unknown }>(
    "/api/v1/admin/finance/salaries/:id",
    async (request) => {
      const user = requireFinance(request);
      const id = parseUuid(request.params.id, "id");
      const columns = parseSalaryFields(readBody(request.body));
      const corpId = await ensureCorporation(pool);
      const current = await pool.query<{ brand_id: string | null }>(
        `SELECT brand_id FROM salary_entries WHERE id = $1 AND corporation_id = $2`,
        [id, corpId],
      );
      const existing = current.rows[0];
      if (!existing) throw notFound("Salary entry not found");
      assertWritableBrand(user, request, existing.brand_id);
      const nextBrand = columnValue(columns, "brand_id");
      if (nextBrand !== undefined) {
        const brandId = typeof nextBrand === "string" ? nextBrand : null;
        assertWritableBrand(user, request, brandId);
        await assertBrandInCorporation(pool, corpId, brandId);
      }
      const update = buildUpdate(columns, true);
      try {
        await pool.query(
          `UPDATE salary_entries SET ${update.assignments}
           WHERE id = $1 AND corporation_id = $2`,
          [id, corpId, ...update.values],
        );
      } catch (error) {
        if (isUniqueViolation(error)) throw conflict(CONFLICT_MESSAGE);
        throw error;
      }
      return loadSalary(pool, corpId, id);
    },
  );
}
