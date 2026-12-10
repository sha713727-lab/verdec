import { FinanceRecordEditor } from "@/features/adminFinance/ui/FinanceRecordEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminFinanceSalaryEditPage({
  params,
}: PageProps) {
  const { id } = await params;
  const result = await backendJson<{
    items: Array<{
      id: string;
      employeeName: string;
      amountMinor: number;
      currency: string;
      paymentStatus: string;
      remarks: string;
      year: number;
      month: number;
    }>;
  }>("/api/v1/admin/finance/salaries");

  if (!result.ok) {
    return <p className={styles.error}>{result.message}</p>;
  }
  const item = result.data.items.find((row) => row.id === id);
  if (!item) {
    return <p className={styles.error}>Salary entry not found</p>;
  }

  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Edit salary"
        subtitle={`${item.employeeName} · ${item.year}-${String(item.month).padStart(2, "0")}`}
      />
      <div className={styles.card}>
        <FinanceRecordEditor
          title="Salary entry"
          endpoint={`/api/backend/admin/finance/salaries/${id}`}
          initialAmountMajor={(item.amountMinor / 100).toFixed(2)}
          initialCurrency={item.currency}
          initialStatus={item.paymentStatus}
          buildPayload={(amount, currency, status) => ({
            amount,
            currency,
            paymentStatus: status,
            remarks: item.remarks,
          })}
        />
      </div>
    </div>
  );
}
