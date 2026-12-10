"use client";

import { useRef, type ReactNode } from "react";

import { aboutValuesContent } from "../model/aboutContent";
import { useAboutValuesMotion } from "../hooks/useAboutValuesMotion";
import { TiltedLabel } from "./TiltedLabel";
import { ValueArt01 } from "./values/ValueArt01";
import { ValueArt02 } from "./values/ValueArt02";
import { ValueArt03 } from "./values/ValueArt03";
import { ValueArt04 } from "./values/ValueArt04";
import { ValueArt05 } from "./values/ValueArt05";
import { ValueArt06 } from "./values/ValueArt06";
import styles from "./AboutValues.module.css";

const surfaceClass = {
  outline: styles.outline,
  plain: styles.plain,
  softOutline: styles.softOutline,
  dark: styles.dark,
  lime: styles.lime,
} as const;

const artById: Record<(typeof aboutValuesContent.items)[number]["id"], ReactNode> = {
  v1: <ValueArt01 />,
  v2: <ValueArt02 />,
  v3: <ValueArt03 />,
  v4: <ValueArt04 />,
  v5: <ValueArt05 />,
  v6: <ValueArt06 />,
};

export function AboutValues() {
  const rootRef = useRef<HTMLElement | null>(null);
  useAboutValuesMotion(rootRef);

  return (
    <section
      ref={rootRef}
      id="about-values"
      className={styles.values}
      data-about-section="F03"
      aria-labelledby="about-values-heading"
    >
      <div className={styles.header}>
        <TiltedLabel>{aboutValuesContent.label}</TiltedLabel>
        <h2 id="about-values-heading" className={styles.heading} data-about-reveal>
          <span>{aboutValuesContent.headingLine1}</span>
          <span>
            {aboutValuesContent.headingLine2Before}
            <span className={styles.accent}>{aboutValuesContent.headingLine2Accent}</span>
          </span>
          <span>{aboutValuesContent.headingLine3}</span>
        </h2>
      </div>
      <ul className={styles.grid} data-vd-values-grid role="list">
        {aboutValuesContent.items.map((item) => (
          <li
            key={item.id}
            className={`${styles.card} ${surfaceClass[item.surface]}`}
            data-vd-value
          >
            <div className={styles.art}>{artById[item.id]}</div>
            <div className={styles.copy}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.body}>{item.copy}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
