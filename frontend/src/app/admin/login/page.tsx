import { redirect } from "next/navigation";

import { LoginForm } from "@/features/adminAuth/ui/LoginForm";
import { getAdminSession } from "@/features/adminAuth/server/getAdminSession";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import loginPage from "./login.module.css";

/** Cookie/session fetch — intentionally blocking, not prerenderable. */
export const instant = false;

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <main className={loginPage.page}>
      <div className={`${styles.card} ${loginPage.panel}`}>
        <p className={loginPage.brand}>Verdechgroup</p>
        <h1 className={styles.title}>Admin sign in</h1>
        <p className={styles.subtitle}>Invite-only corporate access</p>
        <LoginForm />
      </div>
    </main>
  );
}
