import { IncomeRegister } from "@/features/adminFinance/ui/IncomeRegister";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

export default async function AdminFinanceIncomePage() {
  const [income, brands] = await Promise.all([
    backendJson<{
      items: Array<{
        id: string;
        brandId: string | null;
        brandName: string | null;
        amountMinor: number;
        currency: string;
        sourceDescription: string;
        receivedOn: string;
        remarks: string;
      }>;
    }>("/api/v1/admin/finance/income"),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/brands",
    ),
  ]);

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Income" subtitle="Finance register" />
      {!income.ok ? (
        <p className={styles.error}>{income.message}</p>
      ) : (
        <IncomeRegister
          items={income.data.items}
          brands={brands.ok ? brands.data.items : []}
        />
      )}
    </div>
  );
}
