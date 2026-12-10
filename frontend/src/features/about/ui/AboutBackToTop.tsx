"use client";

import { useEffect, useState } from "react";

import styles from "./AboutBackToTop.module.css";

export function AboutBackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight * 0.9);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`${styles.fab} ${isVisible ? styles.visible : ""}`}
      aria-label="Back to top"
      data-about-back-top
      onClick={() => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        void (async () => {
          try {
            const { ScrollSmoother } = await import("gsap/ScrollSmoother");
            const instance = ScrollSmoother.get();
            if (instance) {
              instance.scrollTo(0, !reduced);
              return;
            }
          } catch {
            // Native fallback.
          }
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        })();
      }}
    >
      <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden="true">
        <path
          d="M8 3.2 3.5 7.7l1.1 1.1L7.2 6.2V13h1.6V6.2l2.6 2.6 1.1-1.1Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
