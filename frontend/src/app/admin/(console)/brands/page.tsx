import Link from "next/link";

import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type Brand = {
  id: string;
  name: string;
  slug: string;
  external_url: string | null;
  shape: string | null;
  sort_order: number;
  is_active: boolean;
};

export default async function AdminBrandsPage() {
  const result = await backendJson<{ items: Brand[] }>("/api/v1/admin/brands");
  const rows = result.ok ? result.data.items : [];

  return (
    <div className={styles.stack}>
      <AdminResourceList
        title="Brands"
        subtitle="About OUR WORK tiles — add, edit, or remove"
        error={result.ok ? null : result.message}
        emptyLabel="No brands yet. Add one to populate the About work section."
        rows={rows}
        detailHref={(row) => `/admin/brands/${row.id}`}
        primaryAction={{ href: "/admin/brands/new", label: "Add brand" }}
        columns={[
          { key: "name", header: "Name", cell: (row) => row.name },
          { key: "slug", header: "Slug", cell: (row) => row.slug },
          {
            key: "shape",
            header: "Shape",
            cell: (row) => row.shape ?? "—",
          },
          {
            key: "order",
            header: "Order",
            cell: (row) => String(row.sort_order),
          },
          {
            key: "url",
            header: "External URL",
            cell: (row) => row.external_url ?? "—",
          },
          {
            key: "active",
            header: "On About",
            cell: (row) => (row.is_active ? "Yes" : "No"),
          },
        ]}
      />
      <p className={styles.muted}>
        <Link href="/admin/cms">Back to CMS</Link>
      </p>
    </div>
  );
}
