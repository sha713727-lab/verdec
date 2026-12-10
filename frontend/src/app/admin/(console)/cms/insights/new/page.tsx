import { InsightEditor } from "@/features/adminCms/ui/InsightEditor";
import { emptyInsightEditorValues } from "@/features/adminCms/model/insightEditorValues";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function AdminCmsInsightCreatePage() {
  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Add insight"
        subtitle="Appears on /insights when published"
      />
      <div className={styles.card}>
        <InsightEditor mode="create" initial={emptyInsightEditorValues()} />
      </div>
    </div>
  );
}
