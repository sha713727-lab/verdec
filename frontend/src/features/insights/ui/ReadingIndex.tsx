import type { InsightRecord } from "../model/insightTypes";
import { readingRail } from "../model/insightsPageCopy";
import { INDEX_OFFSETS, INDEX_SPANS } from "../model/insightsRecords";
import { InsightCard } from "./InsightCard";
import styles from "./ReadingIndex.module.css";
import { SectionCaption } from "./SectionCaption";

type ReadingIndexProps = {
  cards: InsightRecord[];
};

export function ReadingIndex({ cards }: ReadingIndexProps) {
  const [firstLine, secondLine] = readingRail.headingLines;

  return (
    <section
      id="reading-index"
      className={`vi-dark ${styles.index}`}
      aria-labelledby="reading-index-title"
    >
      <SectionCaption left={readingRail.left} right={readingRail.right} />
      <h2 id="reading-index-title" className={styles.title}>
        <span className={styles.line}>{firstLine}</span>
        <span
          className={`vi-glitch ${styles.line} ${styles.accent}`}
          data-text={secondLine}
        >
          {secondLine}
        </span>
      </h2>
      <ol className={styles.grid} role="list">
        {cards.map((record, index) => (
          <InsightCard
            key={record.id}
            record={record}
            span={INDEX_SPANS[index] ?? 12}
            offsetTop={INDEX_OFFSETS[index] ?? 0}
          />
        ))}
      </ol>
      <p className={styles.note}>{readingRail.note}</p>
    </section>
  );
}
