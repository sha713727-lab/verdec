import { FinanceRecordEditor } from "@/features/adminFinance/ui/FinanceRecordEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminFinanceExpenseEditPage({
  params,
}: PageProps) {
  const { id } = await params;
  const result = await backendJson<{
    items: Array<{
      id: string;
      amountMinor: number;
      currency: string;
      description: string;
      paymentStatus: string;
      spentOn: string;
    }>;
  }>("/api/v1/admin/finance/expenses");

  if (!result.ok) {
    return <p className={styles.error}>{result.message}</p>;
  }
  const item = result.data.items.find((row) => row.id === id);
  if (!item) {
    return <p className={styles.error}>Expense not found</p>;
  }

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Edit expense" subtitle={item.description} />
      <div className={styles.card}>
        <FinanceRecordEditor
          title="Expense entry"
          endpoint={`/api/backend/admin/finance/expenses/${id}`}
          initialAmountMajor={(item.amountMinor / 100).toFixed(2)}
          initialCurrency={item.currency}
          initialStatus={item.paymentStatus}
          buildPayload={(amount, currency, status) => ({
            amount,
            currency,
            paymentStatus: status,
            description: item.description,
            spentOn: item.spentOn,
          })}
        />
      </div>
    </div>
  );
}
