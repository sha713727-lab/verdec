import { statusRows } from "../model/vordechContent";
import styles from "./StatusExamples.module.css";

function StatusIcon({ state }: { state: (typeof statusRows)[number]["state"] }) {
  const limeCount = state === "connected" ? 3 : state === "separate" ? 2 : 0;
  return (
    <div className={styles.icon} aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className={`${styles.bar} ${index < limeCount ? styles.lime : ""}`}
        />
      ))}
    </div>
  );
}

export function StatusExamples() {
  return (
    <section className={styles.section} data-reveal-section>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>A clearer way to move forward.</h2>
        </div>
        {statusRows.map((row) => (
          <article
            key={row.label}
            className={`${styles.row} ${row.state === "unclear" ? styles.unclear : ""}`}
            data-reveal-item
          >
            <StatusIcon state={row.state} />
            <div>
              <p
                className={`${styles.meta} ${row.state === "unclear" ? styles.crit : ""}`}
              >
                {row.label}
              </p>
              <p className={styles.text}>{row.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
