"use client";

import { useRef } from "react";

import { aboutBenefitsContent } from "../model/aboutContent";
import { useAboutBenefitsMotion } from "../hooks/useAboutBenefitsMotion";
import { BenefitDiagram } from "./benefits/BenefitDiagram";
import { TiltedLabel } from "./TiltedLabel";
import styles from "./AboutBenefits.module.css";

const surfaceClass = {
  accent: styles.accent,
  light: styles.light,
  dark: styles.dark,
} as const;

export function AboutBenefits() {
  const rootRef = useRef<HTMLElement | null>(null);
  useAboutBenefitsMotion(rootRef);

  return (
    <section
      ref={rootRef}
      id="about-benefits"
      className={styles.benefits}
      data-about-section="F04"
      aria-labelledby="about-benefits-heading"
    >
      <div className={styles.atmosphere} aria-hidden="true" data-about-benefits-glow />
      <div className={styles.inner}>
        <div className={styles.header}>
          <TiltedLabel>{aboutBenefitsContent.label}</TiltedLabel>
          <h2 id="about-benefits-heading" className={styles.heading} data-about-reveal>
            <span>{aboutBenefitsContent.headingLine1}</span>
            <span>
              {aboutBenefitsContent.headingLine2Before}
              <span className={styles.accentWord}>
                {aboutBenefitsContent.headingLine2Accent}
              </span>
            </span>
            <span>{aboutBenefitsContent.headingLine3}</span>
          </h2>
        </div>
        <ul className={styles.grid} data-about-benefits-grid>
          {aboutBenefitsContent.items.map((item) => (
            <li
              key={item.id}
              className={`${styles.card} ${surfaceClass[item.surface]}`}
              data-about-benefit
            >
              <BenefitDiagram kind={item.diagram} tone={item.surface} />
              <div className={styles.copy}>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.body}>{item.copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
