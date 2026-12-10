import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type DashboardResponse = {
  kpis: {
    brandsActive: number;
    clientsActive: number;
    projectsActive: number;
    leadsOpen: number;
    insightsPublished: number;
    openInvoicesByCurrency: Array<{
      currency: string;
      total_minor: string;
    }>;
  };
};

export default async function AdminOverviewPage() {
  const result = await backendJson<DashboardResponse>(
    "/api/v1/admin/dashboard",
  );

  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Overview"
        subtitle="Live counts from authorized brand scope"
      />
      {!result.ok ? (
        <p className={styles.error}>{result.message}</p>
      ) : (
        <>
          <div className={styles.grid}>
            <Kpi label="Brands" value={result.data.kpis.brandsActive} />
            <Kpi label="Clients" value={result.data.kpis.clientsActive} />
            <Kpi label="Projects" value={result.data.kpis.projectsActive} />
            <Kpi label="Open leads" value={result.data.kpis.leadsOpen} />
            <Kpi
              label="Published insights"
              value={result.data.kpis.insightsPublished}
            />
          </div>
          <section className={styles.card}>
            <h2 className={styles.subtitle}>Open invoices by currency</h2>
            {result.data.kpis.openInvoicesByCurrency.length === 0 ? (
              <p className={styles.muted}>No open invoices.</p>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Currency</th>
                    <th>Total (minor units)</th>
                  </tr>
                </thead>
                <tbody>
                  {result.data.kpis.openInvoicesByCurrency.map((row) => (
                    <tr key={row.currency}>
                      <td>{row.currency}</td>
                      <td>{row.total_minor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: number }) {
  return (
    <div className={styles.card}>
      <div className={styles.muted}>{label}</div>
      <p className={styles.kpiValue}>{value}</p>
    </div>
  );
}
