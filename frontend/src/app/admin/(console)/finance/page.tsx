import { formatMinor } from "@/features/adminFinance/model/formatMoney";
import { AdminPageHeader } from "@/features/adminShell/ui/AdminPageHeader";
import styles from "@/features/adminShell/ui/AdminShell.module.css";
import { backendJson } from "@/shared/server/backendFetch";

/** Admin Backend reads are request-time. */
export const instant = false;

type PageProps = {
  searchParams: Promise<{ year?: string; month?: string; brandId?: string }>;
};

export default async function AdminFinanceOverviewPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;
  const year = params.year?.trim() || "";
  const month = params.month?.trim() || "";
  const brandId = params.brandId?.trim() || "";
  const query = new URLSearchParams();
  if (year) query.set("year", year);
  if (month) query.set("month", month);
  if (brandId) query.set("brandId", brandId);
  const qs = query.toString() ? `?${query.toString()}` : "";

  const [overview, brands] = await Promise.all([
    backendJson<{
      currency: string;
      totals: {
        incomeMinor: number;
        expensesExcludingSalariesMinor: number;
        salariesMinor: number;
        netSurplusMinor: number;
      };
      brands: Array<{
        brandId: string | null;
        brandName: string;
        incomeMinor: number;
        expensesExcludingSalariesMinor: number;
        salariesMinor: number;
        netSurplusMinor: number;
      }>;
      excludedCurrencies: string[];
    }>(`/api/v1/admin/finance/overview${qs}`),
    backendJson<{ items: Array<{ id: string; name: string }> }>(
      "/api/v1/admin/brands",
    ),
  ]);

  return (
    <div className={styles.stack}>
      <AdminPageHeader
        title="Finance"
        subtitle="Internal corporate financial monitoring"
      />
      <form method="get" className={styles.card}>
        <label>
          Year <input name="year" defaultValue={year} placeholder="YYYY" />
        </label>{" "}
        <label>
          Month <input name="month" defaultValue={month} placeholder="1-12" />
        </label>{" "}
        <label>
          Brand{" "}
          <select name="brandId" defaultValue={brandId}>
            <option value="">All brands</option>
            {(brands.ok ? brands.data.items : []).map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>{" "}
        <button type="submit" className={styles.button}>
          Apply
        </button>
      </form>
      {!overview.ok ? (
        <p className={styles.error}>{overview.message}</p>
      ) : (
        <>
          <section className={styles.card}>
            <h2 className={styles.subtitle}>
              {overview.data.currency} totals
            </h2>
            <p>
              Total income:{" "}
              {formatMinor(
                overview.data.totals.incomeMinor,
                overview.data.currency,
              )}
            </p>
            <p>
              Total expenses (excl. salaries):{" "}
              {formatMinor(
                overview.data.totals.expensesExcludingSalariesMinor,
                overview.data.currency,
              )}
            </p>
            <p>
              Total salaries:{" "}
              {formatMinor(
                overview.data.totals.salariesMinor,
                overview.data.currency,
              )}
            </p>
            <p>
              Net cash{" "}
              {overview.data.totals.netSurplusMinor >= 0
                ? "surplus"
                : "deficit"}
              :{" "}
              {formatMinor(
                Math.abs(overview.data.totals.netSurplusMinor),
                overview.data.currency,
              )}
            </p>
            {overview.data.excludedCurrencies.length > 0 ? (
              <p className={styles.muted}>
                Other currencies present (not combined):{" "}
                {overview.data.excludedCurrencies.join(", ")}
              </p>
            ) : null}
          </section>
          <section className={styles.card}>
            <h2 className={styles.subtitle}>Brand performance</h2>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Brand</th>
                  <th>Income</th>
                  <th>Expenses</th>
                  <th>Salaries</th>
                  <th>Net</th>
                </tr>
              </thead>
              <tbody>
                {overview.data.brands.map((row) => (
                  <tr key={row.brandId ?? "unassigned"}>
                    <td>{row.brandName}</td>
                    <td>
                      {formatMinor(row.incomeMinor, overview.data.currency)}
                    </td>
                    <td>
                      {formatMinor(
                        row.expensesExcludingSalariesMinor,
                        overview.data.currency,
                      )}
                    </td>
                    <td>
                      {formatMinor(row.salariesMinor, overview.data.currency)}
                    </td>
                    <td>
                      {row.netSurplusMinor >= 0 ? "Surplus" : "Deficit"}{" "}
                      {formatMinor(
                        Math.abs(row.netSurplusMinor),
                        overview.data.currency,
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
}
