import type { gsap as GsapNS } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

type GsapCore = typeof GsapNS;
type ScrollTriggerPlugin = typeof ScrollTriggerType;

export function initVordechValues(
  root: HTMLElement,
  gsap: GsapCore,
  ScrollTrigger: ScrollTriggerPlugin,
): () => void {
  if (!root) {
    return () => {};
  }
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const cards = [...root.querySelectorAll<HTMLElement>("[data-vd-value]")];
    const grid = root.querySelector("[data-vd-values-grid]");
    const ctx = gsap.context(() => {
      if (!grid || cards.length === 0) {
        return;
      }
      gsap.from(cards, {
        y: 22,
        opacity: 0,
        duration: 0.58,
        stagger: 0.075,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: grid, start: "top 85%", once: true },
      });
    }, root);

    const fine = gsap.matchMedia();
    fine.add("(hover: hover) and (pointer: fine)", () => {
      const cleanups = cards.map((card, index) => {
        const art = card.querySelector("svg");
        if (!art) {
          return () => {};
        }
        const part = (name: string) =>
          art.querySelectorAll(`[data-part="${name}"]`);
        const many = (sel: string) => art.querySelectorAll(sel);
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
        tl.to(part("disc"), { scale: 1.055, svgOrigin: "80 70", duration: 0.38 }, 0);
        if (index === 0) {
          tl.to(part("primary"), { x: -3, y: -4, duration: 0.36 }, 0)
            .to(part("secondary"), { x: 3, y: 3, duration: 0.36 }, 0.04)
            .to(
              many("[data-dot]"),
              { y: -3, duration: 0.22, stagger: 0.055, yoyo: true, repeat: 1 },
              0.1,
            )
            .to(part("check"), { scale: 1.1, transformOrigin: "center", duration: 0.24 }, 0.22);
        } else if (index === 1) {
          tl.to(part("leaf"), { rotation: -5, svgOrigin: "80 70", duration: 0.4 }, 0)
            .to(part("circuit"), { rotation: -5, svgOrigin: "80 70", duration: 0.4 }, 0)
            .to(
              many("[data-dot]"),
              { scale: 1.35, transformOrigin: "center", stagger: 0.055, duration: 0.22 },
              0.15,
            )
            .to(part("bolt"), { x: 3, opacity: 0.62, duration: 0.18, yoyo: true, repeat: 1 }, 0.24);
        } else if (index === 2) {
          tl.to(
            many("[data-bar]"),
            { scaleY: 1.08, transformOrigin: "50% 100%", duration: 0.3, stagger: 0.065 },
            0.06,
          ).to(part("arrow"), { x: 2, y: -3, duration: 0.32 }, 0.25);
        } else if (index === 3) {
          tl.to(part("shield"), { scale: 1.035, svgOrigin: "80 70", duration: 0.34 }, 0.04)
            .to(part("check"), { scale: 1.11, transformOrigin: "center", duration: 0.3 }, 0.14)
            .to(
              many("[data-spark]"),
              { scale: 1.23, transformOrigin: "center", duration: 0.28, stagger: 0.07 },
              0.22,
            );
        } else if (index === 4) {
          tl.to(part("lens"), { x: 4, y: -4, duration: 0.42 }, 0.04)
            .to(part("target"), { scale: 1.12, transformOrigin: "center", duration: 0.25 }, 0.23)
            .to(many("[data-cell]"), { opacity: 0.58, duration: 0.22, stagger: 0.014 }, 0.1);
        } else if (index === 5) {
          tl.to(part("face"), { scale: 1.035, svgOrigin: "80 70", duration: 0.32 }, 0)
            .to(part("eyes"), { y: -1.5, duration: 0.26 }, 0.08)
            .to(part("smile"), { scale: 1.12, transformOrigin: "center", duration: 0.32 }, 0.12)
            .to(
              many("[data-spark]"),
              { scale: 1.25, transformOrigin: "center", duration: 0.27, stagger: 0.055 },
              0.19,
            )
            .to(part("rays"), { opacity: 1, duration: 0.28 }, 0.22);
        }
        const enter = () => {
          tl.timeScale(1).play();
        };
        const leave = () => {
          tl.timeScale(1.7).reverse();
        };
        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointerenter", enter);
          card.removeEventListener("pointerleave", leave);
          tl.revert();
        };
      });
      return () => cleanups.forEach((fn) => fn());
    });
    return () => {
      fine.revert();
      ctx.revert();
    };
  });
  return () => mm.revert();
}
