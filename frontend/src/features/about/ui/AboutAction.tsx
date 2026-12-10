import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./AboutAction.module.css";

type AboutActionProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  icon: ReactNode;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  className?: string;
};

/** V2 locked CTA: 12px rect, label left, translucent icon disc right. */
export function AboutAction({
  href,
  onClick,
  children,
  icon,
  ariaLabel,
  ariaExpanded,
  className = "",
}: AboutActionProps) {
  const classNames = `${styles.action} ${className}`.trim();

  if (href) {
    return (
      <Link
        href={href}
        className={classNames}
        aria-label={ariaLabel}
        data-about-action
      >
        <span className={styles.label}>{children}</span>
        <span className={styles.disc} aria-hidden="true">
          {icon}
        </span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classNames}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      data-about-action
    >
      <span className={styles.label}>{children}</span>
      <span className={styles.disc} aria-hidden="true">
        {icon}
      </span>
    </button>
  );
}

export function AboutActionArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden="true">
      <path
        d="M4 12 12 4M6 4h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AboutActionSparkIcon() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden="true">
      <path
        d="M8 2.5 9.2 6.8 13.5 8 9.2 9.2 8 13.5 6.8 9.2 2.5 8l4.3-1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
