export type BackendEnv = {
  databaseUrl: string;
  migrateUrl: string;
  host: string;
  port: number;
  sessionCookieName: string;
  sessionSecret: string;
  cookieSecure: boolean;
  ownerBootstrapEmail: string | undefined;
  ownerBootstrapPassword: string | undefined;
  mediaRoot: string | undefined;
  corsOrigins: string[];
};

function requireString(name: string, value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) {
    throw new Error(`Missing required config: ${name}`);
  }
  return trimmed;
}

function parsePort(value: string | undefined): number {
  const raw = value?.trim() || "4000";
  const port = Number.parseInt(raw, 10);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT: ${raw}`);
  }
  return port;
}

export function loadEnv(
  source: NodeJS.ProcessEnv = process.env,
): BackendEnv {
  const databaseUrl = requireString("DATABASE_URL", source.DATABASE_URL);
  const migrateUrl =
    source.DATABASE_MIGRATE_URL?.trim() || databaseUrl;
  const sessionSecret = requireString("SESSION_SECRET", source.SESSION_SECRET);
  if (sessionSecret.length < 32) {
    throw new Error("SESSION_SECRET must be at least 32 characters");
  }

  const corsOrigins = (source.CORS_ORIGINS ?? "")
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  return {
    databaseUrl,
    migrateUrl,
    host: source.HOST?.trim() || "127.0.0.1",
    port: parsePort(source.PORT),
    sessionCookieName:
      source.SESSION_COOKIE_NAME?.trim() || "vordech_admin_session",
    sessionSecret,
    cookieSecure: source.COOKIE_SECURE !== "false",
    ownerBootstrapEmail: source.OWNER_BOOTSTRAP_EMAIL?.trim() || undefined,
    ownerBootstrapPassword:
      source.OWNER_BOOTSTRAP_PASSWORD?.trim() || undefined,
    mediaRoot: source.MEDIA_ROOT?.trim() || undefined,
    corsOrigins,
  };
}

export function loadEnvOrReport():
  | { ok: true; env: BackendEnv }
  | { ok: false; missing: string[] } {
  const missing: string[] = [];
  if (!process.env.DATABASE_URL?.trim()) missing.push("DATABASE_URL");
  if (!process.env.SESSION_SECRET?.trim()) missing.push("SESSION_SECRET");
  if (missing.length > 0) {
    return { ok: false, missing };
  }
  try {
    return { ok: true, env: loadEnv() };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, missing: [message] };
  }
}
