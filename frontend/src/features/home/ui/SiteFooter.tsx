import Link from "next/link";

import { BrandLogo } from "@/shared/ui/BrandLogo";
import { CurvedUnderline } from "@/shared/ui/CurvedUnderline";

import { footerContent } from "../model/vordechContent";
import { CopyrightYear } from "./CopyrightYear";
import { FooterDiscussCta } from "./FooterDiscussCta";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.card}>
        <p className={styles.equation}>
          <span>{footerContent.equationLeft}</span>
          <span className={styles.plus}>+</span>
          <span>
            {footerContent.equationRight.replace(/\.$/, "")}
            <span className={styles.period}>.</span>
          </span>
        </p>
        <div className={styles.brandRow}>
          <div className={styles.brand}>
            <BrandLogo className={styles.brandLogo} sizes="220px" />
          </div>
          <p className={styles.claim}>{footerContent.claim}</p>
        </div>
        <div className={styles.columns}>
          {footerContent.columns.map((column) => (
            <div key={column.label}>
              <p className={styles.columnLabel}>{column.label}</p>
              <ul className={styles.columnLinks}>
                {column.links.map((link) => (
                  <li key={`${column.label}-${link.href}-${link.label}`}>
                    <Link href={link.href}>
                      {link.label}
                      <CurvedUnderline />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.copyright}>
          © <CopyrightYear /> Verdechgroup. All rights reserved.
        </p>
        <div className={styles.floatingCta}>
          <FooterDiscussCta />
        </div>
        <svg
          className={styles.connector}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M62 40 C80 48,92 58,96 78"
            fill="none"
            stroke="var(--signal)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            opacity="0.85"
          />
        </svg>
        <span className={styles.connectorDot} aria-hidden="true" />
      </div>
    </footer>
  );
}
