import { ServiceEditor } from "@/features/adminCms/ui/ServiceEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminCmsServiceEditPage({ params }: PageProps) {
  const { id } = await params;
  const result = await backendJson<{
    service: {
      id: string;
      slug: string;
      title: string;
      summary: string;
      status: string;
      card: {
        number: string;
        descriptor: string;
        href: string;
        sortOrder: number;
        showOnHome: boolean;
        sectionEyebrow: string;
        sectionHeading: string;
      };
    };
  }>(`/api/v1/admin/cms/services/${id}`);

  if (!result.ok) {
    return <p className={styles.error}>{result.message}</p>;
  }

  const service = result.data.service;

  return (
    <div className={styles.stack}>
      <AdminPageHeader title={service.title} subtitle={service.slug} />
      <div className={styles.card}>
        <ServiceEditor
          mode="edit"
          serviceId={service.id}
          initial={{
            slug: service.slug,
            title: service.title,
            summary: service.summary,
            number: service.card.number,
            descriptor: service.card.descriptor,
            href: service.card.href,
            sortOrder: service.card.sortOrder,
            showOnHome: service.card.showOnHome,
            status: service.status,
            sectionEyebrow: service.card.sectionEyebrow,
            sectionHeading: service.card.sectionHeading,
          }}
        />
      </div>
    </div>
  );
}
