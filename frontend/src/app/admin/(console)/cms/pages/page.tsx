import { CmsSimpleListPage } from "@/features/adminCms/ui/CmsSimpleListPage";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function Page() {
  return (
    <CmsSimpleListPage
      title="Pages"
      path="/api/v1/admin/cms/pages"
      emptyLabel="No CMS pages imported yet."
    />
  );
}
