import { badRequest } from "./errors.js";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function readBody(body: unknown): Record<string, unknown> {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw badRequest("JSON object body required");
  }
  return body as Record<string, unknown>;
}

export function hasKey(body: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(body, key);
}

export function parseText(value: unknown, field: string, max = 500): string {
  if (typeof value !== "string") {
    throw badRequest(`${field} must be text`, { [field]: "Must be text" });
  }
  const trimmed = value.trim();
  if (trimmed.length > max) {
    throw badRequest(`${field} is too long`, { [field]: `Max ${max} characters` });
  }
  return trimmed;
}

export function parseRequiredText(
  value: unknown,
  field: string,
  max = 500,
): string {
  const text = parseText(value, field, max);
  if (!text) {
    throw badRequest(`${field} is required`, { [field]: "Required" });
  }
  return text;
}

export function parseNullableText(
  value: unknown,
  field: string,
  max = 500,
): string | null {
  if (value === null || value === undefined) return null;
  const text = parseText(value, field, max);
  return text === "" ? null : text;
}

export function parseUuid(value: unknown, field: string): string {
  if (typeof value !== "string" || !UUID_PATTERN.test(value)) {
    throw badRequest(`${field} must be a valid id`, { [field]: "Invalid id" });
  }
  return value.toLowerCase();
}

export function parseNullableUuid(value: unknown, field: string): string | null {
  if (value === null || value === undefined || value === "") return null;
  return parseUuid(value, field);
}

export function parseUuidList(value: unknown, field: string): string[] {
  if (!Array.isArray(value)) {
    throw badRequest(`${field} must be a list`, { [field]: "Must be a list" });
  }
  return [...new Set(value.map((item) => parseUuid(item, field)))];
}

export function parseDateOnly(value: unknown, field: string): string {
  const match = typeof value === "string" ? DATE_PATTERN.exec(value) : null;
  if (!match) {
    throw badRequest(`${field} must be YYYY-MM-DD`, {
      [field]: "Use YYYY-MM-DD",
    });
  }
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  const isReal =
    date.getUTCFullYear() === Number(year) &&
    date.getUTCMonth() === Number(month) - 1 &&
    date.getUTCDate() === Number(day);
  if (!isReal) {
    throw badRequest(`${field} is not a real date`, {
      [field]: "Not a real date",
    });
  }
  return `${year}-${month}-${day}`;
}

export function parseNullableDateOnly(
  value: unknown,
  field: string,
): string | null {
  if (value === null || value === undefined || value === "") return null;
  return parseDateOnly(value, field);
}

export function parseEnum<T extends string>(
  value: unknown,
  field: string,
  allowed: readonly T[],
): T {
  const match = allowed.find((item) => item === value);
  if (match === undefined) {
    throw badRequest(`${field} must be one of: ${allowed.join(", ")}`, {
      [field]: "Invalid value",
    });
  }
  return match;
}

export function parseCurrency(value: unknown, field = "currency"): string {
  const text = parseText(value, field, 3).toUpperCase();
  if (!/^[A-Z]{3}$/.test(text)) {
    throw badRequest(`${field} must be a 3-letter code`, {
      [field]: "Use a 3-letter code",
    });
  }
  return text;
}

export function parseIntegerInRange(
  value: unknown,
  field: string,
  min: number,
  max: number,
): number {
  const numeric =
    typeof value === "number"
      ? value
      : typeof value === "string" && /^-?\d+$/.test(value.trim())
        ? Number(value.trim())
        : Number.NaN;
  if (!Number.isInteger(numeric) || numeric < min || numeric > max) {
    throw badRequest(`${field} must be a whole number from ${min} to ${max}`, {
      [field]: `Whole number ${min}-${max}`,
    });
  }
  return numeric;
}

export function parseOptionalQueryInt(
  value: unknown,
  field: string,
  min: number,
  max: number,
): number | null {
  if (value === undefined || value === "") return null;
  return parseIntegerInRange(value, field, min, max);
}

export function parseOptionalQueryUuid(
  value: unknown,
  field: string,
): string | null {
  if (value === undefined || value === "") return null;
  return parseUuid(value, field);
}

export function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: unknown }).code === "23505"
  );
}
