import { redirect } from "next/navigation";

import { getAdminSession } from "@/features/adminAuth/server/getAdminSession";
import { AdminContentWithImpact } from "@/features/adminShell/ui/AdminContentWithImpact";
import { AdminSidebar } from "@/features/adminShell/ui/AdminSidebar";
import { AdminTopbar } from "@/features/adminShell/ui/AdminTopbar";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

type AdminAuthenticatedShellProps = {
  children: React.ReactNode;
};

export async function AdminAuthenticatedShell({
  children,
}: AdminAuthenticatedShellProps) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className={styles.shell}>
      <AdminSidebar />
      <div className={styles.main}>
        <AdminTopbar email={session.email} />
        <div className={styles.content}>
          <AdminContentWithImpact>{children}</AdminContentWithImpact>
        </div>
      </div>
    </div>
  );
}
