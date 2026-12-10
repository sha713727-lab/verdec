"use client";

import { useEffect, useState } from "react";

import { BrandLogo } from "@/shared/ui/BrandLogo";

import styles from "./AboutEntryLoader.module.css";

const FAIL_OPEN_MS = 2500;

/**
 * About-entry overlay only. Tracks fonts + hero readiness; fail-open ≤2.5s.
 * Skips on reduced-motion and warm internal navigations.
 */
export function AboutEntryLoader() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return;
    }

    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isWarm =
      nav?.type === "back_forward" ||
      (typeof document !== "undefined" &&
        document.referrer.includes(window.location.origin));
    if (isWarm) {
      return;
    }

    let cancelled = false;
    let raf = 0;
    let failOpen = 0;
    const started = performance.now();

    const finish = () => {
      if (cancelled) {
        return;
      }
      setProgress(100);
      setIsExiting(true);
      window.setTimeout(() => {
        if (!cancelled) {
          setIsVisible(false);
        }
      }, 650);
    };

    const tick = async () => {
      const hero = document.querySelector<HTMLImageElement>(
        "#about-hero img",
      );
      const fontsReady = document.fonts.status === "loaded";
      const heroReady =
        !hero || (hero.complete && hero.naturalWidth > 0);
      const elapsed = performance.now() - started;
      const ratio = Math.min(0.92, elapsed / FAIL_OPEN_MS);
      const readyBoost = fontsReady && heroReady ? 1 : ratio;
      setProgress(Math.round(readyBoost * 100));

      if ((fontsReady && heroReady) || elapsed >= FAIL_OPEN_MS) {
        finish();
        return;
      }
      raf = window.requestAnimationFrame(() => {
        void tick();
      });
    };

    raf = window.requestAnimationFrame(() => {
      if (cancelled) {
        return;
      }
      // Defer visibility to the next frame so the effect only syncs DOM readiness.
      setIsVisible(true);
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          void tick();
        }
      });
      void tick();
      failOpen = window.setTimeout(finish, FAIL_OPEN_MS);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf);
      window.clearTimeout(failOpen);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`${styles.cover} ${isExiting ? styles.exit : ""}`}
      aria-hidden="true"
      data-about-loader
    >
      <div className={styles.mark}>
        <BrandLogo className={styles.markLogo} priority sizes="160px" />
      </div>
      <p className={styles.counter}>{String(progress).padStart(3, "0")}.</p>
    </div>
  );
}
