import { LeadEditor } from "@/features/adminCrm/ui/LeadEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminLeadDetailPage({ params }: PageProps) {
  const { id } = await params;
  const [leadResult, brands, employees] = await Promise.all([
    backendJson<{
      lead: {
        id: string;
        title: string;
        contact_name: string;
        contact_email: string | null;
        contact_phone: string | null;
        source: string;
        interested_service: string;
        brand_id: string | null;
        assigned_employee_id: string | null;
        requirements: string;
        notes: string;
        follow_up_on: string | null;
        stage: string;
      };
    }>(`/api/v1/admin/leads/${id}`),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/brands",
    ),
    backendJson<{ items: Array<{ id: string; full_name: string }> }>(
      "/api/v1/admin/employees",
    ),
  ]);

  if (!leadResult.ok) {
    return <p className={styles.error}>{leadResult.message}</p>;
  }

  const lead = leadResult.data.lead;

  return (
    <div className={styles.stack}>
      <AdminPageHeader title={lead.title} subtitle={lead.stage} />
      <div className={styles.card}>
        <LeadEditor
          mode="edit"
          leadId={lead.id}
          brands={brands.ok ? brands.data.items : []}
          employees={employees.ok ? employees.data.items : []}
          initial={{
            title: lead.title,
            contactName: lead.contact_name,
            contactEmail: lead.contact_email ?? "",
            contactPhone: lead.contact_phone ?? "",
            source: lead.source,
            interestedService: lead.interested_service ?? "",
            brandId: lead.brand_id ?? "",
            assignedEmployeeId: lead.assigned_employee_id ?? "",
            requirements: lead.requirements ?? "",
            notes: lead.notes ?? "",
            followUpOn: lead.follow_up_on ?? "",
            stage: lead.stage,
          }}
        />
      </div>
    </div>
  );
}
