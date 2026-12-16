import type { BackendEnv } from "../../shared/config/env.js";
import type { DbPool } from "../../shared/server/pool.js";
import { hashPassword } from "./password.js";

const CORP_SLUG = "verdec";

export async function ensureCorporation(pool: DbPool): Promise<string> {
  const existing = await pool.query<{ id: string }>(
    `SELECT id FROM corporations WHERE slug = $1`,
    [CORP_SLUG],
  );
  const found = existing.rows[0];
  if (found) {
    return found.id;
  }
  const inserted = await pool.query<{ id: string }>(
    `INSERT INTO corporations (slug, name)
     VALUES ($1, $2)
     RETURNING id`,
    [CORP_SLUG, "Verdechgroup"],
  );
  const corp = inserted.rows[0];
  if (!corp) {
    throw new Error("Failed to create corporation");
  }
  await pool.query(
    `INSERT INTO corporation_settings (corporation_id) VALUES ($1)
     ON CONFLICT DO NOTHING`,
    [corp.id],
  );
  return corp.id;
}

export async function bootstrapOwnerIfConfigured(
  pool: DbPool,
  env: BackendEnv,
): Promise<{ bootstrapped: boolean; reason?: string }> {
  const email = env.ownerBootstrapEmail;
  const password = env.ownerBootstrapPassword;
  if (!email || !password) {
    return {
      bootstrapped: false,
      reason:
        "OWNER_BOOTSTRAP_EMAIL / OWNER_BOOTSTRAP_PASSWORD unset — owner invite skipped (fails closed for first user creation)",
    };
  }
  if (password.length < 12) {
    throw new Error("OWNER_BOOTSTRAP_PASSWORD must be at least 12 characters");
  }

  await ensureCorporation(pool);

  const existing = await pool.query<{ id: string }>(
    `SELECT id FROM users WHERE email = $1`,
    [email.toLowerCase()],
  );
  if (existing.rows[0]) {
    return { bootstrapped: false, reason: "Owner email already exists" };
  }

  const userCount = await pool.query<{ count: string }>(
    `SELECT count(*)::text AS count FROM users`,
  );
  if (Number(userCount.rows[0]?.count ?? "0") > 0) {
    return {
      bootstrapped: false,
      reason: "Users already exist; refusing silent owner create",
    };
  }

  const passwordHash = await hashPassword(password);
  const userResult = await pool.query<{ id: string }>(
    `INSERT INTO users (email, password_hash, display_name, must_change_password)
     VALUES ($1, $2, $3, true)
     RETURNING id`,
    [email.toLowerCase(), passwordHash, "Owner"],
  );
  const user = userResult.rows[0];
  if (!user) {
    throw new Error("Owner bootstrap insert failed");
  }

  await pool.query(
    `INSERT INTO user_roles (user_id, role_id)
     SELECT $1, id FROM roles WHERE key = 'owner'`,
    [user.id],
  );

  return { bootstrapped: true };
}
