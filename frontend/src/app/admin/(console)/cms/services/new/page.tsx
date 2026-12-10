import { ServiceEditor } from "@/features/adminCms/ui/ServiceEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";

/** Admin Backend reads are request-time. */
export const instant = false;

export default function AdminCmsServiceCreatePage() {
  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Add service"
        subtitle="Appears in the homepage services section when published and marked for homepage"
      />
      <div className={styles.card}>
        <ServiceEditor
          mode="create"
          initial={{
            slug: "",
            title: "",
            summary: "",
            number: "04",
            descriptor: "",
            href: "/start-a-project",
            sortOrder: 4,
            showOnHome: true,
            status: "published",
            sectionEyebrow: "WHAT WE DO",
            sectionHeading: "Three departments. One connected company.",
          }}
        />
      </div>
    </div>
  );
}
