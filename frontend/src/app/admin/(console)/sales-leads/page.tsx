import Link from "next/link";

import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type Lead = {
  id: string;
  title: string;
  stage: string;
  contact_name: string;
  contact_email: string | null;
  source: string;
  interested_service?: string;
};

export default async function AdminSalesLeadsPage() {
  const result = await backendJson<{ items: Lead[] }>("/api/v1/admin/leads");
  const rows = result.ok ? result.data.items : [];

  return (
    <div className={styles.stack}>
      <AdminResourceList
        title="Leads & Inquiries"
        subtitle="Potential customers and incoming website inquiries"
        error={result.ok ? null : result.message}
        emptyLabel="No leads yet."
        rows={rows}
        detailHref={(row) => `/admin/sales-leads/${row.id}`}
        primaryAction={{
          href: "/admin/sales-leads/new",
          label: "Add lead",
        }}
        columns={[
          { key: "name", header: "Title", cell: (row) => row.title },
          { key: "stage", header: "Status", cell: (row) => row.stage },
          {
            key: "contact",
            header: "Customer",
            cell: (row) => row.contact_name || "—",
          },
          {
            key: "email",
            header: "Email",
            cell: (row) => row.contact_email ?? "—",
          },
          {
            key: "service",
            header: "Service",
            cell: (row) => row.interested_service || "—",
          },
          { key: "source", header: "Source", cell: (row) => row.source || "—" },
        ]}
      />
      <p className={styles.muted}>
        Public forms at <Link href="/contact">/contact</Link> and{" "}
        <Link href="/start-a-project">/start-a-project</Link> create leads here.
      </p>
    </div>
  );
}
