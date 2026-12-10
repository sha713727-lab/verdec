import { config as loadDotenv } from "dotenv";
import { loadEnvOrReport } from "./shared/config/env.js";
import { createPool } from "./shared/server/pool.js";
import { bootstrapOwnerIfConfigured } from "./features/auth/bootstrapOwner.js";
import { buildApp } from "./app.js";

loadDotenv({ path: ".env" });
loadDotenv({ path: ".env.local" });

async function main(): Promise<void> {
  const loaded = loadEnvOrReport();
  if (!loaded.ok) {
    console.error(
      "Backend refused to start — missing required config:",
      loaded.missing.join(", "),
    );
    process.exit(1);
  }

  const { env } = loaded;
  const pool = createPool(env.databaseUrl);

  try {
    const bootstrap = await bootstrapOwnerIfConfigured(pool, env);
    if (bootstrap.reason) {
      console.warn(`[bootstrap] ${bootstrap.reason}`);
    } else if (bootstrap.bootstrapped) {
      console.info("[bootstrap] Owner account created");
    }

    const app = await buildApp(env, pool);
    await app.listen({ host: env.host, port: env.port });
  } catch (error) {
    console.error(error);
    await pool.end();
    process.exit(1);
  }
}

void main();
