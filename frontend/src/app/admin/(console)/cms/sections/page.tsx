import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function AdminCmsSectionsPage() {
  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Sections"
        subtitle="Section payloads are edited per page after import"
      />
      <div className={styles.card}>
        <p className={styles.muted}>
          Open a page under Pages to manage section payloads once pages are
          imported.
        </p>
      </div>
    </div>
  );
}
