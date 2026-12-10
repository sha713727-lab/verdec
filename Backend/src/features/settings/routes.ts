import type { FastifyInstance } from "fastify";
import { badRequest, notFound } from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { requireAuth, requirePermission } from "../auth/requireAuth.js";
import { hashPassword } from "../auth/password.js";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function registerSettingsRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/api/v1/admin/settings/users", async (request) => {
    requirePermission(request, "settings.security");
    const result = await pool.query(
      `SELECT u.id, u.email, u.display_name, u.is_active, u.created_at,
              COALESCE(array_agg(r.key) FILTER (WHERE r.key IS NOT NULL), '{}') AS roles
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN roles r ON r.id = ur.role_id
       GROUP BY u.id
       ORDER BY u.email`,
    );
    return { items: result.rows };
  });

  app.post<{
    Body: {
      email?: unknown;
      displayName?: unknown;
      password?: unknown;
      roleKey?: unknown;
    };
  }>("/api/v1/admin/settings/users", async (request) => {
    requirePermission(request, "settings.security");
    const email =
      typeof request.body?.email === "string"
        ? request.body.email.trim().toLowerCase()
        : "";
    const displayName =
      typeof request.body?.displayName === "string"
        ? request.body.displayName.trim()
        : "";
    const password =
      typeof request.body?.password === "string" ? request.body.password : "";
    const roleKey =
      typeof request.body?.roleKey === "string" ? request.body.roleKey : "";
    if (!email || !displayName || password.length < 12 || !roleKey) {
      throw badRequest("email, displayName, password (12+), roleKey required");
    }
    if (roleKey === "owner" && !request.auth!.user.isOwner) {
      throw badRequest("Only owner can assign owner role");
    }
    const passwordHash = await hashPassword(password);
    const user = await pool.query(
      `INSERT INTO users (email, password_hash, display_name, must_change_password)
       VALUES ($1,$2,$3,true) RETURNING id, email, display_name, is_active`,
      [email, passwordHash, displayName],
    );
    await pool.query(
      `INSERT INTO user_roles (user_id, role_id)
       SELECT $1, id FROM roles WHERE key = $2`,
      [user.rows[0].id, roleKey],
    );
    return { user: user.rows[0] };
  });

  app.post<{ Params: { id: string }; Body: { newPassword?: unknown } }>(
    "/api/v1/admin/settings/users/:id/reset-password",
    async (request) => {
      requirePermission(request, "settings.security");
      const newPassword =
        typeof request.body?.newPassword === "string"
          ? request.body.newPassword
          : "";
      if (newPassword.length < 12) {
        throw badRequest("New password must be at least 12 characters");
      }
      if (!UUID_PATTERN.test(request.params.id)) {
        throw notFound("User not found");
      }
      const passwordHash = await hashPassword(newPassword);
      const updated = await pool.query(
        `UPDATE users
         SET password_hash = $2, must_change_password = true, updated_at = now()
         WHERE id = $1`,
        [request.params.id, passwordHash],
      );
      if (updated.rowCount === 0) {
        throw notFound("User not found");
      }
      await pool.query(
        `INSERT INTO audit_events (actor_user_id, action, resource_type, resource_id)
         VALUES ($1, 'password_reset', 'users', $2)`,
        [request.auth!.user.id, request.params.id],
      );
      return { ok: true };
    },
  );

  app.get("/api/v1/admin/settings/roles", async (request) => {
    requirePermission(request, "settings.security");
    const roles = await pool.query(`SELECT id, key, name, description FROM roles ORDER BY key`);
    const perms = await pool.query(
      `SELECT r.key AS role_key, p.key AS permission_key
       FROM role_permissions rp
       JOIN roles r ON r.id = rp.role_id
       JOIN permissions p ON p.id = rp.permission_id
       ORDER BY r.key, p.key`,
    );
    return { roles: roles.rows, permissions: perms.rows };
  });

  app.get("/api/v1/admin/settings/audit", async (request) => {
    requirePermission(request, "settings.security");
    const result = await pool.query(
      `SELECT id, actor_user_id, action, resource_type, resource_id, brand_id, created_at
       FROM audit_events ORDER BY created_at DESC LIMIT 100`,
    );
    return { items: result.rows };
  });

  app.get("/api/v1/admin/settings/login-history", async (request) => {
    requirePermission(request, "settings.security");
    const result = await pool.query(
      `SELECT id, user_id, created_at, expires_at, revoked_at, ip, user_agent
       FROM sessions ORDER BY created_at DESC LIMIT 100`,
    );
    return { items: result.rows };
  });

  app.get("/api/v1/admin/settings/profile", async (request) => {
    requireAuth(request);
    const result = await pool.query(
      `SELECT id, email, display_name, must_change_password, created_at
       FROM users WHERE id = $1`,
      [request.auth!.user.id],
    );
    if (!result.rows[0]) throw notFound("User not found");
    return { profile: result.rows[0] };
  });
}
