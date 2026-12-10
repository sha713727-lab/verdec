import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type Client = {
  id: string;
  name: string;
  status: string;
  created_at: string;
};

export default async function AdminClientsPage() {
  const result = await backendJson<{ items: Client[] }>(
    "/api/v1/admin/clients",
  );
  const rows = result.ok ? result.data.items : [];

  return (
    <AdminResourceList
      title="Clients"
      subtitle="Clients scoped by brand engagement"
      error={result.ok ? null : result.message}
      emptyLabel="No clients yet."
      rows={rows}
      detailHref={(row) => `/admin/clients/${row.id}`}
      columns={[
        { key: "name", header: "Name", cell: (row) => row.name },
        { key: "status", header: "Status", cell: (row) => row.status },
        {
          key: "created",
          header: "Created",
          cell: (row) => new Date(row.created_at).toLocaleDateString(),
        },
      ]}
    />
  );
}
