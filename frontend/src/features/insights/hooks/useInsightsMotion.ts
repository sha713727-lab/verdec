"use client";

import { useEffect } from "react";

const GLITCH_MIN_RATIO = 0.15;

function observeGlitches(): (() => void) | undefined {
  const targets = document.querySelectorAll<HTMLElement>(".vi-glitch");
  if (
    targets.length === 0 ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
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
}

function syncPictureImages(): () => void {
  const cleanups: Array<() => void> = [];

  document.querySelectorAll<HTMLElement>(".vi-picture").forEach((picture) => {
    const image = picture.querySelector("img");
    if (!image) {
      return;
    }
    const reveal = () => {
      picture.removeAttribute("data-vi-pending");
    };
    const sync = () => {
      if (image.currentSrc) {
        picture.style.setProperty(
          "--vi-image",
          `url(${JSON.stringify(image.currentSrc)})`,
        );
      }
      reveal();
    };
    if (image.complete && image.naturalWidth > 0) {
      sync();
    } else {
      picture.setAttribute("data-vi-pending", "");
    }
    image.addEventListener("load", sync);
    cleanups.push(() => {
      image.removeEventListener("load", sync);
      picture.style.removeProperty("--vi-image");
      picture.removeAttribute("data-vi-pending");
    });
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}

export function useInsightsMotion() {
  useEffect(() => {
    const stopGlitches = observeGlitches();
    const stopPictures = syncPictureImages();

    return () => {
      stopGlitches?.();
      stopPictures();
    };
  }, []);
}
