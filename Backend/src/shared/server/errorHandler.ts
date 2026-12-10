import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { AppError } from "./errors.js";

export function registerErrorHandler(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  app: { setErrorHandler: (fn: any) => void },
): void {
  app.setErrorHandler(
    (
      error: FastifyError | AppError | Error,
      request: FastifyRequest,
      reply: FastifyReply,
    ) => {
      const requestId = request.requestId || "unknown";
      if (error instanceof AppError) {
        reply.code(error.statusCode).send({
          error: {
            code: error.code,
            message: error.message,
            requestId,
            fields: error.fields,
          },
        });
        return;
      }

      const statusCode =
        "statusCode" in error && typeof error.statusCode === "number"
          ? error.statusCode
          : 500;

      if (statusCode >= 500) {
        request.log.error({ err: error, requestId }, "Unhandled error");
      }

      reply.code(statusCode).send({
        error: {
          code: statusCode >= 500 ? "internal_error" : "request_error",
          message:
            statusCode >= 500
              ? "Internal server error"
              : error.message || "Request error",
          requestId,
        },
      });
    },
  );
}
