import { redirect } from "next/navigation";

/** Legacy path: Finance now lives at /admin/finance. */
export default function AdminInvoicesRedirectPage(): never {
  redirect("/admin/finance");
}
