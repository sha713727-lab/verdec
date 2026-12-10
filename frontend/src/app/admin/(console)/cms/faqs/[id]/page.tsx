import { FaqEditor } from "@/features/adminCms/ui/FaqEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminCmsFaqEditPage({ params }: PageProps) {
  const { id } = await params;
  const result = await backendJson<{
    faq: {
      id: string;
      question: string;
      answer: string;
      sort_order: number;
      status: string;
    };
  }>(`/api/v1/admin/cms/faqs/${id}`);

  if (!result.ok) {
    return <p className={styles.error}>{result.message}</p>;
  }

  const faq = result.data.faq;

  return (
    <div className={styles.stack}>
      <AdminPageHeader title={faq.question} subtitle="FAQ" />
      <div className={styles.card}>
        <FaqEditor
          mode="edit"
          faqId={faq.id}
          initial={{
            question: faq.question,
            answer: faq.answer,
            sortOrder: faq.sort_order,
            status: faq.status,
          }}
        />
      </div>
    </div>
  );
}
