import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = { params: Promise<{ id: string }> };

export default async function AdminClientDetailPage({ params }: PageProps) {
  const { id } = await params;
  const result = await backendJson<{
    client: { id: string; name: string; status: string; notes: string };
    contacts: Array<{ id: string; name: string; email: string | null }>;
  }>(`/api/v1/admin/clients/${id}`);

  if (!result.ok) {
    return <p className={styles.error}>{result.message}</p>;
  }

  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title={result.data.client.name}
        subtitle={result.data.client.status}
      />
      <div className={styles.card}>
        <p className={styles.muted}>Notes</p>
        <p>{result.data.client.notes || "—"}</p>
      </div>
      <div className={styles.card}>
        <h2 className={styles.subtitle}>Contacts</h2>
        {result.data.contacts.length === 0 ? (
          <p className={styles.muted}>No contacts.</p>
        ) : (
          <ul>
            {result.data.contacts.map((contact) => (
              <li key={contact.id}>
                {contact.name}
                {contact.email ? ` · ${contact.email}` : ""}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
