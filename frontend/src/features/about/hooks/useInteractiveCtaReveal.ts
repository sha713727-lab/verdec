"use client";

import { type RefObject, useEffect } from "react";

export function useInteractiveCtaReveal(
  rootRef: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let killed = false;
    let ctx: { revert: () => void } | null = null;

    const run = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (killed) {
        return;
      }
      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const copy = root.querySelectorAll("[data-cta-reveal='copy']");
        const panel = root.querySelectorAll("[data-cta-reveal='panel']");
        gsap.set([...copy, ...panel], { opacity: 0, y: 18 });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: "top 75%",
              once: true,
            },
          })
          .to(copy, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            stagger: 0.06,
          })
          .to(
            panel,
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
            },
            "-=0.35",
          );
      }, root);
    };

    void run();

    return () => {
      killed = true;
      ctx?.revert();
    };
  }, [enabled, rootRef]);
}
