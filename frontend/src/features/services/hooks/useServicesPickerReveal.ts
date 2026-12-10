"use client";

import { useLayoutEffect, useRef } from "react";

/** Kit services.js — one-shot IO reveal; no second scroll engine. */
export function useServicesPickerReveal() {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = rootRef.current;
    if (!section) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.dataset.motion = "revealed";
      return;
    }

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      section.dataset.motion = "revealed";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          section.dataset.motion = "revealed";
          observer.disconnect();
          section.removeEventListener("focusin", onFocusIn);
        }
      },
      { root: null, rootMargin: "0px 0px -48px 0px", threshold: 0 },
    );

    const onFocusIn = () => {
      section.dataset.motion = "revealed";
      observer.disconnect();
      section.removeEventListener("focusin", onFocusIn);
    };

    section.dataset.motion = "armed";
    section.addEventListener("focusin", onFocusIn, { once: true });
    observer.observe(section);

    return () => {
      observer.disconnect();
      section.removeEventListener("focusin", onFocusIn);
      delete section.dataset.motion;
    };
  }, []);

  return rootRef;
}
