import Link from "next/link";

/** Admin Backend reads are request-time. */
export const instant = false;

import { cmsNavItems } from "@/features/adminShell/model/adminNav";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

export default function AdminCmsIndexPage() {
  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Website CMS"
        subtitle="Insights, services, brands, FAQs, and team"
      />
      <div className={styles.grid}>
        {cmsNavItems.map((item) => (
          <Link key={item.href} href={item.href} className={styles.card}>
            <strong>{item.label}</strong>
          </Link>
        ))}
      </div>
    </div>
  );
}
