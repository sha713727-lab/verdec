import type { DbPool } from "../../shared/server/pool.js";
import type { AuthUser } from "../../shared/server/requestContext.js";

type UserRow = {
  id: string;
  email: string;
  display_name: string;
  is_active: boolean;
};

export async function loadAuthUser(
  pool: DbPool,
  userId: string,
): Promise<AuthUser | null> {
  const userResult = await pool.query<UserRow>(
    `SELECT id, email, display_name, is_active
     FROM users WHERE id = $1`,
    [userId],
  );
  const user = userResult.rows[0];
  if (!user || !user.is_active) {
    return null;
  }

  const permResult = await pool.query<{ key: string }>(
    `SELECT DISTINCT p.key
     FROM user_roles ur
     JOIN role_permissions rp ON rp.role_id = ur.role_id
     JOIN permissions p ON p.id = rp.permission_id
     WHERE ur.user_id = $1`,
    [userId],
  );
  const permissions = new Set(permResult.rows.map((row) => row.key));

  const roleResult = await pool.query<{ key: string }>(
    `SELECT r.key FROM user_roles ur
     JOIN roles r ON r.id = ur.role_id
     WHERE ur.user_id = $1`,
    [userId],
  );
  const isOwner = roleResult.rows.some((row) => row.key === "owner");

  const brandResult = await pool.query<{ brand_id: string }>(
    `SELECT brand_id FROM brand_memberships WHERE user_id = $1`,
    [userId],
  );

  return {
    id: user.id,
    email: user.email,
    displayName: user.display_name,
    permissions,
    brandIds: brandResult.rows.map((row) => row.brand_id),
    isOwner,
  };
}
