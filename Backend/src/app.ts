import cookie from "@fastify/cookie";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import sensible from "@fastify/sensible";
import Fastify from "fastify";
import type { BackendEnv } from "./shared/config/env.js";
import { registerErrorHandler } from "./shared/server/errorHandler.js";
import type { DbPool } from "./shared/server/pool.js";
import { registerAuthRoutes } from "./features/auth/routes.js";
import { registerSessionPlugin } from "./features/auth/sessionPlugin.js";
import { registerHealthRoutes } from "./features/health/routes.js";
import { registerBrandRoutes } from "./features/brands/routes.js";
import { registerCmsAdminRoutes } from "./features/cms/adminRoutes.js";
import { registerCmsPublicRoutes } from "./features/cms/publicRoutes.js";
import { registerClientRoutes } from "./features/clients/routes.js";
import { registerProjectRoutes } from "./features/projects/routes.js";
import { registerCrmRoutes } from "./features/crm/routes.js";
import { registerFinanceRoutes } from "./features/finance/routes.js";
import { registerFinanceTrackerRoutes } from "./features/finance/trackerRoutes.js";
import { registerEmployeeRoutes } from "./features/employees/routes.js";
import { registerReportRoutes } from "./features/reports/routes.js";
import { registerSettingsRoutes } from "./features/settings/routes.js";
import { registerDashboardRoutes } from "./features/dashboard/routes.js";
import { registerSearchRoutes } from "./features/search/routes.js";

export async function buildApp(env: BackendEnv, pool: DbPool) {
  const app = Fastify({
    logger: true,
    trustProxy: true,
    bodyLimit: 1_048_576,
  });

  await app.register(sensible);
  await app.register(helmet, {
    contentSecurityPolicy: false,
  });
  await app.register(cookie);
  await app.register(cors, {
    origin: env.corsOrigins.length > 0 ? env.corsOrigins : false,
    credentials: true,
  });

  registerErrorHandler(app);
  await registerSessionPlugin(app, pool, env);

  await registerHealthRoutes(app, pool);
  await registerAuthRoutes(app, pool, env);
  await registerDashboardRoutes(app, pool);
  await registerBrandRoutes(app, pool);
  await registerCmsAdminRoutes(app, pool);
  await registerCmsPublicRoutes(app, pool);
  await registerClientRoutes(app, pool);
  await registerProjectRoutes(app, pool);
  await registerCrmRoutes(app, pool);
  await registerFinanceRoutes(app, pool);
  await registerFinanceTrackerRoutes(app, pool);
  await registerEmployeeRoutes(app, pool);
  await registerReportRoutes(app, pool);
  await registerSettingsRoutes(app, pool);
  await registerSearchRoutes(app, pool);

  return app;
}
