import styles from "./CurvedUnderline.module.css";

type CurvedUnderlineProps = {
  active?: boolean;
};

export function CurvedUnderline({ active = false }: CurvedUnderlineProps) {
  return (
    <svg
      className={`${styles.underline} ${active ? styles.active : ""}`}
      viewBox="0 0 100 8"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className={styles.path}
        d="M2 6 Q50 1 98 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        pathLength="1"
      />
    </svg>
  );
}
