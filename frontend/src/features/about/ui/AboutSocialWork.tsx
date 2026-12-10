"use client";

import Image from "next/image";
import { useRef } from "react";

import {
  aboutGalleryContent,
  aboutMetricsContent,
  aboutSocialContent,
} from "../model/aboutContent";
import { useAboutSocialWorkMotion } from "../hooks/useAboutSocialWorkMotion";
import {
  AboutAction,
  AboutActionArrowIcon,
} from "./AboutAction";
import styles from "./AboutSocialWork.module.css";

function GallerySet({ clone = false }: { clone?: boolean }) {
  return (
    <div className={styles.gallerySet} aria-hidden={clone ? true : undefined}>
      {aboutGalleryContent.slots.map((slot) => (
        <figure
          key={`${clone ? "c" : "g"}-${slot.id}`}
          className={`${styles.shot} ${styles[slot.aspect]}`}
        >
          <Image
            className={styles.photo}
            src={slot.src}
            alt={clone ? "" : slot.alt}
            fill
            sizes={
              slot.aspect === "portrait"
                ? "255px"
                : slot.aspect === "wide"
                  ? "510px"
                  : "454px"
            }
            unoptimized
            style={{ objectPosition: slot.position }}
          />
        </figure>
      ))}
    </div>
  );
}

function StatsSet({ clone = false }: { clone?: boolean }) {
  return (
    <ul className={styles.statsSet} aria-hidden={clone ? true : undefined}>
      {aboutMetricsContent.items.map((item) => (
        <li key={`${clone ? "c" : "s"}-${item.label}`} className={styles.stat}>
          <span className={styles.statLabel}>{item.label}</span>
          <span className={styles.statValue}>{item.value}</span>
        </li>
      ))}
    </ul>
  );
}

/** F06–F07: social row + looping stats + draggable photo rail on one dark field. */
export function AboutSocialWork() {
  const rootRef = useRef<HTMLElement | null>(null);
  useAboutSocialWorkMotion(rootRef);

  return (
    <section
      ref={rootRef}
      id="about-social-work"
      className={styles.section}
      data-about-section="F06"
      aria-labelledby="about-social-heading"
    >
      <div className={styles.glow} aria-hidden="true" />
      <svg className={styles.rings} viewBox="0 0 480 480" aria-hidden="true">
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
      <div className={styles.socialRow}>
        <h2 id="about-social-heading" className={styles.socialHeading} data-about-reveal>
          {aboutSocialContent.heading}
        </h2>
        {aboutSocialContent.href ? (
          <AboutAction
            href={aboutSocialContent.href}
            icon={<AboutActionArrowIcon />}
          >
            {aboutSocialContent.ctaLabel}
          </AboutAction>
        ) : null}
      </div>

      <div className={styles.statsWindow} data-about-stats-window>
        <div className={styles.statsTrack} data-about-stats-track>
          <StatsSet />
          <StatsSet clone />
        </div>
      </div>
      <div className={styles.statsControls}>
        <button type="button" className={styles.pause} data-about-stats-pause>
          Pause stats motion
        </button>
      </div>

      <div
        className={styles.galleryWindow}
        data-about-drag-rail="gallery"
        data-about-gallery-window
        tabIndex={0}
        role="region"
        aria-label="Explore our work images"
      >
        <div className={styles.galleryTrack} data-about-gallery-track>
          <GallerySet />
          <GallerySet clone />
        </div>
      </div>
    </section>
  );
}
