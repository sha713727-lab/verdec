"use client";

import { useEffect, type RefObject } from "react";

import type { ProjectStep } from "../model/projectTypes";

export function useProjectWizardMotion(
  rootRef: RefObject<HTMLElement | null>,
  step: ProjectStep,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const heading = root.querySelector<HTMLElement>(
        "[data-step-content] h1",
      );
      heading?.focus({ preventScroll: true });
      return;
    }

    let killed = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      const gsapModule = await import("gsap");
      if (killed) return;
      const gsap = gsapModule.default;

      const ctx = gsap.context(() => {
        const panel = root.querySelector(".project-panel");
        const content = root.querySelector("[data-step-content]");
        const heading = root.querySelector("[data-step-content] h1");
        const chips = root.querySelectorAll(".project-chip, .project-field");
        const actions = root.querySelector(".project-actions");

        if (panel) {
          gsap.from(panel, {
            autoAlpha: 0,
            y: 12,
            duration: 0.35,
            ease: "power2.out",
          });
        }
        if (content) {
          gsap.from(content, {
            autoAlpha: 0,
            x: 24,
            duration: 0.28,
            delay: 0.07,
            ease: "power3.out",
          });
        }
        if (chips.length) {
          gsap.from(chips, {
            autoAlpha: 0,
            x: 12,
            duration: 0.22,
            delay: 0.12,
            stagger: 0.03,
            ease: "power2.out",
          });
        }
        if (actions) {
          gsap.from(actions, {
            autoAlpha: 0,
            y: 8,
            duration: 0.2,
            delay: 0.18,
            ease: "power2.out",
          });
        }

        window.setTimeout(() => {
          (heading as HTMLElement | null)?.focus({ preventScroll: true });
        }, 120);
      }, root);

      cleanup = () => ctx.revert();
    };

    void boot();
    return () => {
      killed = true;
      cleanup?.();
    };
  }, [rootRef, step]);
}
