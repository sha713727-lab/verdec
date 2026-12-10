"use client";

import { useEffect, type RefObject } from "react";

export function useAboutMotion(
  rootRef: RefObject<HTMLElement | null>,
  progressRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    let killed = false;
    let cleanup: (() => void) | undefined;
    let smoother: { kill: () => void } | undefined;

    const boot = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { ScrollSmoother } = await import("gsap/ScrollSmoother");
      if (killed) {
        return;
      }
      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      await document.fonts.ready;
      if (killed) {
        return;
      }

      ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
      });

      if (!reduced && !isCoarse) {
        smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.15,
          effects: false,
          smoothTouch: false,
        });
      }

      const ctx = gsap.context(() => {
        const progressEl = progressRef.current;
        if (progressEl) {
          gsap.to(progressEl, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          });
        }

        if (reduced) {
          return;
        }

        const heroMedia = root.querySelector("[data-about-hero-media]");
        const heroEyebrow = root.querySelector("[data-about-hero-eyebrow]");
        const heroLines = root.querySelectorAll(
          "[data-about-hero-heading] [data-reveal-line]",
        );
        if (heroMedia) {
          gsap.from(heroMedia, {
            scale: 1.045,
            duration: 0.95,
            ease: "power3.out",
          });
        }
        if (heroEyebrow) {
          gsap.from(heroEyebrow, {
            opacity: 0,
            y: 12,
            duration: 0.45,
            delay: 0.15,
            ease: "power2.out",
          });
        }
        if (heroLines.length) {
          gsap.from(heroLines, {
            yPercent: 105,
            duration: 0.85,
            delay: 0.15,
            ease: "power3.out",
            stagger: 0.09,
          });
        }

        const heroInner = root.querySelector(
          "[data-about-hero-media] [data-parallax-inner]",
        );
        if (heroInner) {
          gsap.fromTo(
            heroInner,
            { yPercent: -3 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: root.querySelector("[data-about-hero-frame]"),
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        }

        root.querySelectorAll<HTMLElement>("[data-about-reveal]").forEach((el) => {
          const lines = el.querySelectorAll<HTMLElement>("[data-reveal-line]");
          if (lines.length) {
            gsap.from(lines, {
              yPercent: 105,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            });
            return;
          }
          gsap.from(el, {
            y: 20,
            opacity: 0.15,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        root.querySelectorAll<HTMLElement>("[data-motion='parallax']").forEach((frame) => {
          const inner = frame.querySelector<HTMLElement>("[data-parallax-inner]");
          gsap.fromTo(
            frame,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power3.inOut",
              scrollTrigger: { trigger: frame, start: "top 86%", once: true },
            },
          );
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: frame,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.55,
                },
              },
            );
          }
        });

        const rings = root.querySelector("[data-about-story-rings]");
        if (rings) {
          gsap.to(rings, {
            y: 24,
            ease: "none",
            scrollTrigger: {
              trigger: root.querySelector("#about-story"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }

        const panel = root.querySelector("[data-about-review-panel]");
        if (panel) {
          gsap.from(panel, {
            y: 16,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 75%", once: true },
          });
        }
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
  }, [rootRef, progressRef]);
}
