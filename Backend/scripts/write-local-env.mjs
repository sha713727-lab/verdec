/**
 * Writes Backend/.env + frontend/.env.local for embedded Postgres (port 5433).
 * No system postgres admin password required.
 */
import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(root, "..");
const port = Number(process.env.LOCAL_PG_PORT || 5433);
const password = process.env.LOCAL_PG_PASSWORD || "vordech_local";
const databaseUrl = `postgresql://postgres:${encodeURIComponent(password)}@127.0.0.1:${port}/vordech`;

function token(bytes) {
  return randomBytes(bytes)
    .toString("base64")
    .replace(/=+$/g, "")
    .replace(/\+/g, "x")
    .replace(/\//g, "y");
}

const sessionSecret = token(48);
const ownerEmail = "owner@vordech.local";
const ownerPassword = `Vd-${token(18)}`;

const backendEnv = `DATABASE_URL=${databaseUrl}
DATABASE_MIGRATE_URL=${databaseUrl}
HOST=127.0.0.1
PORT=4000
SESSION_COOKIE_NAME=vordech_admin_session
SESSION_SECRET=${sessionSecret}
COOKIE_SECURE=false
OWNER_BOOTSTRAP_EMAIL=${ownerEmail}
OWNER_BOOTSTRAP_PASSWORD=${ownerPassword}
MEDIA_ROOT=
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
`;

const frontendEnv = `BACKEND_URL=http://127.0.0.1:4000
PUBLIC_CMS_SOURCE=static
`;

const receipt = `VORDECH local admin credentials (machine-local only — do not commit)
Login URL: http://localhost:3000/admin/login
OWNER_BOOTSTRAP_EMAIL=${ownerEmail}
OWNER_BOOTSTRAP_PASSWORD=${ownerPassword}
DATABASE_URL=${databaseUrl}
Generated: ${new Date().toISOString()}
`;

writeFileSync(path.join(root, ".env"), backendEnv, "utf8");
writeFileSync(path.join(repoRoot, "frontend", ".env.local"), frontendEnv, "utf8");
writeFileSync(path.join(root, ".local-admin-credentials.txt"), receipt, "utf8");

console.log("Wrote Backend/.env");
console.log("Wrote frontend/.env.local");
console.log("Wrote Backend/.local-admin-credentials.txt");
console.log(`DATABASE_URL=${databaseUrl}`);
console.log(`Admin: ${ownerEmail}`);
