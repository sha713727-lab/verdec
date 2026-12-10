import type { FastifyInstance } from "fastify";
import type { DbPool } from "../../shared/server/pool.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";

export async function registerPublicInquiryRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.post<{ Body: Record<string, unknown> }>(
    "/api/v1/public/inquiries",
    async (request) => {
      const corpId = await ensureCorporation(pool);
      const payload = request.body ?? {};
      const contactName =
        typeof payload.contactName === "string"
          ? payload.contactName
          : typeof payload.fullName === "string"
            ? payload.fullName
            : "";
      const contactEmail =
        typeof payload.contactEmail === "string"
          ? payload.contactEmail
          : typeof payload.email === "string"
            ? payload.email
            : null;
      const contactPhone =
        typeof payload.contactPhone === "string"
          ? payload.contactPhone
          : typeof payload.phone === "string"
            ? payload.phone
            : null;
      const source =
        typeof payload.source === "string" ? payload.source : "web-enquiry";
      const interestedService =
        typeof payload.interestedService === "string"
          ? payload.interestedService
          : typeof payload.service === "string"
            ? payload.service
            : "";
      const requirements =
        typeof payload.requirements === "string"
          ? payload.requirements
          : typeof payload.description === "string"
            ? payload.description
            : "";
      const title =
        typeof payload.title === "string"
          ? payload.title
          : interestedService
            ? `${interestedService} enquiry`
            : "Website enquiry";

      let brandId: string | null =
        typeof payload.brandId === "string" ? payload.brandId : null;
      if (!brandId && interestedService) {
        const mapped = await pool.query<{ brand_id: string | null }>(
          `SELECT l.brand_id
           FROM services s
           LEFT JOIN service_brand_links l ON l.service_id = s.id
           WHERE s.corporation_id = $1 AND s.slug = $2
           LIMIT 1`,
          [corpId, interestedService],
        );
        brandId = mapped.rows[0]?.brand_id ?? null;
      }

      const lead = await pool.query(
        `INSERT INTO leads (
           corporation_id, brand_id, title, contact_name, contact_email,
           contact_phone, source, payload, stage, interested_service, requirements
         ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,'new',$9,$10)
         RETURNING *`,
        [
          corpId,
          brandId,
          title,
          contactName,
          contactEmail,
          contactPhone,
          source,
          JSON.stringify(payload),
          interestedService,
          requirements,
        ],
      );
      await pool.query(
        `INSERT INTO inquiries (corporation_id, lead_id, channel, payload)
         VALUES ($1, $2, 'web', $3::jsonb)`,
        [corpId, lead.rows[0]?.id, JSON.stringify(payload)],
      );
      return { ok: true, leadId: lead.rows[0]?.id };
    },
  );
}
