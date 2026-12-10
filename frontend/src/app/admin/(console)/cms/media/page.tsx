import { CmsSimpleListPage } from "@/features/adminCms/ui/CmsSimpleListPage";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function Page() {
  return (
    <CmsSimpleListPage
      title="Media"
      path="/api/v1/admin/cms/media"
      emptyLabel="No media assets registered yet."
      nameKey="public_path"
    />
  );
}
