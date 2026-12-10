import type { FastifyRequest } from "fastify";
import { badRequest } from "../../shared/server/errors.js";
import { parseOptionalQueryInt, parseOptionalQueryUuid } from "../../shared/server/inputParsing.js";
import type { AuthUser } from "../../shared/server/requestContext.js";
import {
  requireAuth,
  requireBrandAccess,
  requirePermission,
} from "../auth/requireAuth.js";

export const DEFAULT_CURRENCY = "USD";

export type Period = {
  year: number | null;
  month: number | null;
  start: string | null;
  end: string | null;
};

export type BrandFilter = {
  brandId: string | null;
  allowedBrandIds: string[] | null;
};

export function requireFinance(request: FastifyRequest): AuthUser {
  requirePermission(request, "finance.manage");
  requireAuth(request);
  return request.auth.user;
}

function isoDate(year: number, month: number): string {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-01`;
}

export function parsePeriod(query: Record<string, unknown>): Period {
  const year = parseOptionalQueryInt(query.year, "year", 2000, 2100);
  const month = parseOptionalQueryInt(query.month, "month", 1, 12);
  if (month !== null && year === null) {
    throw badRequest("year is required when month is set", {
      year: "Required with month",
    });
  }
  if (year === null) return { year, month, start: null, end: null };
  if (month === null) {
    return { year, month, start: isoDate(year, 1), end: isoDate(year + 1, 1) };
  }
  const next = month === 12 ? isoDate(year + 1, 1) : isoDate(year, month + 1);
  return { year, month, start: isoDate(year, month), end: next };
}

/** Brand visibility: owners see everything; others only their brands. */
export function resolveBrandFilter(
  user: AuthUser,
  request: FastifyRequest,
  query: Record<string, unknown>,
): BrandFilter {
  const brandId = parseOptionalQueryUuid(query.brandId, "brandId");
  if (brandId) requireBrandAccess(request, brandId);
  return {
    brandId,
    allowedBrandIds: user.isOwner ? null : [...user.brandIds],
  };
}

/** Company-level (no brand) entries are owner-only; others must pick an accessible brand. */
export function assertWritableBrand(
  user: AuthUser,
  request: FastifyRequest,
  brandId: string | null,
): void {
  if (!brandId && !user.isOwner) {
    throw badRequest("brandId is required", { brandId: "Required" });
  }
  requireBrandAccess(request, brandId);
}

/** SQL predicate using $N (brand) and $M (allowed list) placeholders. */
export function brandPredicate(
  column: string,
  brandPlaceholder: string,
  allowedPlaceholder: string,
): string {
  return `(${brandPlaceholder}::uuid IS NULL OR ${column} = ${brandPlaceholder}::uuid)
    AND (${allowedPlaceholder}::uuid[] IS NULL OR ${column} = ANY(${allowedPlaceholder}::uuid[]))`;
}

/** SQL predicate for a date column using $N (start) and $M (end) placeholders. */
export function datePredicate(
  column: string,
  startPlaceholder: string,
  endPlaceholder: string,
): string {
  return `(${startPlaceholder}::date IS NULL OR ${column} >= ${startPlaceholder}::date)
    AND (${endPlaceholder}::date IS NULL OR ${column} < ${endPlaceholder}::date)`;
}
