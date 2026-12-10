"use client";

import { useEffect, type RefObject } from "react";

export function useContactPageMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let killed = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      const gsapModule = await import("gsap");
      if (killed) return;
      const gsap = gsapModule.default;
      await document.fonts.ready;
      if (killed) return;

      const ctx = gsap.context(() => {
        const eyebrow = root.querySelector(".contact-eyebrow");
        const row1 = root.querySelector(
          ".contact-title-row:first-child > span",
        );
        const row2 = root.querySelector(
          ".contact-title-row:last-child > span",
        );
        const description = root.querySelector(".contact-description");
        const email = root.querySelector(".contact-email");
        const underline = root.querySelector(".contact-email");
        const circle = root.querySelector(".contact-project");
        const links = root.querySelectorAll(".contact-links a");

        if (eyebrow) {
          gsap.from(eyebrow, {
            autoAlpha: 0,
            y: 10,
            duration: 0.4,
            delay: 0.08,
            ease: "power2.out",
          });
        }
        if (row1) {
          gsap.from(row1, {
            yPercent: 105,
            duration: 0.7,
            delay: 0.14,
            ease: "power3.out",
          });
        }
        if (row2) {
          gsap.from(row2, {
            yPercent: 105,
            duration: 0.7,
            delay: 0.25,
            ease: "power3.out",
          });
        }
        if (description) {
          gsap.from(description, {
            autoAlpha: 0,
            y: 14,
            duration: 0.48,
            delay: 0.47,
            ease: "power2.out",
          });
        }
        if (email) {
          gsap.from(email, {
            autoAlpha: 0,
            y: 14,
            duration: 0.5,
            delay: 0.53,
            ease: "power2.out",
          });
          gsap.fromTo(
            underline,
            { "--ul": 0 },
            {
              "--ul": 1,
              duration: 0.4,
              delay: 0.7,
              ease: "power2.out",
              onUpdate() {
                const el = underline as HTMLElement;
                const progress = Number(
                  gsap.getProperty(el, "--ul") ?? 1,
                );
                el.style.setProperty(
                  "--contact-ul-scale",
                  String(progress),
                );
              },
            },
          );
        }
        if (circle) {
          gsap.from(circle, {
            autoAlpha: 0,
            scale: 0.88,
            duration: 0.55,
            delay: 0.56,
            ease: "power3.out",
          });
        }
        if (links.length) {
          gsap.from(links, {
            autoAlpha: 0,
            y: 10,
            duration: 0.4,
            delay: 0.7,
            stagger: 0.05,
            ease: "power2.out",
          });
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
