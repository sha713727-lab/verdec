import type { FastifyInstance } from "fastify";
import { badRequest, conflict, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { withTransaction } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import {
  requireBrandAccess,
  requirePermission,
} from "../auth/requireAuth.js";
import { registerPublicInquiryRoutes } from "./publicInquiryRoutes.js";

export async function registerCrmRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  await registerPublicInquiryRoutes(app, pool);
  app.get("/api/v1/admin/leads", async (request) => {
    requirePermission(request, "crm.manage");
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT * FROM leads WHERE corporation_id = $1 ORDER BY updated_at DESC`,
      [corpId],
    );
    const items = request.auth!.user.isOwner
      ? result.rows
      : result.rows.filter(
          (row: { brand_id: string | null }) =>
            !row.brand_id ||
            request.auth!.user.brandIds.includes(row.brand_id),
        );
    return { items };
  });

  app.post<{ Body: Record<string, unknown> }>("/api/v1/admin/leads", async (request) => {
    requirePermission(request, "crm.manage");
    const body = request.body ?? {};
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) throw badRequest("title required");
    const brandId = typeof body.brandId === "string" ? body.brandId : null;
    requireBrandAccess(request, brandId);
    const stage =
      typeof body.stage === "string" &&
      ["new", "contacted", "in_discussion", "won", "lost"].includes(body.stage)
        ? body.stage
        : "new";
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `INSERT INTO leads (
         corporation_id, brand_id, title, contact_name, contact_email,
         contact_phone, source, payload, stage, interested_service,
         assigned_employee_id, requirements, notes, follow_up_on
       ) VALUES (
         $1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11::uuid,$12,$13,$14::date
       ) RETURNING *`,
      [
        corpId,
        brandId,
        title,
        typeof body.contactName === "string" ? body.contactName : "",
        typeof body.contactEmail === "string" ? body.contactEmail : null,
        typeof body.contactPhone === "string" ? body.contactPhone : null,
        typeof body.source === "string" ? body.source : "",
        JSON.stringify(body.payload ?? {}),
        stage,
        typeof body.interestedService === "string"
          ? body.interestedService
          : "",
        typeof body.assignedEmployeeId === "string"
          ? body.assignedEmployeeId
          : null,
        typeof body.requirements === "string" ? body.requirements : "",
        typeof body.notes === "string" ? body.notes : "",
        typeof body.followUpOn === "string" ? body.followUpOn : null,
      ],
    );
    return { lead: result.rows[0] };
  });

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/leads/:id",
    async (request) => {
      requirePermission(request, "crm.manage");
      const result = await pool.query(`SELECT * FROM leads WHERE id = $1`, [
        request.params.id,
      ]);
      const lead = result.rows[0] as { brand_id: string | null } | undefined;
      if (!lead) throw notFound("Lead not found");
      requireBrandAccess(request, lead.brand_id);
      return { lead: result.rows[0] };
    },
  );

  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>(
    "/api/v1/admin/leads/:id",
    async (request) => {
      requirePermission(request, "crm.manage");
      const current = await pool.query(`SELECT * FROM leads WHERE id = $1`, [
        request.params.id,
      ]);
      const lead = current.rows[0] as { brand_id: string | null } | undefined;
      if (!lead) throw notFound("Lead not found");
      requireBrandAccess(request, lead.brand_id);
      const body = request.body ?? {};
      const stage =
        typeof body.stage === "string" &&
        ["new", "contacted", "in_discussion", "won", "lost"].includes(
          body.stage,
        )
          ? body.stage
          : null;
      const result = await pool.query(
        `UPDATE leads SET
           title = COALESCE($2, title),
           contact_name = COALESCE($3, contact_name),
           contact_email = COALESCE($4, contact_email),
           contact_phone = COALESCE($5, contact_phone),
           source = COALESCE($6, source),
           interested_service = COALESCE($7, interested_service),
           brand_id = COALESCE($8::uuid, brand_id),
           assigned_employee_id = COALESCE($9::uuid, assigned_employee_id),
           requirements = COALESCE($10, requirements),
           notes = COALESCE($11, notes),
           follow_up_on = COALESCE($12::date, follow_up_on),
           stage = COALESCE($13, stage),
           updated_at = now()
         WHERE id = $1 RETURNING *`,
        [
          request.params.id,
          typeof body.title === "string" ? body.title.trim() : null,
          typeof body.contactName === "string" ? body.contactName : null,
          typeof body.contactEmail === "string" ? body.contactEmail : null,
          typeof body.contactPhone === "string" ? body.contactPhone : null,
          typeof body.source === "string" ? body.source : null,
          typeof body.interestedService === "string"
            ? body.interestedService
            : null,
          typeof body.brandId === "string" ? body.brandId : null,
          typeof body.assignedEmployeeId === "string"
            ? body.assignedEmployeeId
            : null,
          typeof body.requirements === "string" ? body.requirements : null,
          typeof body.notes === "string" ? body.notes : null,
          typeof body.followUpOn === "string" ? body.followUpOn : null,
          stage,
        ],
      );
      return { lead: result.rows[0] };
    },
  );

  app.post<{
    Params: { id: string };
    Body: { stage?: unknown };
  }>("/api/v1/admin/leads/:id/stage", async (request) => {
    requirePermission(request, "crm.manage");
    const stage =
      typeof request.body?.stage === "string" ? request.body.stage : "";
    if (
      !["new", "contacted", "in_discussion", "won", "lost"].includes(stage)
    ) {
      throw badRequest("Invalid stage");
    }
    const current = await pool.query(`SELECT * FROM leads WHERE id = $1`, [
      request.params.id,
    ]);
    const lead = current.rows[0] as
      | { id: string; stage: string; brand_id: string | null }
      | undefined;
    if (!lead) throw notFound("Lead not found");
    requireBrandAccess(request, lead.brand_id);
    const result = await pool.query(
      `UPDATE leads SET stage = $2, updated_at = now() WHERE id = $1 RETURNING *`,
      [lead.id, stage],
    );
    await pool.query(
      `INSERT INTO lead_stage_history (lead_id, from_stage, to_stage, actor_user_id)
       VALUES ($1, $2, $3, $4)`,
      [lead.id, lead.stage, stage, request.auth!.user.id],
    );
    return { lead: result.rows[0] };
  });

  app.post<{
    Params: { id: string };
    Headers: { "idempotency-key"?: string };
  }>("/api/v1/admin/leads/:id/convert-won", async (request) => {
    requirePermission(request, "crm.manage");
    const idempotencyKey = request.headers["idempotency-key"];
    if (!idempotencyKey) {
      throw badRequest("Idempotency-Key header required");
    }

    return withTransaction(pool, async (client) => {
      const existing = await client.query(
        `SELECT response_body FROM idempotency_keys
         WHERE scope = 'lead-convert' AND key = $1`,
        [idempotencyKey],
      );
      if (existing.rows[0]?.response_body) {
        return existing.rows[0].response_body;
      }

      const leadResult = await client.query(`SELECT * FROM leads WHERE id = $1 FOR UPDATE`, [
        request.params.id,
      ]);
      const lead = leadResult.rows[0] as
        | {
            id: string;
            corporation_id: string;
            brand_id: string | null;
            title: string;
            contact_name: string;
            converted_client_id: string | null;
          }
        | undefined;
      if (!lead) throw notFound("Lead not found");
      if (lead.converted_client_id) {
        throw conflict("Lead already converted");
      }
      requireBrandAccess(request, lead.brand_id);

      const existingClient = await client.query(
        `SELECT id, name FROM clients
         WHERE corporation_id = $1 AND lower(name) = lower($2)
         LIMIT 1`,
        [lead.corporation_id, lead.contact_name || lead.title],
      );
      let createdClient = existingClient.rows[0];
      if (!createdClient) {
        const clientRow = await client.query(
          `INSERT INTO clients (corporation_id, name)
           VALUES ($1, $2) RETURNING *`,
          [lead.corporation_id, lead.contact_name || lead.title],
        );
        createdClient = clientRow.rows[0];
      }
      if (lead.brand_id && createdClient) {
        await client.query(
          `INSERT INTO client_brand_engagements (client_id, brand_id)
           VALUES ($1, $2) ON CONFLICT DO NOTHING`,
          [createdClient.id, lead.brand_id],
        );
      }
      const projectRow = await client.query(
        `INSERT INTO projects (corporation_id, client_id, brand_id, name)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [
          lead.corporation_id,
          createdClient.id,
          lead.brand_id,
          lead.title,
        ],
      );
      const updated = await client.query(
        `UPDATE leads SET
           stage = 'won',
           converted_client_id = $2,
           converted_project_id = $3,
           updated_at = now()
         WHERE id = $1 RETURNING *`,
        [lead.id, createdClient.id, projectRow.rows[0].id],
      );

      const responseBody = {
        lead: updated.rows[0],
        client: createdClient,
        project: projectRow.rows[0],
      };
      await client.query(
        `INSERT INTO idempotency_keys (scope, key, request_hash, response_status, response_body)
         VALUES ('lead-convert', $1, $1, 200, $2::jsonb)`,
        [idempotencyKey, JSON.stringify(responseBody)],
      );
      return responseBody;
    });
  });

}
