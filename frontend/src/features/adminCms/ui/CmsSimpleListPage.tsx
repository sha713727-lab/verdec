import { AdminResourceList } from "@/features/adminShell/ui/AdminResourceList";
import { backendJson } from "@/shared/server/backendFetch";

type SimpleItem = {
  id: string;
  title?: string;
  name?: string;
  slug?: string;
  status?: string;
  question?: string;
  doc_key?: string;
  public_path?: string;
};

type CmsSimpleListPageProps = {
  title: string;
  path: string;
  emptyLabel: string;
  nameKey?: keyof SimpleItem;
};

export async function CmsSimpleListPage({
  title,
  path,
  emptyLabel,
  nameKey = "title",
}: CmsSimpleListPageProps) {
  const result = await backendJson<{ items: SimpleItem[] }>(path);
  const rows = result.ok ? result.data.items : [];

  return (
    <AdminResourceList
      title={title}
      error={result.ok ? null : result.message}
      emptyLabel={emptyLabel}
      rows={rows}
      columns={[
        {
          key: "name",
          header: "Name",
          cell: (row) =>
            String(
              row[nameKey] ??
                row.title ??
                row.name ??
                row.question ??
                row.doc_key ??
                row.public_path ??
                row.slug ??
                row.id,
            ),
        },
        {
          key: "status",
          header: "Status",
          cell: (row) => row.status ?? "—",
        },
        {
          key: "slug",
          header: "Key",
          cell: (row) => row.slug ?? row.doc_key ?? row.public_path ?? "—",
        },
      ]}
    />
  );
}
