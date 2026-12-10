import { writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const w = (rel, content) => {
  writeFileSync(join(root, rel), content, "utf8");
  console.log("wrote", rel);
};

w(
  "src/features/about/ui/AboutPage.tsx",
  `"use client";

import { useRef } from "react";

import { aboutMeta } from "../model/aboutContent";
import { useAboutMotion } from "../hooks/useAboutMotion";
import { AboutContact } from "./AboutContact";
import { AboutEquation } from "./AboutEquation";
import { AboutGallery } from "./AboutGallery";
import { AboutHero } from "./AboutHero";
import { AboutMetrics } from "./AboutMetrics";
import { AboutPeople } from "./AboutPeople";
import { AboutReviews } from "./AboutReviews";
import { AboutSocial } from "./AboutSocial";
import { AboutStory } from "./AboutStory";
import { AboutValues } from "./AboutValues";
import { AboutWork } from "./AboutWork";
import styles from "./AboutPage.module.css";

export function AboutPage() {
  const rootRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  useAboutMotion(rootRef, progressRef);

  return (
    <main ref={rootRef} className={styles.page}>
      <div ref={progressRef} className={styles.progress} aria-hidden="true" />
      <p className={styles.draftStrip} data-draft="true">
        {aboutMeta.draftBanner}
      </p>
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutPeople />
      <AboutEquation />
      <AboutSocial />
      <AboutMetrics />
      <AboutGallery />
      <AboutWork />
      <AboutReviews />
      <AboutContact />
      <button
        type="button"
        className={styles.fab}
        aria-label="Back to top"
        data-about-fab
        onClick={() => {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 3.2 3.5 7.7l1.1 1.1L7.2 6.2V13h1.6V6.2l2.6 2.6 1.1-1.1Z" fill="currentColor" />
        </svg>
      </button>
    </main>
  );
}
`,
);

w(
  "src/app/about/page.tsx",
  `import type { Metadata } from "next";

import { aboutMeta } from "@/features/about/model/aboutContent";
import { AboutPage } from "@/features/about/ui/AboutPage";
import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";

export const metadata: Metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
};

export default function AboutRoute() {
  return (
    <>
      <SiteHeader />
      <AboutPage />
      <SiteFooter />
    </>
  );
}
`,
);

w(
  "src/features/about/hooks/useAboutMotion.ts",
  `"use client";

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
          gsap.from(heroMedia, { scale: 1.05, duration: 1.1, ease: "power3.out" });
        }
        if (heroEyebrow) {
          gsap.from(heroEyebrow, { opacity: 0, y: 12, duration: 0.45, ease: "power2.out" });
        }
        if (heroLines.length) {
          gsap.from(heroLines, {
            yPercent: 105,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.1,
          });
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
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 84%", once: true },
          });
        });

        const equationWindow = root.querySelector<HTMLElement>(
          "[data-about-equation-window]",
        );
        const equationTrack = root.querySelector<HTMLElement>(
          "[data-about-equation-track]",
        );
        if (
          equationWindow &&
          equationTrack &&
          window.matchMedia("(min-width: 901px)").matches
        ) {
          const getTravel = () =>
            Math.max(0, equationTrack.scrollWidth - equationWindow.clientWidth);
          gsap.to(equationTrack, {
            x: () => -getTravel(),
            ease: "none",
            scrollTrigger: {
              trigger: equationWindow,
              start: "top top",
              end: () => \`+=\${Math.round(getTravel() + window.innerHeight * 0.4)}\`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        }

        const metricsTrack = root.querySelector<HTMLElement>(
          "[data-about-metrics-track]",
        );
        if (metricsTrack) {
          const half = metricsTrack.scrollWidth / 2;
          gsap.to(metricsTrack, {
            x: -half,
            duration: 28,
            ease: "none",
            repeat: -1,
          });
        }

        const galleryTrack = root.querySelector<HTMLElement>(
          "[data-about-gallery-track]",
        );
        let galleryTween: gsap.core.Tween | undefined;
        if (galleryTrack) {
          const half = galleryTrack.scrollWidth / 2;
          galleryTween = gsap.to(galleryTrack, {
            x: -half,
            duration: 38,
            ease: "none",
            repeat: -1,
          });
        }

        const pauseBtn = root.querySelector<HTMLButtonElement>(
          "[data-about-marquee-pause]",
        );
        if (pauseBtn && galleryTween) {
          pauseBtn.addEventListener("click", () => {
            if (galleryTween.paused()) {
              galleryTween.resume();
              pauseBtn.textContent = "Pause motion";
            } else {
              galleryTween.pause();
              pauseBtn.textContent = "Play motion";
            }
          });
        }

        const laneA = root.querySelector<HTMLElement>(
          '[data-about-review-lane="a"] .laneTrack, [data-about-review-lane="a"] > div',
        );
        const laneB = root.querySelector<HTMLElement>(
          '[data-about-review-lane="b"] .laneTrack, [data-about-review-lane="b"] > div',
        );
        // CSS module hashes class names; query track via child
        const laneATrack = root.querySelector<HTMLElement>(
          '[data-about-review-lane="a"] > div',
        );
        const laneBTrack = root.querySelector<HTMLElement>(
          '[data-about-review-lane="b"] > div',
        );
        if (laneATrack) {
          gsap.to(laneATrack, {
            x: () => -laneATrack.scrollWidth / 2,
            duration: 36,
            ease: "none",
            repeat: -1,
          });
        }
        if (laneBTrack) {
          gsap.fromTo(
            laneBTrack,
            { x: () => -laneBTrack.scrollWidth / 2 },
            { x: 0, duration: 42, ease: "none", repeat: -1 },
          );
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

        void laneA;
        void laneB;
      }, root);

      cleanup = () => {
        ctx.revert();
      };
    };

    void boot();
    return () => {
      killed = true;
      cleanup?.();
    };
  }, [rootRef, progressRef]);
}
`,
);

console.log("page+motion+route done");
