import { EmployeeEditor } from "@/features/adminEmployees/ui/EmployeeEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminEmployeeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const [employeeResult, brands, departments] = await Promise.all([
    backendJson<{
      employee: {
        id: string;
        full_name: string;
        email: string | null;
        phone: string | null;
        employee_code: string | null;
        department_id: string | null;
        designation: string | null;
        hired_on: string | null;
        shift_timings: string | null;
        monthly_salary_minor: string | number | null;
        salary_currency: string | null;
        status: string;
      };
      brandIds: string[];
      canManageSalary: boolean;
    }>(`/api/v1/admin/employees/${id}`),
    backendJson<{
      items: Array<{ id: string; name: string; is_active?: boolean }>;
    }>("/api/v1/admin/brands"),
    backendJson<{
      items: Array<{ id: string; name: string; brand_id: string | null }>;
    }>("/api/v1/admin/departments"),
  ]);

  if (!employeeResult.ok) {
    return <p className={styles.error}>{employeeResult.message}</p>;
  }

  const employee = employeeResult.data.employee;
  const minor = employee.monthly_salary_minor;
  const major =
    minor === null || minor === undefined || minor === ""
      ? ""
      : (Number(minor) / 100).toFixed(2);

  const brandOptions = brands.ok
    ? brands.data.items
        .filter((brand) => brand.is_active !== false)
        .map((brand) => ({ id: brand.id, name: brand.name }))
    : [];
  const departmentOptions = departments.ok
    ? departments.data.items.map((dept) => ({
        id: dept.id,
        name: dept.name,
        brandId: dept.brand_id,
      }))
    : [];

  return (
    <div className={styles.stack}>
      <AdminPageHeader title={employee.full_name} subtitle={employee.status} />
      <div className={styles.card}>
        <EmployeeEditor
          mode="edit"
          employeeId={employee.id}
          brands={brandOptions}
          brandsError={
            brands.ok
              ? null
              : brands.message || "Could not load brands for the dropdown."
          }
          departments={departmentOptions}
          canManageSalary={Boolean(employeeResult.data.canManageSalary)}
          initial={{
            fullName: employee.full_name,
            email: employee.email ?? "",
            phone: employee.phone ?? "",
            employeeCode: employee.employee_code ?? "",
            brandId: employeeResult.data.brandIds[0] ?? "",
            departmentId: employee.department_id ?? "",
            designation: employee.designation ?? "",
            hiredOn: employee.hired_on ?? "",
            shiftTimings: employee.shift_timings ?? "",
            monthlySalaryMajor: major,
            salaryCurrency: employee.salary_currency ?? "USD",
            status: employee.status,
          }}
        />
      </div>
    </div>
  );
}
