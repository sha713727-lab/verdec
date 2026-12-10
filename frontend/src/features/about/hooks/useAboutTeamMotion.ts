"use client";

import { useEffect, type RefObject } from "react";

export function useAboutTeamMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let killed = false;
    let cleanup: (() => void) | undefined;
    let entranceDone = false;

    const boot = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (killed) {
        return;
      }
      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const heading = root.querySelector("[data-team-heading]");
          const grid = root.querySelector("[data-team-grid]");
          const cards = root.querySelectorAll("[data-team-reveal]");
          if (!heading || !grid || cards.length === 0) {
            return;
          }

          gsap.from(heading, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 88%", once: true },
          });

          const tl = gsap.timeline({
            scrollTrigger: { trigger: grid, start: "top 85%", once: true },
            onComplete: () => {
              entranceDone = true;
            },
          });
          tl.from(
            cards,
            { y: 48, opacity: 0, duration: 0.8, stagger: 0.11, ease: "power3.out" },
            0,
          );

          const left = root.querySelector('[data-orbit="left"]');
          const right = root.querySelector('[data-orbit="right"]');
          const center = root.querySelector('[data-orbit="center"]');
          if (left && right && center) {
            tl.from(left, { x: -14, opacity: 0.45, duration: 0.65, ease: "power2.out" }, 0.44)
              .from(right, { x: 14, opacity: 0.45, duration: 0.65, ease: "power2.out" }, 0.44)
              .from(center, { y: 11, opacity: 0.45, duration: 0.65, ease: "power2.out" }, 0.44);
          }

          const networkCard = root.querySelector('[data-kind="network"]');
          if (networkCard && left && right && center) {
            const accentIn = () => {
              if (!entranceDone) {
                return;
              }
              gsap.to(left, { x: 12, duration: 0.35, overwrite: "auto" });
              gsap.to(right, { x: -12, duration: 0.35, overwrite: "auto" });
              gsap.to(center, {
                attr: { "fill-opacity": 0.22 },
                duration: 0.35,
                overwrite: "auto",
              });
            };
            const accentOut = () => {
              gsap.to(left, { x: 0, duration: 0.35, overwrite: "auto" });
              gsap.to(right, { x: 0, duration: 0.35, overwrite: "auto" });
              gsap.to(center, {
                attr: { "fill-opacity": 0.14 },
                duration: 0.35,
                overwrite: "auto",
              });
            };
            networkCard.addEventListener("pointerenter", accentIn);
            networkCard.addEventListener("pointerleave", accentOut);
            return () => {
              networkCard.removeEventListener("pointerenter", accentIn);
              networkCard.removeEventListener("pointerleave", accentOut);
            };
          }
          return undefined;
        });
        return () => mm.revert();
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
