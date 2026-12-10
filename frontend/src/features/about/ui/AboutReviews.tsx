import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { aboutReviewsContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutReviews.module.css";

export function AboutReviews() {
  const hasQuotes = aboutReviewsContent.items.length > 0;

  return (
    <section
      id="about-reviews"
      className={`${shared.section} ${styles.reviews}`}
      data-about-section="A10"
      aria-labelledby="about-reviews-heading"
    >
      <div className={styles.panel} data-about-review-panel>
        <p className={shared.label}>{aboutReviewsContent.label}</p>
        <h2 id="about-reviews-heading" className={styles.heading}>
          {aboutReviewsContent.headingBefore}
          <br />
          <span className={shared.accent}>
            {aboutReviewsContent.headingAccent}
          </span>
        </h2>
        {!hasQuotes ? (
          <p className={styles.draftNote}>{aboutReviewsContent.emptyNote}</p>
        ) : null}
        <WaveRevealButton href={aboutReviewsContent.ctaHref} geometry="aboutBtn">
          {aboutReviewsContent.ctaLabel}
          <span className={shared.btnIcon} aria-hidden="true">
            →
          </span>
        </WaveRevealButton>
      </div>
    </section>
  );
}
