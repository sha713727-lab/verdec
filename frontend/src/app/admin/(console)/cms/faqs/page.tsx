import Link from "next/link";

/** Admin Backend reads are request-time. */
export const instant = false;

import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

type Faq = {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
  status: string;
};

export default async function AdminCmsFaqsPage() {
  const result = await backendJson<{ items: Faq[] }>(
    "/api/v1/admin/cms/faqs",
  );
  const rows = result.ok ? result.data.items : [];

  return (
    <div className={styles.stack}>
      <AdminResourceList
        title="FAQs"
        subtitle="Homepage FAQ accordion — add, edit, or remove"
        error={result.ok ? null : result.message}
        emptyLabel="No FAQs yet. Add one to populate the site FAQ section."
        rows={rows}
        detailHref={(row) => `/admin/cms/faqs/${row.id}`}
        primaryAction={{ href: "/admin/cms/faqs/new", label: "Add FAQ" }}
        columns={[
          {
            key: "name",
            header: "Question",
            cell: (row) => row.question,
          },
          {
            key: "order",
            header: "Order",
            cell: (row) => String(row.sort_order),
          },
          { key: "status", header: "Status", cell: (row) => row.status },
        ]}
      />
      <p className={styles.muted}>
        <Link href="/admin/cms">Back to CMS</Link>
      </p>
    </div>
  );
}
