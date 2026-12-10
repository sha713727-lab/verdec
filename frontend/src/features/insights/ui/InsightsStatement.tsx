import { statementCopy } from "../model/insightsPageCopy";
import styles from "./InsightsStatement.module.css";
import { SectionCaption } from "./SectionCaption";

export function InsightsStatement() {
  const [lineOne, lineTwo, lineThree] = statementCopy.headingLines;
  const accentWords = (lineThree ?? "").split(" ");

  return (
    <section
      id="thinking"
      className={`vi-paper ${styles.statement}`}
      aria-labelledby="thinking-title"
    >
      <SectionCaption left={statementCopy.left} right={statementCopy.right} />
      <div className={styles.grid}>
        <div className={styles.side}>
          <div className={styles.bars} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className={styles.sideCopy}>
            {statementCopy.sideLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>
        <div className={styles.main}>
          <h2 id="thinking-title" className={styles.title}>
            <span className={styles.plain}>
              <span className={styles.line}>{lineOne}</span>
              <span className={styles.line}>{lineTwo}</span>
            </span>
            <span className={`${styles.line} ${styles.accent}`}>
              {accentWords.map((word, index) => (
                <span key={word}>
                  <span className={`vi-glitch ${styles.word}`} data-text={word}>
                    {word}
                  </span>
                  {index < accentWords.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </h2>
          <p className={`${styles.body} ${styles.plain}`}>
            {statementCopy.body}
          </p>
        </div>
      </div>
    </section>
  );
}
