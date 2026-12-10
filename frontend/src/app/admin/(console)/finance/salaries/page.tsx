import { SalaryRegister } from "@/features/adminFinance/ui/SalaryRegister";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

export default async function AdminFinanceSalariesPage() {
  const [salaries, employees, brands, departments] = await Promise.all([
    backendJson<{
      items: Array<{
        id: string;
        employeeId: string;
        employeeName: string;
        brandName: string | null;
        departmentName: string | null;
        year: number;
        month: number;
        amountMinor: number;
        currency: string;
        paymentStatus: string;
      }>;
    }>("/api/v1/admin/finance/salaries"),
    backendJson<{
      items: Array<{
        id: string;
        fullName: string;
        monthlySalaryMinor: number | null;
        salaryCurrency: string;
        primaryBrandId: string | null;
      }>;
    }>("/api/v1/admin/finance/salary-employees"),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/brands",
    ),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/departments",
    ),
  ]);

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Salaries" subtitle="Monthly salary register" />
      {!salaries.ok ? (
        <p className={styles.error}>{salaries.message}</p>
      ) : (
        <SalaryRegister
          items={salaries.data.items}
          employees={employees.ok ? employees.data.items : []}
          brands={brands.ok ? brands.data.items : []}
          departments={departments.ok ? departments.data.items : []}
        />
      )}
    </div>
  );
}
