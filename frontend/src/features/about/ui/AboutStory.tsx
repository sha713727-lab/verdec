import Image from "next/image";

import { aboutStoryContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutStory.module.css";
import { TiltedLabel } from "./TiltedLabel";

export function AboutStory() {
  return (
    <section
      id="about-story"
      className={`${shared.section} ${styles.story}`}
      data-about-section="F02"
      aria-labelledby="about-story-heading"
    >
      <div className={styles.glow} aria-hidden="true" />
      <svg
        className={styles.rings}
        viewBox="0 0 480 480"
        aria-hidden="true"
        data-about-story-rings
      >
        {[72, 120, 168, 216, 264].map((r) => (
          <circle
            key={r}
            cx="240"
            cy="240"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
      <div className={styles.shell}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <TiltedLabel>{aboutStoryContent.label}</TiltedLabel>
            <h2 id="about-story-heading" className={styles.heading} data-about-reveal>
              <span className={shared.mask}>
                <span className={shared.maskLine} data-reveal-line>
                  {aboutStoryContent.headingLine1}
                </span>
              </span>
              <span className={shared.mask}>
                <span className={shared.maskLine} data-reveal-line>
                  {aboutStoryContent.headingLine2}
                </span>
              </span>
            </h2>
          </div>
          <div className={styles.right}>
            <p className={styles.lead} data-about-reveal>
              {aboutStoryContent.lead}
            </p>
            <p className={styles.body} data-about-reveal>
              {aboutStoryContent.body}
            </p>
          </div>
        </div>
        <figure className={styles.media} data-about-reveal data-motion="parallax">
          <div className={styles.mediaFrame}>
            <Image
              className={styles.mediaImage}
              src={aboutStoryContent.imageSrc}
              alt={aboutStoryContent.imageAlt}
              width={1600}
              height={900}
              sizes="(max-width: 900px) 100vw, 90vw"
              data-parallax-inner
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
