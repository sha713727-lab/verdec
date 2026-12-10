"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "@/features/adminShell/ui/AdminShell.module.css";

const items = [
  { href: "/admin/finance", label: "Overview" },
  { href: "/admin/finance/income", label: "Income" },
  { href: "/admin/finance/expenses", label: "Expenses" },
  { href: "/admin/finance/salaries", label: "Salaries" },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === "/admin/finance") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function FinanceSubnav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Finance sections" className={styles.card}>
      <ul
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={
                isActive(pathname, item.href)
                  ? styles.button
                  : `${styles.button} ${styles.buttonGhost}`
              }
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
