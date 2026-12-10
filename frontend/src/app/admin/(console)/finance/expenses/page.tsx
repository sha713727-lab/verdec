import { ExpenseRegister } from "@/features/adminFinance/ui/ExpenseRegister";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

export default async function AdminFinanceExpensesPage() {
  const [expenses, brands, categories] = await Promise.all([
    backendJson<{
      items: Array<{
        id: string;
        brandName: string | null;
        categoryName: string | null;
        amountMinor: number;
        currency: string;
        spentOn: string;
        description: string;
        paymentStatus: string;
      }>;
    }>("/api/v1/admin/finance/expenses"),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/brands",
    ),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/finance/expense-categories",
    ),
  ]);

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Expenses" subtitle="Finance register" />
      {!expenses.ok ? (
        <p className={styles.error}>{expenses.message}</p>
      ) : (
        <ExpenseRegister
          items={expenses.data.items}
          brands={brands.ok ? brands.data.items : []}
          categories={categories.ok ? categories.data.items : []}
        />
      )}
    </div>
  );
}
