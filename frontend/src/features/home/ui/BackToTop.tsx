"use client";

import { useEffect, useState } from "react";

import styles from "./BackToTop.module.css";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 1.1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onClick = () => {
    void (async () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      try {
        const { ScrollSmoother } = await import("gsap/ScrollSmoother");
        const smoother = ScrollSmoother.get();
        if (smoother) {
          smoother.scrollTo(0, !reduced);
          return;
        }
      } catch {
        // Fall through to native scrolling when smoother is unavailable.
      }
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    })();
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${visible ? styles.visible : ""}`}
      onClick={onClick}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <span className={styles.icon} aria-hidden="true" />
    </button>
  );
}
