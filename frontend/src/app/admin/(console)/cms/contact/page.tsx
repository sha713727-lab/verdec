import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

export default async function AdminCmsContactPage() {
  const result = await backendJson<{ settings: { payload: unknown } | null }>(
    "/api/v1/admin/cms/contact",
  );

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Contact" subtitle="Public contact settings" />
      <div className={styles.card}>
        {!result.ok ? (
          <p className={styles.error}>{result.message}</p>
        ) : result.data.settings ? (
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>
            {JSON.stringify(result.data.settings.payload, null, 2)}
          </pre>
        ) : (
          <p className={styles.muted}>No contact settings imported yet.</p>
        )}
      </div>
    </div>
  );
}
