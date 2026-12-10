import type { FastifyInstance } from "fastify";
import { conflict, notFound } from "../../shared/server/errors.js";
import {
  isUniqueViolation,
  parseRequiredText,
  parseUuid,
  readBody,
} from "../../shared/server/inputParsing.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requireFinance } from "./trackerScope.js";

const DEFAULT_CATEGORIES = [
  "Office",
  "Software",
  "Travel",
  "Marketing",
  "Other",
] as const;

type CategoryRow = { id: string; name: string };

async function ensureDefaultCategories(
  pool: DbPool,
  corpId: string,
): Promise<void> {
  const existing = await pool.query<{ total: string }>(
    `SELECT count(*)::text AS total FROM expense_categories WHERE corporation_id = $1`,
    [corpId],
  );
  if (existing.rows[0]?.total !== "0") return;
  await pool.query(
    `INSERT INTO expense_categories (corporation_id, name)
     SELECT $1, name FROM unnest($2::text[]) AS name
     ON CONFLICT (corporation_id, name) DO NOTHING`,
    [corpId, [...DEFAULT_CATEGORIES]],
  );
}

export async function registerExpenseCategoryRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/finance/expense-categories", async (request) => {
    requireFinance(request);
    const corpId = await ensureCorporation(pool);
    await ensureDefaultCategories(pool, corpId);
    const result = await pool.query<CategoryRow>(
      `SELECT id, name FROM expense_categories
       WHERE corporation_id = $1 AND is_active = true
       ORDER BY name`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.post<{ Body: unknown }>(
    "/api/v1/admin/finance/expense-categories",
    async (request) => {
      requireFinance(request);
      const name = parseRequiredText(readBody(request.body).name, "name", 80);
      const corpId = await ensureCorporation(pool);
      try {
        const result = await pool.query<CategoryRow>(
          `INSERT INTO expense_categories (corporation_id, name)
           VALUES ($1, $2) RETURNING id, name`,
          [corpId, name],
        );
        return { category: result.rows[0] };
      } catch (error) {
        if (isUniqueViolation(error)) {
          throw conflict("An expense category with this name already exists");
        }
        throw error;
      }
    },
  );

  app.patch<{ Params: { id: string }; Body: unknown }>(
    "/api/v1/admin/finance/expense-categories/:id",
    async (request) => {
      requireFinance(request);
      const id = parseUuid(request.params.id, "id");
      const name = parseRequiredText(readBody(request.body).name, "name", 80);
      const corpId = await ensureCorporation(pool);
      try {
        const result = await pool.query<CategoryRow>(
          `UPDATE expense_categories SET name = $3
           WHERE id = $1 AND corporation_id = $2 AND is_active = true
           RETURNING id, name`,
          [id, corpId, name],
        );
        if (!result.rows[0]) throw notFound("Expense category not found");
        return { category: result.rows[0] };
      } catch (error) {
        if (isUniqueViolation(error)) {
          throw conflict("An expense category with this name already exists");
        }
        throw error;
      }
    },
  );
}
