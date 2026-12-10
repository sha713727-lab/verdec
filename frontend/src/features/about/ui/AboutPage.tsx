"use client";

import { useEffect, useRef } from "react";

import type { PortfolioSlot } from "../model/portfolioSlots";
import { useAboutMotion } from "../hooks/useAboutMotion";
import { AboutBackToTop } from "./AboutBackToTop";
import { AboutBenefits } from "./AboutBenefits";
import { AboutContact } from "./AboutContact";
import { AboutCursor } from "./AboutCursor";
import { AboutEntryLoader } from "./AboutEntryLoader";
import { AboutHero } from "./AboutHero";
import { AboutPeople } from "./AboutPeople";
import { AboutReviews } from "./AboutReviews";
import { AboutSocialWork } from "./AboutSocialWork";
import { AboutStory } from "./AboutStory";
import { AboutValues } from "./AboutValues";
import { AboutWork } from "./AboutWork";
import styles from "./AboutPage.module.css";

type AboutPageProps = {
  portfolioSlots: readonly PortfolioSlot[];
};

export function AboutPage({ portfolioSlots }: AboutPageProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  useAboutMotion(rootRef, progressRef);

  useEffect(() => {
    if (window.location.hash) {
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <main ref={rootRef} className={`${styles.page} verdec-about`}>
      <AboutEntryLoader />
      <AboutCursor />
      <div ref={progressRef} className={styles.progress} aria-hidden="true" />
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutPeople />
      <AboutBenefits />
      <AboutSocialWork />
      <AboutWork slots={portfolioSlots} />
      <AboutReviews />
      <AboutContact />
      <AboutBackToTop />
    </main>
  );
}
