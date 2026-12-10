import type { FastifyInstance } from "fastify";
import type { BackendEnv } from "../../shared/config/env.js";
import {
  badRequest,
  notFound,
  unauthorized,
} from "../../shared/server/errors.js";
import type { DbPool } from "../../shared/server/pool.js";
import { verifyPassword, hashPassword } from "./password.js";
import { requireAuth } from "./requireAuth.js";
import {
  clearSessionCookie,
  readOrigin,
  sessionTtlMs,
} from "./sessionPlugin.js";
import {
  createSessionToken,
  hashSessionToken,
} from "./sessionToken.js";
import { loadAuthUser } from "./loadAuthUser.js";

type LoginBody = {
  email?: unknown;
  password?: unknown;
};

export async function registerAuthRoutes(
  app: FastifyInstance,
  pool: DbPool,
  env: BackendEnv,
): Promise<void> {
  app.post<{ Body: LoginBody }>("/api/v1/auth/login", async (request, reply) => {
    const originHeader = request.headers.origin;
    assertOriginAllowed(
      {
        method: request.method,
        headers:
          typeof originHeader === "string" ? { origin: originHeader } : {},
      },
      env,
    );
    const email =
      typeof request.body?.email === "string"
        ? request.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof request.body?.password === "string" ? request.body.password : "";
    if (!email || !password) {
      throw badRequest("Email and password required", {
        email: "required",
        password: "required",
      });
    }

    const userResult = await pool.query<{
      id: string;
      password_hash: string;
      is_active: boolean;
      must_change_password: boolean;
    }>(
      `SELECT id, password_hash, is_active, must_change_password
       FROM users WHERE email = $1`,
      [email],
    );
    const row = userResult.rows[0];
    const ok =
      row &&
      row.is_active &&
      (await verifyPassword(row.password_hash, password));
    if (!ok || !row) {
      throw unauthorized("Invalid email or password");
    }

    const token = createSessionToken();
    const tokenHash = hashSessionToken(token);
    const expiresAt = new Date(Date.now() + sessionTtlMs());
    const sessionResult = await pool.query<{ id: string }>(
      `INSERT INTO sessions (user_id, token_hash, expires_at, ip, user_agent)
       VALUES ($1, $2, $3, $4::inet, $5)
       RETURNING id`,
      [
        row.id,
        tokenHash,
        expiresAt.toISOString(),
        request.ip,
        request.headers["user-agent"] ?? null,
      ],
    );

    reply.setCookie(env.sessionCookieName, token, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: env.cookieSecure,
      expires: expiresAt,
    });

    const user = await loadAuthUser(pool, row.id);
    if (!user) {
      throw unauthorized("Invalid email or password");
    }
    return {
      user: serializeUser(user),
      sessionId: sessionResult.rows[0]?.id,
      mustChangePassword: row.must_change_password,
    };
  });

  app.post("/api/v1/auth/logout", async (request, reply) => {
    if (request.auth) {
      await pool.query(
        `UPDATE sessions SET revoked_at = now() WHERE id = $1`,
        [request.auth.sessionId],
      );
    }
    clearSessionCookie(reply, env);
    return { ok: true };
  });

  app.get("/api/v1/auth/me", async (request) => {
    requireAuth(request);
    return { user: serializeUser(request.auth.user) };
  });

  app.post<{ Body: { currentPassword?: unknown; newPassword?: unknown } }>(
    "/api/v1/auth/password-change",
    async (request) => {
      requireAuth(request);
      const current =
        typeof request.body?.currentPassword === "string"
          ? request.body.currentPassword
          : "";
      const next =
        typeof request.body?.newPassword === "string"
          ? request.body.newPassword
          : "";
      if (next.length < 12) {
        throw badRequest("New password must be at least 12 characters");
      }
      const row = await pool.query<{ password_hash: string }>(
        `SELECT password_hash FROM users WHERE id = $1`,
        [request.auth.user.id],
      );
      const hash = row.rows[0]?.password_hash;
      if (!hash || !(await verifyPassword(hash, current))) {
        throw unauthorized("Current password incorrect");
      }
      const passwordHash = await hashPassword(next);
      await pool.query(
        `UPDATE users
         SET password_hash = $2, must_change_password = false, updated_at = now()
         WHERE id = $1`,
        [request.auth.user.id, passwordHash],
      );
      return { ok: true };
    },
  );

  app.get("/api/v1/auth/sessions", async (request) => {
    requireAuth(request);
    const result = await pool.query<{
      id: string;
      created_at: Date;
      expires_at: Date;
      ip: string | null;
      user_agent: string | null;
    }>(
      `SELECT id, created_at, expires_at, host(ip) AS ip, user_agent
       FROM sessions
       WHERE user_id = $1 AND revoked_at IS NULL AND expires_at > now()
       ORDER BY created_at DESC`,
      [request.auth.user.id],
    );
    return {
      items: result.rows.map((row) => ({
        id: row.id,
        created_at: row.created_at,
        expires_at: row.expires_at,
        ip: row.ip,
        user_agent: row.user_agent,
        isCurrent: row.id === request.auth.sessionId,
      })),
    };
  });

  app.post("/api/v1/auth/sessions/revoke-others", async (request) => {
    requireAuth(request);
    await pool.query(
      `UPDATE sessions SET revoked_at = now()
       WHERE user_id = $1 AND id <> $2 AND revoked_at IS NULL`,
      [request.auth.user.id, request.auth.sessionId],
    );
    return { ok: true };
  });

  app.delete<{ Params: { id: string } }>(
    "/api/v1/auth/sessions/:id",
    async (request) => {
      requireAuth(request);
      if (!UUID_PATTERN.test(request.params.id)) {
        throw notFound("Session not found");
      }
      const result = await pool.query(
        `UPDATE sessions SET revoked_at = now()
         WHERE id = $1 AND user_id = $2 AND revoked_at IS NULL`,
        [request.params.id, request.auth.user.id],
      );
      if (result.rowCount === 0) {
        throw notFound("Session not found");
      }
      return { ok: true };
    },
  );
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function serializeUser(user: {
  id: string;
  email: string;
  displayName: string;
  permissions: ReadonlySet<string>;
  brandIds: readonly string[];
  isOwner: boolean;
}) {
  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    permissions: [...user.permissions],
    brandIds: user.brandIds,
    isOwner: user.isOwner,
  };
}

function assertOriginAllowed(
  request: { headers: { origin?: string | string[] }; method: string },
  env: BackendEnv,
): void {
  const origin = readOrigin(request as never);
  if (!origin) {
    return;
  }
  if (env.corsOrigins.length === 0) {
    return;
  }
  if (!env.corsOrigins.includes(origin)) {
    throw unauthorized("Origin not allowed");
  }
}
