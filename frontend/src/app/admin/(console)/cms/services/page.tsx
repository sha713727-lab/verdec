import Link from "next/link";

import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type Service = {
  id: string;
  slug: string;
  title: string;
  status: string;
  summary: string;
  assignment_status: string | null;
  brand_name: string | null;
  card: {
    number: string;
    descriptor: string;
    showOnHome: boolean;
    sortOrder: number;
  };
};

export default async function AdminCmsServicesPage() {
  const result = await backendJson<{ items: Service[] }>(
    "/api/v1/admin/cms/services",
  );
  const rows = result.ok ? result.data.items : [];

  return (
    <div className={styles.stack}>
      <AdminResourceList
        title="Services"
        subtitle="Homepage department cards — add, edit, or remove"
        error={result.ok ? null : result.message}
        emptyLabel="No services yet. Add one to populate the homepage section."
        rows={rows}
        detailHref={(row) => `/admin/cms/services/${row.id}`}
        primaryAction={{
          href: "/admin/cms/services/new",
          label: "Add service",
        }}
        columns={[
          {
            key: "name",
            header: "Title",
            cell: (row) => row.title,
          },
          {
            key: "number",
            header: "No.",
            cell: (row) => row.card.number || "—",
          },
          {
            key: "tag",
            header: "Tag",
            cell: (row) => row.card.descriptor || "—",
          },
          {
            key: "home",
            header: "Homepage",
            cell: (row) => (row.card.showOnHome ? "Yes" : "No"),
          },
          { key: "status", header: "Status", cell: (row) => row.status },
          {
            key: "brand",
            header: "Brand",
            cell: (row) =>
              row.brand_name ??
              (row.assignment_status === "unassigned" ? "Unassigned" : "—"),
          },
        ]}
      />
      <p className={styles.muted}>
        <Link href="/admin/cms">Back to CMS</Link>
      </p>
    </div>
  );
}
