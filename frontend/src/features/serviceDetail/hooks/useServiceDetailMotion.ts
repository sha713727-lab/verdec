"use client";

import { useEffect, type RefObject } from "react";

import { installServiceDetailMotion } from "./installServiceDetailMotion";

/** GSAP ScrollTrigger + optional ScrollSmoother for service detail routes. */
export function useServiceDetailMotion(
  rootRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    let killed = false;
    let cleanup: (() => void) | undefined;
    let smoother: { kill: () => void } | undefined;

    const revealStatic = () => {
      root
        .querySelectorAll<HTMLElement>(
          "[data-reveal], [data-reveal-line], .vd-hero-copy, .vd-hero-callout, .vd-anchors a, .vd-discover a, .vd-carousel, .vd-b02, .vd-b03",
        )
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.visibility = "visible";
          el.style.transform = "none";
          el.style.clipPath = "none";
        });
    };

    if (reduced) {
      revealStatic();
      return;
    }

    const boot = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { ScrollSmoother } = await import("gsap/ScrollSmoother");
      if (killed) return;

      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      await document.fonts.ready;
      if (killed) return;

      ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
      });

      if (!isCoarse && document.querySelector("#smooth-wrapper")) {
        smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.15,
          effects: false,
          smoothTouch: false,
        });
      }

      const ctx = gsap.context(() => {
        installServiceDetailMotion(root, gsap, { isDesktop });
      }, root);

      ScrollTrigger.refresh();
      cleanup = () => {
        ctx.revert();
        smoother?.kill();
        smoother = undefined;
      };
    };

    void boot();
    return () => {
      killed = true;
      cleanup?.();
    };
  }, [rootRef]);
}
