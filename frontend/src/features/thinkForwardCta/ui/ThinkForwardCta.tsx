"use client";

import { useId, useRef } from "react";

import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { useThinkForwardGlitch } from "../hooks/useThinkForwardGlitch";
import { thinkForwardCopy } from "../model/thinkForwardCopy";
import styles from "./ThinkForwardCta.module.css";

type ThinkForwardCtaProps = {
  id?: string | undefined;
};

export function ThinkForwardCta({ id = "conversation" }: ThinkForwardCtaProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const [lineOne, lineTwo] = thinkForwardCopy.headingLines;

  useThinkForwardGlitch(rootRef);

  return (
    <section
      ref={rootRef}
      id={id}
      className={styles.root}
      aria-labelledby={titleId}
    >
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{thinkForwardCopy.eyebrow}</p>
        <h2 id={titleId} className={styles.title}>
          <span className={`${styles.line} ${styles.first}`}>{lineOne}</span>
          <span
            className={`${styles.line} ${styles.second}`}
            data-tf-glitch
            data-text={lineTwo}
          >
            {lineTwo}
          </span>
        </h2>
      </div>
      <div className={styles.side}>
        <p className={styles.body}>{thinkForwardCopy.body}</p>
        <WaveRevealButton
          href={thinkForwardCopy.ctaHref}
          geometry="button"
          className={styles.cta}
        >
          {thinkForwardCopy.ctaLabel}
        </WaveRevealButton>
      </div>
    </section>
  );
}
