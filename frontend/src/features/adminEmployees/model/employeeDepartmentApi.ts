export type DepartmentRecord = { id: string; name: string };

export function readApiMessage(body: unknown, fallback: string): string {
  if (
    body &&
    typeof body === "object" &&
    "error" in body &&
    body.error &&
    typeof body.error === "object" &&
    "message" in body.error &&
    typeof body.error.message === "string"
  ) {
    return body.error.message;
  }
  return fallback;
}

function readDepartment(body: unknown): DepartmentRecord | null {
  if (
    !body ||
    typeof body !== "object" ||
    !("department" in body) ||
    !body.department ||
    typeof body.department !== "object" ||
    !("id" in body.department) ||
    !("name" in body.department) ||
    typeof body.department.id !== "string" ||
    typeof body.department.name !== "string"
  ) {
    return null;
  }
  return { id: body.department.id, name: body.department.name };
}

export async function createDepartment(input: {
  name: string;
  brandId: string;
}): Promise<
  | { ok: true; department: DepartmentRecord }
  | { ok: false; message: string }
> {
  const response = await fetch("/api/backend/admin/departments", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: input.name,
      brandId: input.brandId || null,
    }),
  });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    return { ok: false, message: readApiMessage(body, "Could not add department.") };
  }
  const department = readDepartment(body);
  if (!department) {
    return {
      ok: false,
      message: "Department was created but the response was incomplete.",
    };
  }
  return { ok: true, department };
}

export async function renameDepartment(input: {
  departmentId: string;
  name: string;
}): Promise<{ ok: true } | { ok: false; message: string }> {
  const response = await fetch(
    `/api/backend/admin/departments/${input.departmentId}`,
    {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: input.name }),
    },
  );
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    return {
      ok: false,
      message: readApiMessage(body, "Could not rename department."),
    };
  }
  return { ok: true };
}
