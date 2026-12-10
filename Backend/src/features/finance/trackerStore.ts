import { badRequest } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { formatMinor } from "./moneyModel.js";

export type ColumnValue = { column: string; value: unknown };

export type MoneyFields = {
  amountMinor: number;
  amount: string;
  currency: string;
};

export function moneyFields(amountMinor: string, currency: string): MoneyFields {
  const minor = Number(amountMinor);
  return { amountMinor: minor, amount: formatMinor(minor), currency };
}

export async function assertBrandInCorporation(
  pool: DbPool,
  corpId: string,
  brandId: string | null,
): Promise<void> {
  if (!brandId) return;
  const found = await pool.query(
    `SELECT 1 FROM brands WHERE id = $1 AND corporation_id = $2`,
    [brandId, corpId],
  );
  if (!found.rows[0]) {
    throw badRequest("Brand not found", { brandId: "Unknown brand" });
  }
}

/** Builds `col = $n` assignments; the row id/corporation take $1 and $2. */
export function buildUpdate(
  columns: ColumnValue[],
  hasUpdatedAt: boolean,
): { assignments: string; values: unknown[] } {
  const assignments = columns.map(
    (entry, index) => `${entry.column} = $${index + 3}`,
  );
  if (hasUpdatedAt) assignments.push("updated_at = now()");
  if (assignments.length === 0) {
    throw badRequest("No fields to update");
  }
  return { assignments: assignments.join(", "), values: columns.map((entry) => entry.value) };
}

export function buildInsert(
  corpId: string,
  columns: ColumnValue[],
): { names: string; placeholders: string; values: unknown[] } {
  const values = [corpId, ...columns.map((entry) => entry.value)];
  return {
    names: ["corporation_id", ...columns.map((entry) => entry.column)].join(", "),
    placeholders: values.map((_, index) => `$${index + 1}`).join(", "),
    values,
  };
}
