import { ProjectEditor } from "@/features/adminProjects/ui/ProjectEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

export default async function AdminProjectCreatePage() {
  const [clients, brands, employees] = await Promise.all([
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/clients",
    ),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/brands",
    ),
    backendJson<{ items: Array<{ id: string; full_name: string }> }>(
      "/api/v1/admin/employees",
    ),
  ]);

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Add project" subtitle="Internal delivery" />
      <div className={styles.card}>
        <ProjectEditor
          mode="create"
          clients={clients.ok ? clients.data.items : []}
          brands={brands.ok ? brands.data.items : []}
          employees={employees.ok ? employees.data.items : []}
          initial={{
            name: "",
            clientId: "",
            brandId: "",
            description: "",
            startOn: "",
            deadlineOn: "",
            status: "pending",
            progressPercent: 0,
            notes: "",
            deliverables: "",
            assigneeIds: [],
          }}
        />
      </div>
    </div>
  );
}
