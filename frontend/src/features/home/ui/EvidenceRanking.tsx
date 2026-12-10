import type { MutableRefObject, RefObject } from "react";

import { evidenceStoryContent } from "../model/vordechContent";
import styles from "./EvidenceRanking.module.css";

type EvidenceRankingProps = {
  fillRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  rankingRef: RefObject<HTMLDivElement | null>;
  className: string;
};

export function EvidenceRanking({
  fillRefs,
  rankingRef,
  className,
}: EvidenceRankingProps) {
  const { ranking } = evidenceStoryContent;
  const rootClass = `${styles.ranking} ${className}`;

  return (
    <div ref={rankingRef} className={rootClass} data-evidence-ranking>
      <h3 className={styles.title}>{ranking.title}</h3>
      <p className={styles.eyebrow}>{ranking.subtitle}</p>
      <div className={styles.rows} role="list">
        {ranking.rows.map((row, index) => (
          <div
            key={row.id}
            role="listitem"
            className={styles.row}
            {...(row.highlight ? { "data-highlight": "true" } : {})}
          >
            <span className={styles.label}>{row.label}</span>
            <div className={styles.track} aria-hidden="true">
              <div
                className={styles.fill}
                ref={(el) => {
                  fillRefs.current[index] = el;
                }}
                style={{
                  width: `${(100 * row.value) / ranking.max}%`,
                  background: row.color,
                }}
              />
            </div>
            <span className={styles.value}>{row.value.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
