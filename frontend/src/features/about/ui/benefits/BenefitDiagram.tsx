import styles from "./BenefitDiagram.module.css";

type DiagramKind = "layers" | "message" | "location" | "code" | "growth";

type BenefitDiagramProps = {
  kind: DiagramKind;
  tone: "accent" | "light" | "dark";
};

export function BenefitDiagram({ kind, tone }: BenefitDiagramProps) {
  const stroke = tone === "accent" ? "rgba(15,19,34,0.35)" : "currentColor";
  const accent = "var(--about-accent, #9cc41c)";

  return (
    <svg
      className={styles.svg}
      viewBox="0 0 260 280"
      aria-hidden="true"
      data-benefit-diagram={kind}
    >
      {kind === "layers" ? (
        <>
          <g data-part="layers">
            <rect x="48" y="52" width="150" height="36" rx="8" fill="none" stroke={stroke} />
            <rect x="58" y="98" width="150" height="36" rx="8" fill="none" stroke={stroke} />
            <rect x="68" y="144" width="150" height="36" rx="8" fill="none" stroke={stroke} />
            <line x1="30" y1="210" x2="230" y2="210" stroke={stroke} strokeDasharray="3 7" />
            <circle cx="130" cy="210" r="5" fill={accent} data-part="dot" />
          </g>
          <circle className={styles.iconDisk} cx="42" cy="42" r="22" />
          <path
            d="M34 42h16M38 36h8M38 48h8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </>
      ) : null}
      {kind === "message" ? (
        <>
          <rect x="70" y="70" width="110" height="78" rx="22" fill="none" stroke={stroke} />
          <rect x="95" y="95" width="110" height="78" rx="22" fill="none" stroke={stroke} />
          <line x1="40" y1="210" x2="220" y2="210" stroke={accent} strokeDasharray="3 7" />
          <circle cx="130" cy="210" r="5" fill={accent} data-part="dot" />
          <circle className={styles.iconDisk} cx="42" cy="42" r="22" />
          <path
            d="M32 40h20v12l-5-4H32z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </>
      ) : null}
      {kind === "location" ? (
        <>
          <rect x="90" y="58" width="70" height="48" rx="18" fill="none" stroke={stroke} />
          <rect x="48" y="120" width="70" height="48" rx="18" fill="none" stroke={stroke} />
          <rect x="132" y="120" width="70" height="48" rx="18" fill="none" stroke={stroke} />
          <path d="M125 106v54M83 144h84" stroke={stroke} strokeDasharray="3 7" />
          <circle cx="125" cy="200" r="5" fill={accent} data-part="dot" />
          <circle className={styles.iconDisk} cx="42" cy="42" r="22" />
          <path
            d="M42 30c-6 0-10 4.5-10 10 0 8 10 18 10 18s10-10 10-18c0-5.5-4-10-10-10zm0 13.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"
            fill="currentColor"
          />
        </>
      ) : null}
      {kind === "code" ? (
        <>
          <path
            d="M70 90h90a20 20 0 0 1 20 20v50a20 20 0 0 1-20 20H90"
            fill="none"
            stroke={stroke}
          />
          <path d="M55 120h40M55 145h70" stroke={stroke} strokeDasharray="3 7" />
          <circle cx="170" cy="200" r="5" fill={accent} data-part="dot" />
          <circle className={styles.iconDisk} cx="42" cy="42" r="22" />
          <path
            d="M34 36 28 42l6 6M50 36l6 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      ) : null}
      {kind === "growth" ? (
        <>
          <path
            d="M40 200 95 150 130 170 200 90"
            fill="none"
            stroke={stroke}
            strokeWidth="1.4"
          />
          <line x1="40" y1="210" x2="220" y2="210" stroke={stroke} />
          <circle cx="200" cy="90" r="5" fill={accent} data-part="dot" />
          <circle className={styles.iconDisk} cx="42" cy="42" r="22" />
          <path
            d="M42 52V32m0 0 8 8M42 32l-8 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      ) : null}
    </svg>
  );
}
