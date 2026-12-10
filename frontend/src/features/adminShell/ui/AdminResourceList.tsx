import Link from "next/link";

import styles from "./AdminShell.module.css";

export type AdminColumn<T> = {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
};

type AdminResourceListProps<T extends { id: string }> = {
  title: string;
  subtitle?: string;
  error?: string | null;
  emptyLabel: string;
  rows: T[];
  columns: AdminColumn<T>[];
  detailHref?: (row: T) => string;
  primaryAction?: { href: string; label: string };
};

export function AdminResourceList<T extends { id: string }>({
  title,
  subtitle,
  error,
  emptyLabel,
  rows,
  columns,
  detailHref,
  primaryAction,
}: AdminResourceListProps<T>) {
  return (
    <div className={styles.stack}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 16,
          alignItems: "flex-start",
        }}
      >
        <div>
          <h1 className={styles.title}>{title}</h1>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </div>
        {primaryAction ? (
          <Link className={styles.button} href={primaryAction.href}>
            {primaryAction.label}
          </Link>
        ) : null}
      </div>
      {error ? <p className={styles.error}>{error}</p> : null}
      <div className={styles.card}>
        {rows.length === 0 && !error ? (
          <p className={styles.muted}>{emptyLabel}</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.key}>{col.header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.key === "name" && detailHref ? (
                        <Link href={detailHref(row)}>{col.cell(row)}</Link>
                      ) : (
                        col.cell(row)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
