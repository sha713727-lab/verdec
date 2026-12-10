import { LeadEditor } from "@/features/adminCrm/ui/LeadEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

export default async function AdminLeadCreatePage() {
  const [brands, employees] = await Promise.all([
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/brands",
    ),
    backendJson<{ items: Array<{ id: string; full_name: string }> }>(
      "/api/v1/admin/employees",
    ),
  ]);

  return (
    <div className={styles.stack}>
      <AdminPageHeader title="Add lead" subtitle="Leads & Inquiries" />
      <div className={styles.card}>
        <LeadEditor
          mode="create"
          brands={brands.ok ? brands.data.items : []}
          employees={employees.ok ? employees.data.items : []}
          initial={{
            title: "",
            contactName: "",
            contactEmail: "",
            contactPhone: "",
            source: "manual",
            interestedService: "",
            brandId: "",
            assignedEmployeeId: "",
            requirements: "",
            notes: "",
            followUpOn: "",
            stage: "new",
          }}
        />
      </div>
    </div>
  );
}
