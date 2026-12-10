import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type Project = {
  id: string;
  name: string;
  status: string;
  client_name: string;
  brand_name: string | null;
  progress_percent?: number;
  deadline_on?: string | null;
};

export default async function AdminProjectsPage() {
  const result = await backendJson<{ items: Project[] }>(
    "/api/v1/admin/projects",
  );
  const rows = result.ok ? result.data.items : [];

  return (
    <AdminResourceList
      title="Projects"
      subtitle="Internal service delivery for existing clients"
      error={result.ok ? null : result.message}
      emptyLabel="No projects yet."
      rows={rows}
      detailHref={(row) => `/admin/projects/${row.id}`}
      primaryAction={{ href: "/admin/projects/new", label: "Add project" }}
      columns={[
        { key: "name", header: "Name", cell: (row) => row.name },
        { key: "client", header: "Client", cell: (row) => row.client_name },
        {
          key: "brand",
          header: "Brand",
          cell: (row) => row.brand_name ?? "—",
        },
        { key: "status", header: "Status", cell: (row) => row.status },
        {
          key: "progress",
          header: "Progress",
          cell: (row) =>
            typeof row.progress_percent === "number"
              ? `${row.progress_percent}%`
              : "—",
        },
      ]}
    />
  );
}
