"use client";

import { useEffect, type RefObject } from "react";

const GLITCH_MIN_RATIO = 0.15;

export function useThinkForwardGlitch(
  rootRef: RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (
      !root ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const targets = root.querySelectorAll<HTMLElement>("[data-tf-glitch]");
    if (targets.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            entry.intersectionRatio >= GLITCH_MIN_RATIO
          ) {
            entry.target.setAttribute("data-seen", "");
          } else if (!entry.isIntersecting) {
            entry.target.removeAttribute("data-seen");
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: [0, GLITCH_MIN_RATIO] },
    );

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.removeAttribute("data-seen"));
    };
  }, [rootRef]);
}
