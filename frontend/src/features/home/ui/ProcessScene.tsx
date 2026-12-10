import { processContent } from "../model/vordechContent";
import styles from "./ProcessScene.module.css";
import shared from "./storyShared.module.css";

export function ProcessScene() {
  return (
    <section
      id="how-we-work"
      className={`${shared.stage} ${styles.scene}`}
      data-scene="process"
      aria-label="How we work"
    >
      <div className={shared.stageInner} data-stage-shift>
        <h2 className={shared.storyHeading}>{processContent.heading}</h2>
        <div className={styles.dashboard} data-dashboard aria-hidden="true">
          <div className={styles.panel}>
            <svg
              className={styles.panelSvg}
              viewBox="0 0 400 220"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M70 160 A90 90 0 1 1 330 160"
                fill="none"
                stroke="var(--line-strong)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M70 160 A90 90 0 1 1 280 80"
                fill="none"
                stroke="var(--signal)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <text
                x="200"
                y="120"
                textAnchor="middle"
                fill="currentColor"
                fontFamily="var(--font-mono), monospace"
                fontSize="36"
                fontWeight="600"
              >
                03
              </text>
            </svg>
          </div>
          <div className={styles.panel}>
            <svg
              className={styles.panelSvg}
              viewBox="0 0 400 220"
              preserveAspectRatio="xMidYMid meet"
            >
              <path
                d="M30 170 L100 140 L170 150 L240 100 L310 80 L370 50"
                fill="none"
                stroke="var(--signal)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M30 170 L100 140 L170 150 L240 100 L310 80 L370 50 L370 190 L30 190 Z"
                fill="color-mix(in srgb, var(--signal) 18%, transparent)"
              />
            </svg>
          </div>
        </div>
        <div className={styles.cards}>
          {processContent.steps.map((step) => (
            <article key={step.number} className={styles.card} data-process-card>
              <p className={styles.number}>{step.number}</p>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
