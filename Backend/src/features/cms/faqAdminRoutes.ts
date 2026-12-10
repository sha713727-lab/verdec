import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { requirePermission } from "../auth/requireAuth.js";

const faqSelect =
  "id, question, answer, sort_order, status, created_at, updated_at";

function readFaqBody(body: Record<string, unknown>) {
  const question =
    typeof body.question === "string" ? body.question.trim() : "";
  const answer = typeof body.answer === "string" ? body.answer.trim() : "";
  const sortOrder =
    typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
      ? body.sortOrder
      : 0;
  const statusRaw = typeof body.status === "string" ? body.status : "published";
  const status = ["draft", "published", "archived"].includes(statusRaw)
    ? statusRaw
    : "published";
  return { question, answer, sortOrder, status };
}

export async function registerFaqAdminRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/cms/faqs", async (request) => {
    requirePermission(request, "cms.read");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT ${faqSelect}
       FROM cms_faqs WHERE corporation_id = $1
       ORDER BY sort_order ASC, created_at ASC`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/cms/faqs/:id",
    async (request) => {
      requirePermission(request, "cms.read");
      const result = await pool.query(
        `SELECT ${faqSelect} FROM cms_faqs WHERE id = $1`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("FAQ not found");
      return { faq: result.rows[0] };
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    "/api/v1/admin/cms/faqs",
    async (request) => {
      requirePermission(request, "cms.write");
      const parsed = readFaqBody(request.body ?? {});
      if (!parsed.question || !parsed.answer) {
        throw badRequest("question and answer required");
      }
      const corpId = await ensureCorporation(pool);
      const result = await pool.query(
        `INSERT INTO cms_faqs (
           corporation_id, question, answer, sort_order, status
         ) VALUES ($1,$2,$3,$4,$5)
         RETURNING ${faqSelect}`,
        [
          corpId,
          parsed.question,
          parsed.answer,
          parsed.sortOrder,
          parsed.status,
        ],
      );
      return { faq: result.rows[0] };
    },
  );

  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>(
    "/api/v1/admin/cms/faqs/:id",
    async (request) => {
      requirePermission(request, "cms.write");
      const body = request.body ?? {};
      const status =
        typeof body.status === "string" &&
        ["draft", "published", "archived"].includes(body.status)
          ? body.status
          : null;
      const result = await pool.query(
        `UPDATE cms_faqs SET
           question = COALESCE($2, question),
           answer = COALESCE($3, answer),
           sort_order = COALESCE($4, sort_order),
           status = COALESCE($5, status),
           updated_at = now()
         WHERE id = $1
         RETURNING ${faqSelect}`,
        [
          request.params.id,
          typeof body.question === "string" ? body.question.trim() : null,
          typeof body.answer === "string" ? body.answer.trim() : null,
          typeof body.sortOrder === "number" ? body.sortOrder : null,
          status,
        ],
      );
      if (!result.rows[0]) throw notFound("FAQ not found");
      return { faq: result.rows[0] };
    },
  );

  app.post<{ Params: { id: string } }>(
    "/api/v1/admin/cms/faqs/:id/archive",
    async (request) => {
      requirePermission(request, "cms.write");
      const result = await pool.query(
        `UPDATE cms_faqs SET status = 'archived', updated_at = now()
         WHERE id = $1 RETURNING id`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("FAQ not found");
      return { ok: true, id: result.rows[0].id };
    },
  );

  app.delete<{ Params: { id: string } }>(
    "/api/v1/admin/cms/faqs/:id",
    async (request) => {
      requirePermission(request, "cms.write");
      const result = await pool.query(
        `DELETE FROM cms_faqs WHERE id = $1 RETURNING id`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("FAQ not found");
      return { ok: true, id: result.rows[0].id };
    },
  );
}
