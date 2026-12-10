"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./SiteFooter.module.css";

const LEGAL_LINKS = [
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/privacy-policy", label: "Privacy Policy" },
] as const;

export function FooterLegalNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.legalNav} aria-label="Legal">
      {LEGAL_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
