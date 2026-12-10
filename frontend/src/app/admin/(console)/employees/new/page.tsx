import { EmployeeEditor } from "@/features/adminEmployees/ui/EmployeeEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

export default async function AdminEmployeeCreatePage() {
  const [brands, departments, me] = await Promise.all([
    backendJson<{
      items: Array<{ id: string; name: string; is_active?: boolean }>;
    }>("/api/v1/admin/brands"),
    backendJson<{
      items: Array<{ id: string; name: string; brand_id: string | null }>;
    }>("/api/v1/admin/departments"),
    backendJson<{
      user: { isOwner: boolean; permissions: string[] };
    }>("/api/v1/auth/me"),
  ]);

  const canManageSalary =
    me.ok &&
    (me.data.user.isOwner ||
      me.data.user.permissions.includes("payroll.manage"));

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
      <AdminPageHeader title="Add employee" subtitle="Workforce directory" />
      <div className={styles.card}>
        <EmployeeEditor
          mode="create"
          brands={brandOptions}
          brandsError={
            brands.ok
              ? null
              : brands.message || "Could not load brands for the dropdown."
          }
          departments={departmentOptions}
          canManageSalary={Boolean(canManageSalary)}
          initial={{
            fullName: "",
            email: "",
            phone: "",
            employeeCode: "",
            brandId: "",
            departmentId: "",
            designation: "",
            hiredOn: "",
            shiftTimings: "",
            monthlySalaryMajor: "",
            salaryCurrency: "USD",
            status: "active",
          }}
        />
      </div>
    </div>
  );
}
