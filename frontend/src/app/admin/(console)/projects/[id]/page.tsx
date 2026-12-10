import { ProjectEditor } from "@/features/adminProjects/ui/ProjectEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const [projectResult, clients, brands, employees] = await Promise.all([
    backendJson<{
      project: {
        id: string;
        name: string;
        status: string;
        description: string;
        client_id: string;
        brand_id: string | null;
        start_on: string | null;
        deadline_on: string | null;
        progress_percent: number;
        notes: string;
        deliverables: string;
      };
      assigneeIds: string[];
    }>(`/api/v1/admin/projects/${id}`),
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

  if (!projectResult.ok) {
    return <p className={styles.error}>{projectResult.message}</p>;
  }

  const project = projectResult.data.project;

  return (
    <div className={styles.stack}>
      <AdminPageHeader title={project.name} subtitle={project.status} />
      <div className={styles.card}>
        <ProjectEditor
          mode="edit"
          projectId={project.id}
          clients={clients.ok ? clients.data.items : []}
          brands={brands.ok ? brands.data.items : []}
          employees={employees.ok ? employees.data.items : []}
          initial={{
            name: project.name,
            clientId: project.client_id,
            brandId: project.brand_id ?? "",
            description: project.description ?? "",
            startOn: project.start_on ?? "",
            deadlineOn: project.deadline_on ?? "",
            status: project.status,
            progressPercent: project.progress_percent ?? 0,
            notes: project.notes ?? "",
            deliverables: project.deliverables ?? "",
            assigneeIds: projectResult.data.assigneeIds ?? [],
          }}
        />
      </div>
    </div>
  );
}
