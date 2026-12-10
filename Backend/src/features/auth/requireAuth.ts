import type { FastifyReply, FastifyRequest } from "fastify";
import { forbidden, unauthorized } from "../../shared/server/errors.js";

export function requireAuth(request: FastifyRequest): asserts request is FastifyRequest & {
  auth: NonNullable<FastifyRequest["auth"]>;
} {
  if (!request.auth) {
    throw unauthorized();
  }
}

export function requirePermission(
  request: FastifyRequest,
  permission: string,
): void {
  requireAuth(request);
  if (request.auth.user.isOwner) {
    return;
  }
  if (!request.auth.user.permissions.has(permission)) {
    throw forbidden(`Missing permission: ${permission}`);
  }
}

export function requireBrandAccess(
  request: FastifyRequest,
  brandId: string | null | undefined,
): void {
  requireAuth(request);
  if (!brandId) {
    return;
  }
  if (request.auth.user.isOwner) {
    return;
  }
  if (!request.auth.user.brandIds.includes(brandId)) {
    throw forbidden("Brand access denied");
  }
}

export async function assertAuthenticated(
  request: FastifyRequest,
  _reply: FastifyReply,
): Promise<void> {
  requireAuth(request);
}
