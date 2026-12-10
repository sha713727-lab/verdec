import { redirect } from "next/navigation";

/** Legacy path: expenses now live under Finance. */
export default function AdminInvoiceExpensesRedirectPage(): never {
  redirect("/admin/finance/expenses");
}
