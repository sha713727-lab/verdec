import styles from "@/features/adminShell/ui/AdminShell.module.css";

export function AdminShellFallback() {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>Verdechgroup</div>
      </aside>
      <div className={styles.main}>
        <div className={styles.content}>
          <p className={styles.muted}>Loading admin…</p>
        </div>
      </div>
    </div>
  );
}
