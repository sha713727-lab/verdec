import type { FastifyInstance, FastifyRequest } from "fastify";
import type { BackendEnv } from "../../shared/config/env.js";
import type { DbPool } from "../../shared/server/pool.js";
import { loadAuthUser } from "./loadAuthUser.js";
import { hashSessionToken } from "./sessionToken.js";

const SESSION_TTL_MS = 1000 * 60 * 60 * 12;

export function sessionTtlMs(): number {
  return SESSION_TTL_MS;
}

export async function registerSessionPlugin(
  app: FastifyInstance,
  pool: DbPool,
  env: BackendEnv,
): Promise<void> {
  app.decorateRequest("auth", null);
  app.decorateRequest("requestId", "");

  app.addHook("onRequest", async (request) => {
    request.requestId = crypto.randomUUID();
    request.auth = null;
    const raw = request.cookies[env.sessionCookieName];
    if (!raw) {
      return;
    }
    const tokenHash = hashSessionToken(raw);
    const result = await pool.query<{
      id: string;
      user_id: string;
      expires_at: Date;
      revoked_at: Date | null;
    }>(
      `SELECT id, user_id, expires_at, revoked_at
       FROM sessions WHERE token_hash = $1`,
      [tokenHash],
    );
    const session = result.rows[0];
    if (!session || session.revoked_at || session.expires_at <= new Date()) {
      return;
    }
    const user = await loadAuthUser(pool, session.user_id);
    if (!user) {
      return;
    }
    request.auth = { user, sessionId: session.id };
  });
}

export function clearSessionCookie(
  reply: { clearCookie: (name: string, opts: object) => unknown },
  env: BackendEnv,
): void {
  reply.clearCookie(env.sessionCookieName, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: env.cookieSecure,
  });
}

export function readOrigin(request: FastifyRequest): string | undefined {
  const origin = request.headers.origin;
  return typeof origin === "string" ? origin : undefined;
}
