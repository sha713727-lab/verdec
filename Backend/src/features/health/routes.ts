import type { FastifyInstance } from "fastify";
import type { DbPool } from "../../shared/server/pool.js";

export async function registerHealthRoutes(
  app: FastifyInstance,
  pool: DbPool,
): Promise<void> {
  app.get("/health", async (_request, reply) => {
    try {
      await pool.query("SELECT 1");
      return { status: "ok", database: "up" };
    } catch {
      reply.code(503);
      return { status: "degraded", database: "down" };
    }
  });
}
