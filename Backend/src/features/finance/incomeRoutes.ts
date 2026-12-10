import type { FastifyInstance } from "fastify";
import { notFound } from "../../shared/server/errors.js";
import {
  hasKey,
  parseCurrency,
  parseDateOnly,
  parseNullableUuid,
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

type IncomeRow = {
  id: string;
  brand_id: string | null;
  brand_name: string | null;
  amount_minor: string;
  currency: string;
  source_description: string;
  received_on: string;
  remarks: string;
  created_at: Date;
};

const incomeSelect = `i.id, i.brand_id, b.name AS brand_name,
  i.amount_minor::text AS amount_minor, i.currency::text AS currency,
  i.source_description, i.received_on::text AS received_on, i.remarks, i.created_at`;

function toIncome(row: IncomeRow) {
  return {
    id: row.id,
    brandId: row.brand_id,
    brandName: row.brand_name,
    ...moneyFields(row.amount_minor, row.currency),
    sourceDescription: row.source_description,
    receivedOn: row.received_on,
    remarks: row.remarks,
    createdAt: row.created_at,
  };
}

function parseIncome(input: unknown, mode: "create" | "patch"): ColumnValue[] {
  const body = readBody(input);
  const columns: ColumnValue[] = [];
  const isCreate = mode === "create";
  if (isCreate || hasKey(body, "amount")) {
    columns.push({ column: "amount_minor", value: parseAmountMinor(body.amount) });
  }
  if (isCreate || hasKey(body, "receivedOn")) {
    columns.push({ column: "received_on", value: parseDateOnly(body.receivedOn, "receivedOn") });
  }
  if (hasKey(body, "currency")) {
    columns.push({ column: "currency", value: parseCurrency(body.currency) });
  } else if (isCreate) {
    columns.push({ column: "currency", value: DEFAULT_CURRENCY });
  }
  if (hasKey(body, "brandId")) {
    columns.push({ column: "brand_id", value: parseNullableUuid(body.brandId, "brandId") });
  }
  if (hasKey(body, "sourceDescription")) {
    columns.push({
      column: "source_description",
      value: parseText(body.sourceDescription ?? "", "sourceDescription", 500),
    });
  }
  if (hasKey(body, "remarks")) {
    columns.push({ column: "remarks", value: parseText(body.remarks ?? "", "remarks", 2000) });
  }
  return columns;
}

function brandOf(columns: ColumnValue[]): string | null | undefined {
  const entry = columns.find((item) => item.column === "brand_id");
  if (!entry) return undefined;
  return typeof entry.value === "string" ? entry.value : null;
}

export async function registerIncomeRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get<{ Querystring: Record<string, unknown> }>(
    "/api/v1/admin/finance/income",
    async (request) => {
      const user = requireFinance(request);
      const period = parsePeriod(request.query);
      const scope = resolveBrandFilter(user, request, request.query);
      const corpId = await ensureCorporation(pool);
      const result = await pool.query<IncomeRow>(
        `SELECT ${incomeSelect}
         FROM income_entries i
         LEFT JOIN brands b ON b.id = i.brand_id
         WHERE i.corporation_id = $1
           AND ${datePredicate("i.received_on", "$2", "$3")}
           AND ${brandPredicate("i.brand_id", "$4", "$5")}
         ORDER BY i.received_on DESC, i.created_at DESC`,
        [corpId, period.start, period.end, scope.brandId, scope.allowedBrandIds],
      );
      return { items: result.rows.map(toIncome) };
    },
  );

  app.post<{ Body: unknown }>(
    "/api/v1/admin/finance/income",
    async (request) => {
      const user = requireFinance(request);
      const columns = parseIncome(request.body, "create");
      const brandId = brandOf(columns) ?? null;
      assertWritableBrand(user, request, brandId);
      const corpId = await ensureCorporation(pool);
      await assertBrandInCorporation(pool, corpId, brandId);
      const insert = buildInsert(corpId, [
        ...columns,
        { column: "created_by", value: user.id },
      ]);
      const created = await pool.query<{ id: string }>(
        `INSERT INTO income_entries (${insert.names})
         VALUES (${insert.placeholders}) RETURNING id`,
        insert.values,
      );
      return loadIncome(pool, corpId, created.rows[0]?.id);
    },
  );

  app.patch<{ Params: { id: string }; Body: unknown }>(
    "/api/v1/admin/finance/income/:id",
    async (request) => {
      const user = requireFinance(request);
      const id = parseUuid(request.params.id, "id");
      const columns = parseIncome(request.body, "patch");
      const corpId = await ensureCorporation(pool);
      const current = await pool.query<{ brand_id: string | null }>(
        `SELECT brand_id FROM income_entries WHERE id = $1 AND corporation_id = $2`,
        [id, corpId],
      );
      const existing = current.rows[0];
      if (!existing) throw notFound("Income entry not found");
      assertWritableBrand(user, request, existing.brand_id);
      const nextBrand = brandOf(columns);
      if (nextBrand !== undefined) {
        assertWritableBrand(user, request, nextBrand);
        await assertBrandInCorporation(pool, corpId, nextBrand);
      }
      const update = buildUpdate(columns, true);
      await pool.query(
        `UPDATE income_entries SET ${update.assignments}
         WHERE id = $1 AND corporation_id = $2`,
        [id, corpId, ...update.values],
      );
      return loadIncome(pool, corpId, id);
    },
  );
}

async function loadIncome(
  pool: DbPool,
  corpId: string,
  id: string | undefined,
) {
  const result = await pool.query<IncomeRow>(
    `SELECT ${incomeSelect}
     FROM income_entries i
     LEFT JOIN brands b ON b.id = i.brand_id
     WHERE i.id = $1 AND i.corporation_id = $2`,
    [id ?? null, corpId],
  );
  const row = result.rows[0];
  if (!row) throw notFound("Income entry not found");
  return { income: toIncome(row) };
}
