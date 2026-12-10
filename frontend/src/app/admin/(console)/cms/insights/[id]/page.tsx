import { InsightEditor } from "@/features/adminCms/ui/InsightEditor";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

type InsightDetail = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  status: string;
  role: string;
  sort_order: number;
  department: string;
  format: string;
  body: {
    titleLines?: string[];
    name?: string;
    category?: string;
  } | null;
  cover: {
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  } | null;
  seo: {
    title?: string;
    description?: string;
  } | null;
};

export default async function AdminInsightDetailPage({ params }: PageProps) {
  const { id } = await params;
  const [insightResult, revisionsResult] = await Promise.all([
    backendJson<{ insight: InsightDetail }>(`/api/v1/admin/insights/${id}`),
    backendJson<{
      items: Array<{ id: string; revision: number; created_at: string }>;
    }>(`/api/v1/admin/insights/${id}/revisions`),
  ]);

  if (!insightResult.ok) {
    return <p className={styles.error}>{insightResult.message}</p>;
  }

  const insight = insightResult.data.insight;
  const body = insight.body ?? {};
  const cover = insight.cover ?? {};
  const seo = insight.seo ?? {};
  const role = insight.role === "featured" ? "featured" : "index";

  return (
    <div className={styles.stack}>
      <AdminPageHeader title={insight.title} subtitle={insight.slug} />
      <div className={styles.card}>
        <InsightEditor
          mode="edit"
          insightId={insight.id}
          initial={{
            slug: insight.slug,
            title: insight.title,
            summary: insight.summary,
            role,
            sortOrder: insight.sort_order,
            department: insight.department,
            format: insight.format,
            titleLines: (body.titleLines ?? [insight.title]).join("\n"),
            name: body.name ?? insight.department,
            category: body.category ?? insight.format,
            coverSrc: cover.src ?? "",
            coverAlt: cover.alt ?? "",
            coverWidth: cover.width ?? 1600,
            coverHeight: cover.height ?? 900,
            seoTitle: seo.title ?? insight.title,
            seoDescription: seo.description ?? insight.summary,
            status: insight.status,
          }}
        />
      </div>
      <div className={styles.card}>
        <h2 className={styles.subtitle}>History</h2>
        {!revisionsResult.ok ? (
          <p className={styles.error}>{revisionsResult.message}</p>
        ) : revisionsResult.data.items.length === 0 ? (
          <p className={styles.muted}>No revisions yet.</p>
        ) : (
          <ul>
            {revisionsResult.data.items.map((rev) => (
              <li key={rev.id}>
                Revision {rev.revision} ·{" "}
                {new Date(rev.created_at).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
