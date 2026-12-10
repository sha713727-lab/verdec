import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type ReportSummary = {
  clientsActive: number;
  projectsActive: number;
  leadsOpen: number;
  invoicesByCurrency: Array<{
    currency: string;
    issued_total_minor: string;
    paid_total_minor: string;
  }>;
  note: string;
};

export default async function AdminReportsPage() {
  const result = await backendJson<ReportSummary>(
    "/api/v1/admin/reports/summary",
  );

  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Reports"
        subtitle="Scoped aggregates — no fake multi-currency consolidation"
      />
      {!result.ok ? (
        <p className={styles.error}>{result.message}</p>
      ) : (
        <>
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.muted}>Clients</div>
              <p className={styles.kpiValue}>{result.data.clientsActive}</p>
            </div>
            <div className={styles.card}>
              <div className={styles.muted}>Projects</div>
              <p className={styles.kpiValue}>{result.data.projectsActive}</p>
            </div>
            <div className={styles.card}>
              <div className={styles.muted}>Open leads</div>
              <p className={styles.kpiValue}>{result.data.leadsOpen}</p>
            </div>
          </div>
          <div className={styles.card}>
            <h2 className={styles.subtitle}>Invoices by currency</h2>
            {result.data.invoicesByCurrency.length === 0 ? (
              <p className={styles.muted}>No invoice totals.</p>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Currency</th>
                    <th>Issued (minor)</th>
                    <th>Paid (minor)</th>
                  </tr>
                </thead>
                <tbody>
                  {result.data.invoicesByCurrency.map((row) => (
                    <tr key={row.currency}>
                      <td>{row.currency}</td>
                      <td>{row.issued_total_minor}</td>
                      <td>{row.paid_total_minor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <p className={styles.muted}>{result.data.note}</p>
          </div>
        </>
      )}
    </div>
  );
}
