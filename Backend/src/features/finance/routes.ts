import type { FastifyInstance } from "fastify";
import { badRequest, conflict, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { withTransaction } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import {
  requireBrandAccess,
  requirePermission,
} from "../auth/requireAuth.js";

type LineInput = {
  description: string;
  quantity: string;
  unitAmountMinor: number;
};

function lineTotal(quantity: string, unitAmountMinor: number): number {
  const q = Number(quantity);
  if (!Number.isFinite(q) || q < 0) {
    throw badRequest("Invalid quantity");
  }
  return Math.round(q * unitAmountMinor);
}

export async function registerFinanceRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/invoices", async (request) => {
    requirePermission(request, "finance.manage");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT i.*, c.name AS client_name, b.name AS brand_name
       FROM invoices i
       JOIN clients c ON c.id = i.client_id
       JOIN brands b ON b.id = i.brand_id
       WHERE i.corporation_id = $1
       ORDER BY i.created_at DESC`,
      [corpId],
    );
    const items = request.auth!.user.isOwner
      ? result.rows
      : result.rows.filter((row: { brand_id: string }) =>
          request.auth!.user.brandIds.includes(row.brand_id),
        );
    return { items };
  });

  app.post<{
    Body: {
      brandId?: unknown;
      clientId?: unknown;
      currency?: unknown;
      lines?: unknown;
    };
  }>("/api/v1/admin/invoices", async (request) => {
    requirePermission(request, "finance.manage");
    const brandId =
      typeof request.body?.brandId === "string" ? request.body.brandId : "";
    const clientId =
      typeof request.body?.clientId === "string" ? request.body.clientId : "";
    const currency =
      typeof request.body?.currency === "string"
        ? request.body.currency.toUpperCase()
        : "";
    if (!brandId || !clientId || currency.length !== 3) {
      throw badRequest("brandId, clientId, currency required");
    }
    requireBrandAccess(request, brandId);
    const linesRaw = Array.isArray(request.body?.lines)
      ? (request.body.lines as unknown[])
      : [];
    if (linesRaw.length === 0) throw badRequest("lines required");

    const lines: LineInput[] = linesRaw.map((line) => {
      if (!line || typeof line !== "object") throw badRequest("Invalid line");
      const row = line as Record<string, unknown>;
      const description =
        typeof row.description === "string" ? row.description : "";
      const quantity =
        typeof row.quantity === "number" || typeof row.quantity === "string"
          ? String(row.quantity)
          : "";
      const unitAmountMinor =
        typeof row.unitAmountMinor === "number" ? row.unitAmountMinor : NaN;
      if (!description || !Number.isInteger(unitAmountMinor)) {
        throw badRequest("Invalid line fields");
      }
      return { description, quantity, unitAmountMinor };
    });

    const corpId = await ensureCorporation(pool);
    return withTransaction(pool, async (client) => {
      let subtotal = 0;
      const computed = lines.map((line, index) => {
        const total = lineTotal(line.quantity, line.unitAmountMinor);
        subtotal += total;
        return { ...line, lineTotalMinor: total, sortOrder: index };
      });

      const result = await client.query(
        `INSERT INTO invoices (
           corporation_id, brand_id, client_id, number, currency,
           subtotal_minor, tax_minor, total_minor, status
         ) VALUES ($1,$2,$3,$4,$5,$6,0,$6,'draft')
         RETURNING *`,
        [
          corpId,
          brandId,
          clientId,
          `DRAFT-${crypto.randomUUID().slice(0, 8)}`,
          currency,
          subtotal,
        ],
      );
      const invoice = result.rows[0];
      for (const line of computed) {
        await client.query(
          `INSERT INTO invoice_lines (
             invoice_id, description, quantity, unit_amount_minor, line_total_minor, sort_order
           ) VALUES ($1,$2,$3,$4,$5,$6)`,
          [
            invoice.id,
            line.description,
            line.quantity,
            line.unitAmountMinor,
            line.lineTotalMinor,
            line.sortOrder,
          ],
        );
      }
      return { invoice, lines: computed };
    });
  });

  app.post<{
    Params: { id: string };
    Headers: { "idempotency-key"?: string };
  }>("/api/v1/admin/invoices/:id/issue", async (request) => {
    requirePermission(request, "finance.manage");
    const key = request.headers["idempotency-key"];
    if (!key) throw badRequest("Idempotency-Key required");

    return withTransaction(pool, async (client) => {
      const prior = await client.query(
        `SELECT response_body FROM idempotency_keys
         WHERE scope = 'invoice-issue' AND key = $1`,
        [key],
      );
      if (prior.rows[0]?.response_body) return prior.rows[0].response_body;

      const inv = await client.query(
        `SELECT * FROM invoices WHERE id = $1 FOR UPDATE`,
        [request.params.id],
      );
      const invoice = inv.rows[0] as
        | { id: string; status: string; brand_id: string; corporation_id: string }
        | undefined;
      if (!invoice) throw notFound("Invoice not found");
      requireBrandAccess(request, invoice.brand_id);
      if (invoice.status !== "draft") throw conflict("Invoice not draft");

      const series = await client.query(
        `INSERT INTO numbering_series (corporation_id, brand_id, series_key, prefix, next_number)
         VALUES ($1, $2, 'invoice', 'INV-', 1)
         ON CONFLICT (corporation_id, brand_id, series_key)
         DO UPDATE SET next_number = numbering_series.next_number
         RETURNING prefix, next_number`,
        [invoice.corporation_id, invoice.brand_id],
      );
      const num = series.rows[0];
      const number = `${num.prefix}${String(num.next_number).padStart(5, "0")}`;
      await client.query(
        `UPDATE numbering_series SET next_number = next_number + 1
         WHERE corporation_id = $1 AND brand_id = $2 AND series_key = 'invoice'`,
        [invoice.corporation_id, invoice.brand_id],
      );
      const updated = await client.query(
        `UPDATE invoices SET status = 'issued', number = $2, issued_at = now(), updated_at = now()
         WHERE id = $1 RETURNING *`,
        [invoice.id, number],
      );
      const responseBody = { invoice: updated.rows[0] };
      await client.query(
        `INSERT INTO idempotency_keys (scope, key, request_hash, response_status, response_body)
         VALUES ('invoice-issue', $1, $1, 200, $2::jsonb)`,
        [key, JSON.stringify(responseBody)],
      );
      return responseBody;
    });
  });

  app.post<{
    Params: { id: string };
    Body: { amountMinor?: unknown; method?: unknown; reference?: unknown };
  }>("/api/v1/admin/invoices/:id/pay", async (request) => {
    requirePermission(request, "finance.manage");
    const amountMinor =
      typeof request.body?.amountMinor === "number"
        ? request.body.amountMinor
        : NaN;
    if (!Number.isInteger(amountMinor) || amountMinor <= 0) {
      throw badRequest("amountMinor required");
    }
    const inv = await pool.query(`SELECT * FROM invoices WHERE id = $1`, [
      request.params.id,
    ]);
    const invoice = inv.rows[0] as
      | { id: string; brand_id: string; currency: string; total_minor: string }
      | undefined;
    if (!invoice) throw notFound("Invoice not found");
    requireBrandAccess(request, invoice.brand_id);
    await pool.query(
      `INSERT INTO payments (invoice_id, amount_minor, currency, method, reference)
       VALUES ($1,$2,$3,$4,$5)`,
      [
        invoice.id,
        amountMinor,
        invoice.currency,
        typeof request.body?.method === "string" ? request.body.method : "",
        typeof request.body?.reference === "string"
          ? request.body.reference
          : "",
      ],
    );
    const paid = await pool.query<{ total: string }>(
      `SELECT COALESCE(SUM(amount_minor),0)::text AS total FROM payments WHERE invoice_id = $1`,
      [invoice.id],
    );
    if (BigInt(paid.rows[0]?.total ?? "0") >= BigInt(invoice.total_minor)) {
      await pool.query(
        `UPDATE invoices SET status = 'paid', updated_at = now() WHERE id = $1`,
        [invoice.id],
      );
    }
    const fresh = await pool.query(`SELECT * FROM invoices WHERE id = $1`, [
      invoice.id,
    ]);
    return { invoice: fresh.rows[0] };
  });

  app.post<{ Params: { id: string } }>(
    "/api/v1/admin/invoices/:id/void",
    async (request) => {
      requirePermission(request, "finance.manage");
      const result = await pool.query(
        `UPDATE invoices SET status = 'void', voided_at = now(), updated_at = now()
         WHERE id = $1 AND status IN ('draft','issued','overdue')
         RETURNING *`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("Invoice not found or not voidable");
      requireBrandAccess(request, result.rows[0].brand_id as string);
      return { invoice: result.rows[0] };
    },
  );

  app.get("/api/v1/admin/expenses", async (request) => {
    requirePermission(request, "finance.manage");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT * FROM expenses WHERE corporation_id = $1 ORDER BY spent_at DESC`,
      [corpId],
    );
    return { items: result.rows };
  });
}
