import { CmsSimpleListPage } from "@/features/adminCms/ui/CmsSimpleListPage";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function Page() {
  return (
    <CmsSimpleListPage
      title="Legal"
      path="/api/v1/admin/cms/legal"
      emptyLabel="No legal documents imported yet."
      nameKey="title"
    />
  );
}
