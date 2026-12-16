"use client";

import { useEffect } from "react";

export function useHomeMotion(rootSelector = "[data-home-root]") {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    const probe = document.querySelector<HTMLElement>(".svh-probe");
    const strip = document.querySelector<HTMLElement>("[data-progress-strip]");
    if (!root || !probe) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root
        .querySelectorAll(
          "[data-reveal-item], [data-prompt-bubble], [data-typed-question], [data-typed-answer], [data-float-tag], [data-verdict], [data-score-meter-wrap], [data-score-heading], [data-score-description], [data-score-honesty], [data-dashboard], [data-process-card], [data-enquiry-title], [data-enquiry-italic], [data-enquiry-cta]",
        )
        .forEach((node) => {
          const el = node as HTMLElement;
          el.style.opacity = "1";
          el.style.visibility = "visible";
          el.style.transform = "none";
        });
      void import("./gaugeSceneTimeline").then(({ revealGaugeStatic }) => {
        void import("gsap").then((gsapModule) => {
          const gauge = root.querySelector("[data-scene='gauge']");
          if (gauge) {
            revealGaugeStatic(gsapModule.default, gauge);
          }
        });
      });
      return;
    }

    let killed = false;
    let smoother: { kill: () => void; refresh: () => void } | null = null;

    const boot = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { ScrollSmoother } = await import("gsap/ScrollSmoother");
      const { attachPinnedScenes } = await import("./createSceneTimelines");
      if (killed) {
        return;
      }

      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
      await document.fonts.ready;
      if (killed) {
        return;
      }

      const isCoarse = window.matchMedia("(pointer: coarse)").matches;
      ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
      });
      gsap.ticker.lagSmoothing(500, 33);
      if (!isCoarse) {
        smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 0.55,
          effects: false,
          smoothTouch: false,
        });
      }

      const isNarrow = window.matchMedia("(max-width: 820px)").matches;
      const { resolveBubbleLayout } = await import("../model/swarmBubbleLayout");
      const bubbleLayouts = resolveBubbleLayout(isNarrow);
      root.querySelectorAll("[data-prompt-bubble]").forEach((node, index) => {
        const el = node as HTMLElement;
        const layout = bubbleLayouts[index];
        if (!layout || (isNarrow && index >= 6)) {
          return;
        }
        el.style.left = layout.left;
        el.style.top = layout.top;
        el.dataset.bubbleScale = String(layout.scale);
        gsap.set(el, {
          autoAlpha: 0,
          scale: layout.scale * 0.5,
          transformOrigin: "center center",
          force3D: true,
        });
      });
      gsap.set(root.querySelectorAll("[data-swarm-note]"), { autoAlpha: 0 });
      gsap.set(root.querySelectorAll("[data-typed-question]"), {
        autoAlpha: 0,
        scale: 0.7,
        transformOrigin: "bottom right",
      });
      gsap.set(root.querySelectorAll("[data-typed-answer]"), {
        autoAlpha: 0,
        y: 90,
        scale: 0.96,
      });
      root.querySelectorAll("[data-float-tag]").forEach((tag) => {
        const rotate = Number(
          (tag as HTMLElement).dataset.tagRotate ?? "0",
        );
        gsap.set(tag, {
          autoAlpha: 0,
          scale: 0.4,
          y: 160,
          rotation: rotate,
          force3D: true,
        });
      });
      gsap.set(root.querySelectorAll("[data-verdict]"), {
        autoAlpha: 0,
        scale: 0.92,
      });
      gsap.set(root.querySelectorAll("[data-answer-highlight]"), { "--hl": 0 });
      gsap.set(root.querySelectorAll("[data-score-meter-wrap]"), {
        autoAlpha: 0,
        y: 16,
        scale: 0.97,
        transformOrigin: "50% 58%",
      });
      gsap.set(root.querySelectorAll("[data-score-heading]"), {
        autoAlpha: 0,
        y: 18,
      });
      gsap.set(root.querySelectorAll("[data-score-description]"), {
        autoAlpha: 0,
        y: 12,
      });
      gsap.set(root.querySelectorAll("[data-score-honesty]"), {
        autoAlpha: 0,
        y: 10,
      });
      gsap.set(root.querySelectorAll("[data-score-particle]"), {
        autoAlpha: 0,
        force3D: true,
      });
      gsap.set(root.querySelectorAll("[data-score-backdrop]"), {
        backgroundColor: "#0f1322",
      });
      gsap.set(root.querySelectorAll("[data-dashboard]"), {
        autoAlpha: 0,
        scale: 1.12,
        y: 140,
      });
      gsap.set(root.querySelectorAll("[data-process-card]"), {
        autoAlpha: 0,
        y: 60,
      });
      gsap.set(
        root.querySelectorAll(
          "[data-enquiry-note], [data-enquiry-title], [data-enquiry-italic]",
        ),
        { autoAlpha: 0, y: 34 },
      );
      gsap.set(root.querySelectorAll("[data-timeline-line]"), {
        strokeDashoffset: 860,
      });
      gsap.set(
        root.querySelectorAll(
          "[data-timeline-dot-start], [data-timeline-dot-end], [data-timeline-label-start], [data-timeline-label-end]",
        ),
        { autoAlpha: 0 },
      );
      gsap.set(root.querySelectorAll("[data-enquiry-cta]"), {
        autoAlpha: 0,
        y: 50,
        scale: 0.9,
      });
      gsap.set(root.querySelectorAll("[data-reveal-item]"), {
        autoAlpha: 0,
        y: 28,
      });

      attachPinnedScenes(gsap, ScrollTrigger, root, probe, isCoarse);

      root.querySelectorAll("[data-reveal-section]").forEach((section) => {
        const items = section.querySelectorAll("[data-reveal-item]");
        const targets = items.length > 0 ? items : [section];
        gsap.to(targets, {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });

      const scenes = root.querySelectorAll("[data-scene]");
      const firstScene = scenes[0];
      const lastScene = scenes[scenes.length - 1];
      if (strip && firstScene && lastScene) {
        ScrollTrigger.create({
          trigger: firstScene,
          start: "top top",
          endTrigger: lastScene,
          end: "bottom top",
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            strip.dataset.active = "true";
            strip.style.transform = `scaleX(${self.progress})`;
          },
          onLeave: () => {
            strip.dataset.active = "false";
          },
          onLeaveBack: () => {
            strip.dataset.active = "false";
          },
        });
      }

      ScrollTrigger.refresh();
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        smoother?.refresh();
      });

      let resizeTimer = 0;
      const onResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
      };
      window.addEventListener("resize", onResize, { passive: true });
      return () => {
        window.clearTimeout(resizeTimer);
        window.removeEventListener("resize", onResize);
      };
    };

    let disposeResize: (() => void) | undefined;
    void boot()
      .then((dispose) => {
        disposeResize = dispose;
      })
      .catch((error: unknown) => {
        console.error("Verdechgroup motion failed to initialize", error);
      });

    return () => {
      killed = true;
      disposeResize?.();
      smoother?.kill();
      void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      });
    };
  }, [rootSelector]);
}
