import type { PublishedFaq } from "../server/publishedFaqs";
import styles from "./FaqSection.module.css";

type FaqSectionProps = {
  items: readonly PublishedFaq[];
};

export function FaqSection({ items }: FaqSectionProps) {
  return (
    <section id="faq" className={styles.section} data-reveal-section>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>The questions people ask us.</h2>
        </div>
        <div className={styles.list}>
          {items.map((faq) => (
            <details key={faq.id} className={styles.item} name="faq">
              <summary>
                <span>{faq.question}</span>
                <span className={styles.symbol} aria-hidden="true">
                  <span className={styles.symbolOpen}>+</span>
                  <span className={styles.symbolClose}>–</span>
                </span>
              </summary>
              <p className={styles.answer}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
