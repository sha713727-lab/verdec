import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { SettingsSecurityPanel } from "@/features/adminSettings/ui/SettingsSecurityPanel";

export default function AdminSettingsPage() {
  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Settings"
        subtitle="Password and account security"
      />
      <SettingsSecurityPanel />
    </div>
  );
}
