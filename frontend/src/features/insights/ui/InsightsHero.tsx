import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { insightsHeroCopy } from "../model/insightsPageCopy";
import styles from "./InsightsHero.module.css";

export function InsightsHero() {
  const [lineOne, lineTwo, lineThree] = insightsHeroCopy.lines;
  return (
    <section
      id="insights-top"
      className={`vi-dark ${styles.hero}`}
      aria-labelledby="insights-title"
    >
      <div className={styles.inner}>
        <div className={styles.art} aria-hidden="true" />
        <div className={styles.rail}>
          <p>{insightsHeroCopy.eyebrow}</p>
          <p>{insightsHeroCopy.rightLabel}</p>
        </div>
        <h1 id="insights-title" className={styles.title}>
          <span className={styles.line}>{lineOne}</span>{" "}
          <span className={`${styles.line} ${styles.offset}`}>{lineTwo}</span>{" "}
          <span className={styles.line}>{lineThree}</span>
        </h1>
        <div className={styles.tail}>
          <div className={styles.pitch}>
            <p className={styles.supporting}>{insightsHeroCopy.supporting}</p>
            <WaveRevealButton
              href={insightsHeroCopy.ctaHref}
              geometry="button"
              className={styles.cta}
            >
              {insightsHeroCopy.ctaLabel.replace(/\s*→\s*$/, "")}
            </WaveRevealButton>
          </div>
          <p className={styles.department}>{insightsHeroCopy.departmentLine}</p>
        </div>
      </div>
      <ul className={styles.strip} aria-label="About these notes">
        {insightsHeroCopy.strip.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
