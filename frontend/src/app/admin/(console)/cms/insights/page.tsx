import Link from "next/link";

/** Admin Backend reads are request-time. */
export const instant = false;

import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

type Insight = {
  id: string;
  slug: string;
  title: string;
  status: string;
  role: string;
  updated_at: string;
};

export default async function AdminCmsInsightsPage() {
  const result = await backendJson<{ items: Insight[] }>(
    "/api/v1/admin/insights",
  );
  const rows = result.ok ? result.data.items : [];

  return (
    <div className={styles.stack}>
      <AdminResourceList
        title="Insights"
        subtitle="Reading-index cards — add, edit, or remove"
        error={result.ok ? null : result.message}
        emptyLabel="No insights yet. Add one to populate /insights."
        rows={rows}
        detailHref={(row) => `/admin/cms/insights/${row.id}`}
        primaryAction={{
          href: "/admin/cms/insights/new",
          label: "Add insight",
        }}
        columns={[
          { key: "name", header: "Title", cell: (row) => row.title },
          { key: "slug", header: "Slug", cell: (row) => row.slug },
          { key: "role", header: "Role", cell: (row) => row.role },
          { key: "status", header: "Status", cell: (row) => row.status },
        ]}
      />
      <p className={styles.muted}>
        <Link href="/admin/cms">Back to CMS</Link>
      </p>
    </div>
  );
}
