"use client";

import Image from "next/image";

import { aboutWorkIntroContent } from "../model/aboutContent";
import type { PortfolioSlot } from "../model/portfolioSlots";
import {
  AboutAction,
  AboutActionSparkIcon,
} from "./AboutAction";
import { TiltedLabel } from "./TiltedLabel";
import styles from "./AboutWork.module.css";

const shapeClass = {
  circle: styles.shapeCircle,
  square: styles.shapeSquare,
  hexagon: styles.shapeHexagon,
  diamond: styles.shapeDiamond,
  pentagon: styles.shapePentagon,
} as const;

type AboutWorkProps = {
  slots: readonly PortfolioSlot[];
};

export function AboutWork({ slots }: AboutWorkProps) {
  return (
    <section
      id="about-work"
      className={styles.section}
      data-about-section="F08"
      aria-labelledby="about-work-heading"
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <TiltedLabel>{aboutWorkIntroContent.label}</TiltedLabel>
            <h2 id="about-work-heading" className={styles.title}>
              {aboutWorkIntroContent.headingLine1}
              <br />
              <span className={styles.accent}>
                {aboutWorkIntroContent.headingLine2}
              </span>
            </h2>
          </div>
          <AboutAction
            href={aboutWorkIntroContent.ctaHref}
            icon={<AboutActionSparkIcon />}
            className={styles.cta ?? ""}
          >
            {aboutWorkIntroContent.ctaLabel}
          </AboutAction>
        </div>
        <ul className={styles.row} aria-label="Connected brands">
          {slots.map((slot) => (
            <li key={slot.id} className={styles.item}>
              <a
                className={`${styles.tile} ${shapeClass[slot.shape]}`}
                href={slot.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${slot.name} (opens in a new tab)`}
                data-portfolio-tile
              >
                <span className={styles.shape} aria-hidden="true" />
                <span className={styles.logo} aria-hidden="true">
                  <Image
                    className={styles.color}
                    src={slot.logo}
                    alt=""
                    width={slot.logoWidth}
                    height={slot.logoHeight}
                    unoptimized
                  />
                  <Image
                    className={styles.white}
                    src={slot.hoverLogo}
                    alt=""
                    width={slot.logoWidth}
                    height={slot.logoHeight}
                    unoptimized
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
