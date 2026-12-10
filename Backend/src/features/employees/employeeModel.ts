import { badRequest, forbidden } from "../../shared/server/errors.js";
import {
  hasKey,
  parseCurrency,
  parseEnum,
  parseIntegerInRange,
  parseNullableDateOnly,
  parseNullableText,
  parseNullableUuid,
  parseRequiredText,
  parseText,
  parseUuidList,
  readBody,
} from "../../shared/server/inputParsing.js";

export const EMPLOYEE_STATUSES = ["active", "inactive", "terminated"] as const;

export type EmployeeColumnValue = { column: string; value: unknown };

export type EmployeeWrite = {
  columns: EmployeeColumnValue[];
  brandIds: string[] | null;
  departmentId: string | null | undefined;
};

type ParseOptions = { mode: "create" | "patch"; canWriteSalary: boolean };

function parseEmail(value: unknown): string | null {
  const email = parseNullableText(value, "email", 254);
  if (email === null) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw badRequest("email is invalid", { email: "Invalid email" });
  }
  return email.toLowerCase();
}

/** Whitelisted columns only; values are validated before they reach SQL. */
export function parseEmployeeWrite(
  input: unknown,
  { mode, canWriteSalary }: ParseOptions,
): EmployeeWrite {
  const body = readBody(input);
  const columns: EmployeeColumnValue[] = [];
  const set = (key: string, column: string, parse: (v: unknown) => unknown) => {
    if (hasKey(body, key)) columns.push({ column, value: parse(body[key]) });
  };

  if (mode === "create" || hasKey(body, "fullName")) {
    columns.push({
      column: "full_name",
      value: parseRequiredText(body.fullName, "fullName", 200),
    });
  }
  set("email", "email", parseEmail);
  set("phone", "phone", (v) => parseNullableText(v, "phone", 40));
  set("employeeCode", "employee_code", (v) =>
    parseNullableText(v, "employeeCode", 40),
  );
  set("status", "status", (v) => parseEnum(v, "status", EMPLOYEE_STATUSES));
  set("hiredOn", "hired_on", (v) => parseNullableDateOnly(v, "hiredOn"));
  set("designation", "designation", (v) => parseText(v ?? "", "designation", 160));
  set("shiftTimings", "shift_timings", (v) =>
    parseText(v ?? "", "shiftTimings", 160),
  );

  const touchesSalary =
    hasKey(body, "monthlySalaryMinor") || hasKey(body, "salaryCurrency");
  if (touchesSalary && !canWriteSalary) {
    throw forbidden("Salary fields require payroll access");
  }
  set("monthlySalaryMinor", "monthly_salary_minor", (v) =>
    v === null || v === "" ? null : parseIntegerInRange(v, "monthlySalaryMinor", 0, 1e12),
  );
  set("salaryCurrency", "salary_currency", (v) =>
    parseCurrency(v, "salaryCurrency"),
  );

  const departmentId = hasKey(body, "departmentId")
    ? parseNullableUuid(body.departmentId, "departmentId")
    : undefined;
  if (departmentId !== undefined) {
    columns.push({ column: "department_id", value: departmentId });
  }

  return {
    columns,
    departmentId,
    brandIds: hasKey(body, "brandIds")
      ? parseUuidList(body.brandIds, "brandIds")
      : null,
  };
}
