"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  adminNavItems,
  isAdminNavActive,
} from "@/features/adminShell/model/adminNav";

import styles from "./AdminShell.module.css";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>Verdechgroup</div>
      <nav className={styles.nav} aria-label="Admin">
        {adminNavItems.map((item) => {
          const active = isAdminNavActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
