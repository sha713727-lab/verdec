import { badRequest } from "../../shared/server/errors.js";

const MAX_MINOR = 1_000_000_000_000;

/** Converts a major-unit amount (number or decimal string) to integer minor units. */
export function parseAmountMinor(value: unknown, field = "amount"): number {
  let minor: number;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw badRequest(`${field} must be a number`, { [field]: "Invalid amount" });
    }
    const scaled = value * 100;
    minor = Math.round(scaled);
    if (Math.abs(scaled - minor) > 1e-4) {
      throw badRequest(`${field} allows at most two decimals`, {
        [field]: "At most two decimals",
      });
    }
  } else if (typeof value === "string") {
    const match = /^(\d{1,10})(?:\.(\d{1,2}))?$/.exec(value.trim());
    if (!match) {
      throw badRequest(`${field} must be a decimal amount`, {
        [field]: "Use a decimal amount like 120.50",
      });
    }
    minor = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  } else {
    throw badRequest(`${field} is required`, { [field]: "Required" });
  }
  if (!Number.isSafeInteger(minor) || minor <= 0 || minor > MAX_MINOR) {
    throw badRequest(`${field} must be greater than zero`, {
      [field]: "Must be greater than zero",
    });
  }
  return minor;
}

export function formatMinor(minor: number): string {
  const sign = minor < 0 ? "-" : "";
  const abs = Math.abs(minor);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}
