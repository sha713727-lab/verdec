import Link from "next/link";

import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type Employee = {
  id: string;
  full_name: string;
  employee_code: string | null;
  primary_brand_name: string | null;
  department_name: string | null;
  department_id: string | null;
  designation: string | null;
  status: string;
};

type PageProps = {
  searchParams: Promise<{ departmentId?: string }>;
};

export default async function AdminEmployeesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const departmentId = params.departmentId?.trim() || "";
  const query = departmentId
    ? `?departmentId=${encodeURIComponent(departmentId)}`
    : "";

  const [employees, departments] = await Promise.all([
    backendJson<{ items: Employee[] }>(`/api/v1/admin/employees${query}`),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/departments",
    ),
  ]);
  const rows = employees.ok ? employees.data.items : [];

  return (
    <div className={styles.stack}>
      <form method="get" className={styles.card}>
        <label className={styles.muted}>
          Department filter{" "}
          <select
            name="departmentId"
            defaultValue={departmentId}
            style={{ marginLeft: 8 }}
          >
            <option value="">All departments</option>
            {(departments.ok ? departments.data.items : []).map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </label>{" "}
        <button type="submit" className={styles.button}>
          Apply
        </button>
      </form>
      <AdminResourceList
        title="Employees"
        subtitle="Workforce directory"
        error={employees.ok ? null : employees.message}
        emptyLabel="No employees yet."
        rows={rows}
        primaryAction={{ href: "/admin/employees/new", label: "Add employee" }}
        columns={[
          {
            key: "code",
            header: "Employee ID",
            cell: (row) => row.employee_code ?? row.id.slice(0, 8),
          },
          { key: "name", header: "Employee Name", cell: (row) => row.full_name },
          {
            key: "brand",
            header: "Brand",
            cell: (row) => row.primary_brand_name ?? "—",
          },
          {
            key: "department",
            header: "Department",
            cell: (row) => row.department_name ?? "—",
          },
          {
            key: "designation",
            header: "Designation",
            cell: (row) => row.designation || "—",
          },
          { key: "status", header: "Status", cell: (row) => row.status },
          {
            key: "actions",
            header: "Actions",
            cell: (row) => (
              <Link href={`/admin/employees/${row.id}`}>Edit</Link>
            ),
          },
        ]}
      />
    </div>
  );
}
