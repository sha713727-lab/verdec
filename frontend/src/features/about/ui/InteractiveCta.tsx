"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { useDepartmentPhysics } from "../hooks/useDepartmentPhysics";
import { useInteractiveCtaReveal } from "../hooks/useInteractiveCtaReveal";
import {
  contactHrefForSelection,
  departmentTiles,
  interactiveCtaContent,
  labelForSelection,
} from "../model/interactiveCtaContent";
import styles from "./InteractiveCta.module.css";

function toneClass(tone: (typeof departmentTiles)[number]["tone"]): string {
  if (tone === "dark") {
    return styles.toneDark ?? "";
  }
  if (tone === "light") {
    return styles.toneLight ?? "";
  }
  return styles.toneOutline ?? "";
}

export function InteractiveCta() {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [physicsEnabled, setPhysicsEnabled] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPhysicsEnabled(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const tileIds = useMemo(
    () => departmentTiles.map((tile) => tile.id),
    [],
  );

  useDepartmentPhysics({
    stageRef,
    enabled: physicsEnabled,
    tileIds,
  });
  useInteractiveCtaReveal(rootRef, physicsEnabled);

  const selectedLabel = labelForSelection(selectedId);
  const ctaHref = contactHrefForSelection(selectedId);

  const handleToggle = (id: string) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  return (
    <section
      ref={rootRef}
      id="about-contact"
      className={styles.section}
      data-about-section="A11"
      data-interactive-cta
      aria-labelledby="about-contact-heading"
    >
      <div className={styles.inner}>
        <div className={styles.copy} data-cta-reveal="copy">
          <p className={styles.eyebrow}>{interactiveCtaContent.eyebrow}</p>
          <h2 id="about-contact-heading" className={styles.heading}>
            {interactiveCtaContent.headingLine1}
            <br />
            {interactiveCtaContent.headingLine2}
          </h2>
          <p className={styles.description}>{interactiveCtaContent.description}</p>
          <div className={styles.ctaRow}>
            <WaveRevealButton href={ctaHref} geometry="button">
              {interactiveCtaContent.ctaLabel}
              <span aria-hidden="true">↗</span>
            </WaveRevealButton>
          </div>
          <p className={styles.status} aria-live="polite">
            {selectedLabel
              ? `${interactiveCtaContent.selectedPrefix} ${selectedLabel}`
              : "\u00a0"}
          </p>
        </div>

        <div className={styles.panel} data-cta-reveal="panel">
          <div className={styles.panelHeader}>
            <p className={styles.panelLabel} id="dept-physics-label">
              {interactiveCtaContent.panelLabel}
            </p>
            <p className={styles.helper}>
              <span className={styles.helperDesktop}>
                {interactiveCtaContent.helperDesktop}
              </span>
              <span className={styles.helperMobile}>
                {interactiveCtaContent.helperMobile}
              </span>
            </p>
          </div>
          <div
            ref={stageRef}
            className={styles.stage}
            role="group"
            aria-labelledby="dept-physics-label"
          >
            {departmentTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                className={`${styles.tile} ${toneClass(tile.tone)}`}
                data-dept-tile={tile.id}
                data-tone={tile.tone}
                aria-pressed={selectedId === tile.id}
                onClick={() => handleToggle(tile.id)}
              >
                {tile.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
