"use client";

import { useEffect, type RefObject } from "react";

export function useAboutBenefitsMotion(rootRef: RefObject<HTMLElement | null>) {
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
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (killed) {
        return;
      }
      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        if (reduced) {
          return;
        }
        const cards = root.querySelectorAll<HTMLElement>("[data-about-benefit]");
        cards.forEach((card) => {
          gsap.from(card, {
            y: 44,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
        });

        const glow = root.querySelector("[data-about-benefits-glow]");
        if (glow) {
          gsap.fromTo(
            glow,
            { y: -80, opacity: 0.5 },
            {
              y: 80,
              opacity: 0.9,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }
      }, root);

      cleanup = () => ctx.revert();
    };

    void boot();
    return () => {
      killed = true;
      cleanup?.();
    };
  }, [rootRef]);
}
