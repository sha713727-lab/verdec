import { FinanceRecordEditor } from "@/features/adminFinance/ui/FinanceRecordEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminFinanceIncomeEditPage({
  params,
}: PageProps) {
  const { id } = await params;
  const result = await backendJson<{
    items: Array<{
      id: string;
      amountMinor: number;
      currency: string;
      sourceDescription: string;
      remarks: string;
      receivedOn: string;
    }>;
  }>("/api/v1/admin/finance/income");

  if (!result.ok) {
    return <p className={styles.error}>{result.message}</p>;
  }
  const item = result.data.items.find((row) => row.id === id);
  if (!item) {
    return <p className={styles.error}>Income entry not found</p>;
  }

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Edit income" subtitle={item.sourceDescription} />
      <div className={styles.card}>
        <FinanceRecordEditor
          title="Income entry"
          endpoint={`/api/backend/admin/finance/income/${id}`}
          initialAmountMajor={(item.amountMinor / 100).toFixed(2)}
          initialCurrency={item.currency}
          buildPayload={(amount, currency) => ({
            amount,
            currency,
            sourceDescription: item.sourceDescription,
            remarks: item.remarks,
            receivedOn: item.receivedOn,
          })}
        />
      </div>
    </div>
  );
}
