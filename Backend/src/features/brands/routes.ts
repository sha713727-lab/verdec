import type { FastifyInstance } from "fastify";
import { badRequest, conflict, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import {
  requireAuth,
  requireBrandAccess,
  requirePermission,
} from "../auth/requireAuth.js";
import { ensureCorporation } from "../auth/bootstrapOwner.js";
import { readBrandInput } from "./brandModel.js";

const brandSelect = `id, slug, name, external_url, logo_path, hover_logo_path,
  shape, sort_order, logo_width, logo_height, is_wordmark, is_active,
  created_at, updated_at`;

export async function registerBrandRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/brands", async (request) => {
    // Assignment UIs (employees/finance) need the full brand catalog, not only
    // brands the user is a member of. Write routes still enforce brand access.
    requireAuth(request);
    const user = request.auth.user;
    const canList =
      user.isOwner ||
      user.permissions.has("admin.access") ||
      user.permissions.has("brands.manage") ||
      user.permissions.has("employees.manage") ||
      user.permissions.has("finance.manage");
    if (!canList) {
      requirePermission(request, "admin.access");
    }
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT ${brandSelect}
       FROM brands
       WHERE corporation_id = $1
       ORDER BY sort_order ASC, name ASC`,
      [corpId],
    );
    return { items: result.rows };
  });

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/brands/:id",
    async (request) => {
      requirePermission(request, "admin.access");
      requireBrandAccess(request, request.params.id);
      const result = await pool.query(
        `SELECT ${brandSelect} FROM brands WHERE id = $1`,
        [request.params.id],
      );
      const brand = result.rows[0];
      if (!brand) throw notFound("Brand not found");
      return { brand };
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    "/api/v1/admin/brands",
    async (request) => {
      requirePermission(request, "brands.manage");
      let parsed;
      try {
        parsed = readBrandInput(request.body ?? {});
      } catch (error) {
        throw badRequest(error instanceof Error ? error.message : "Invalid body");
      }
      if (!parsed.name) {
        throw badRequest("name required");
      }
      if (!parsed.slug) {
        throw badRequest("slug required (or provide a name to generate one)");
      }
      if (!parsed.logoPath) {
        throw badRequest("logo (color) required");
      }
      const corpId = await ensureCorporation(pool);
      try {
        const result = await pool.query(
          `INSERT INTO brands (
             corporation_id, slug, name, external_url, logo_path, hover_logo_path,
             shape, sort_order, logo_width, logo_height, is_wordmark, is_active
           ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
           RETURNING ${brandSelect}`,
          [
            corpId,
            parsed.slug,
            parsed.name,
            parsed.externalUrl || null,
            parsed.logoPath || null,
            parsed.hoverLogoPath || parsed.logoPath || null,
            parsed.shape,
            parsed.sortOrder,
            parsed.logoWidth,
            parsed.logoHeight,
            parsed.isWordmark,
            parsed.isActive,
          ],
        );
        return { brand: result.rows[0] };
      } catch (error) {
        if (
          error &&
          typeof error === "object" &&
          "code" in error &&
          error.code === "23505"
        ) {
          throw conflict(`Brand slug already exists: ${parsed.slug}`);
        }
        throw error;
      }
    },
  );

  app.patch<{ Params: { id: string }; Body: Record<string, unknown> }>(
    "/api/v1/admin/brands/:id",
    async (request) => {
      requirePermission(request, "brands.manage");
      requireBrandAccess(request, request.params.id);
      const body = request.body ?? {};
      let shape: string | null = null;
      if (typeof body.shape === "string") {
        try {
          shape = readBrandInput({ ...body, slug: "x", name: "x" }).shape;
        } catch (error) {
          throw badRequest(
            error instanceof Error ? error.message : "Invalid shape",
          );
        }
      }
      const result = await pool.query(
        `UPDATE brands SET
           name = COALESCE($2, name),
           external_url = COALESCE($3, external_url),
           logo_path = COALESCE($4, logo_path),
           hover_logo_path = COALESCE($5, hover_logo_path),
           shape = COALESCE($6, shape),
           sort_order = COALESCE($7, sort_order),
           logo_width = COALESCE($8, logo_width),
           logo_height = COALESCE($9, logo_height),
           is_wordmark = COALESCE($10, is_wordmark),
           is_active = COALESCE($11, is_active),
           updated_at = now()
         WHERE id = $1
         RETURNING ${brandSelect}`,
        [
          request.params.id,
          typeof body.name === "string" ? body.name : null,
          typeof body.externalUrl === "string" ? body.externalUrl : null,
          typeof body.logoPath === "string" ? body.logoPath : null,
          typeof body.hoverLogoPath === "string" ? body.hoverLogoPath : null,
          shape,
          typeof body.sortOrder === "number" ? body.sortOrder : null,
          typeof body.logoWidth === "number" ? body.logoWidth : null,
          typeof body.logoHeight === "number" ? body.logoHeight : null,
          typeof body.isWordmark === "boolean" ? body.isWordmark : null,
          typeof body.isActive === "boolean" ? body.isActive : null,
        ],
      );
      if (!result.rows[0]) throw notFound("Brand not found");
      return { brand: result.rows[0] };
    },
  );

  app.post<{ Params: { id: string } }>(
    "/api/v1/admin/brands/:id/archive",
    async (request) => {
      requirePermission(request, "brands.manage");
      requireBrandAccess(request, request.params.id);
      const result = await pool.query(
        `UPDATE brands SET is_active = false, updated_at = now()
         WHERE id = $1 RETURNING id`,
        [request.params.id],
      );
      if (!result.rows[0]) throw notFound("Brand not found");
      return { ok: true, id: result.rows[0].id };
    },
  );

  app.delete<{ Params: { id: string } }>(
    "/api/v1/admin/brands/:id",
    async (request) => {
      requirePermission(request, "brands.manage");
      requireBrandAccess(request, request.params.id);
      try {
        const result = await pool.query(
          `DELETE FROM brands WHERE id = $1 RETURNING id`,
          [request.params.id],
        );
        if (!result.rows[0]) throw notFound("Brand not found");
        return { ok: true, id: result.rows[0].id };
      } catch (error) {
        if (
          error &&
          typeof error === "object" &&
          "code" in error &&
          error.code === "23503"
        ) {
          throw badRequest(
            "Brand is linked to other records. Remove from site instead.",
          );
        }
        throw error;
      }
    },
  );

  app.get("/api/v1/public/brands", async () => {
    const corpId = await ensureCorporation(pool);
    const result = await pool.query(
      `SELECT id, slug, name, external_url, logo_path, hover_logo_path,
              shape, sort_order, logo_width, logo_height, is_wordmark
       FROM brands
       WHERE corporation_id = $1 AND is_active = true
       ORDER BY sort_order ASC, name ASC`,
      [corpId],
    );
    return {
      items: result.rows.map((row) => ({
        id: row.id,
        slug: row.slug,
        name: row.name,
        href: row.external_url ?? "#",
        logo: row.logo_path ?? "",
        hoverLogo: row.hover_logo_path ?? row.logo_path ?? "",
        shape: row.shape ?? "circle",
        sortOrder: row.sort_order,
        logoWidth: row.logo_width,
        logoHeight: row.logo_height,
        isWordmark: row.is_wordmark,
      })),
    };
  });
}
