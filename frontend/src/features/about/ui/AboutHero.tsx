import Image from "next/image";

import { aboutHeroContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutHero.module.css";

export function AboutHero() {
  return (
    <section
      id="about-hero"
      className={styles.hero}
      data-about-section="F01"
      aria-labelledby="about-hero-heading"
    >
      <div className={styles.frame} data-about-hero-frame>
        <div className={styles.photo} data-about-hero-media>
          <Image
            className={styles.photoImage}
            src={aboutHeroContent.imageSrc}
            alt={aboutHeroContent.imageAlt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 1315px"
            data-parallax-inner
          />
          <div className={styles.photoShade} aria-hidden="true" />
        </div>
        <div className={styles.overlay}>
          <p className={styles.eyebrow} data-about-hero-eyebrow>
            {aboutHeroContent.eyebrow}
          </p>
          <h1 id="about-hero-heading" className={styles.heading} data-about-hero-heading>
            <span className={shared.mask}>
              <span className={shared.maskLine} data-reveal-line>
                {aboutHeroContent.headingLine1}
              </span>
            </span>
            <span className={shared.mask}>
              <span className={shared.maskLine} data-reveal-line>
                {aboutHeroContent.headingLine2Before}
                <span className={styles.accentPhrase}>
                  {aboutHeroContent.headingLine2Accent}
                </span>
              </span>
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
