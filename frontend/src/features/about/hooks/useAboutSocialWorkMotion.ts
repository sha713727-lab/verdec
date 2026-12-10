"use client";

import { useEffect, type RefObject } from "react";

import { initDragRail } from "./useDragRail";

export function useAboutSocialWorkMotion(
  rootRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let killed = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      const gsapModule = await import("gsap");
      if (killed) {
        return;
      }
      const gsap = gsapModule.default;
      const cleanups: Array<() => void> = [];

      if (!reduced) {
        const statsTrack = root.querySelector<HTMLElement>(
          "[data-about-stats-track]",
        );
        if (statsTrack) {
          const half = () => Math.max(1, statsTrack.scrollWidth / 2);
          const loop = gsap.to(statsTrack, {
            x: () => -half(),
            duration: () => Math.max(18, half() / 38),
            ease: "none",
            repeat: -1,
          });
          const pauseBtn = root.querySelector<HTMLButtonElement>(
            "[data-about-stats-pause]",
          );
          if (pauseBtn) {
            const onPause = () => {
              if (loop.paused()) {
                loop.resume();
                pauseBtn.textContent = "Pause stats motion";
              } else {
                loop.pause();
                pauseBtn.textContent = "Play stats motion";
              }
            };
            pauseBtn.addEventListener("click", onPause);
            cleanups.push(() => pauseBtn.removeEventListener("click", onPause));
          }
          cleanups.push(() => {
            loop.kill();
          });
        }

        const dragCleanup = initDragRail({
          root,
          windowSel: "[data-about-gallery-window]",
          trackSel: "[data-about-gallery-track]",
          gsap,
          reduced,
          autoplaySpeed: 42,
          pauseOnHover: true,
        });
        if (dragCleanup) {
          cleanups.push(dragCleanup);
        }
      }

      cleanup = () => {
        cleanups.forEach((fn) => fn());
      };
    };

    void boot();
    return () => {
      killed = true;
      cleanup?.();
    };
  }, [rootRef]);
}
