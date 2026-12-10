import { FaqEditor } from "@/features/adminCms/ui/FaqEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function AdminCmsFaqCreatePage() {
  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Add FAQ"
        subtitle="Appears in the public FAQ section when published"
      />
      <div className={styles.card}>
        <FaqEditor
          mode="create"
          initial={{
            question: "",
            answer: "",
            sortOrder: 0,
            status: "published",
          }}
        />
      </div>
    </div>
  );
}
