import type gsap from "gsap";

import { gaugeContent } from "../model/vordechContent";

type GsapLike = typeof gsap;

function clampScore(value: number): number {
  return Math.min(100, Math.max(0, value));
}

export function createGaugeTimeline(
  gsapApi: GsapLike,
  scene: Element,
): gsap.core.Timeline {
  const backdrop = scene.querySelector("[data-score-backdrop]");
  const particles = Array.from(
    scene.querySelectorAll<HTMLElement>("[data-score-particle]"),
  );
  const meterWrap = scene.querySelector("[data-score-meter-wrap]");
  const arc = scene.querySelector<SVGPathElement>("[data-score-arc]");
  const valueNode = scene.querySelector("[data-score-value]");
  const heading = scene.querySelector("[data-score-heading]");
  const description = scene.querySelector("[data-score-description]");
  const honesty = scene.querySelector("[data-score-honesty]");
  const isNarrow = window.matchMedia("(max-width: 767px)").matches;
  const activeParticles = isNarrow ? particles.slice(0, 16) : particles;

  particles.forEach((particle, index) => {
    if (isNarrow && index >= 16) {
      gsapApi.set(particle, { autoAlpha: 0, display: "none" });
      return;
    }
    const alpha = Number(particle.style.getPropertyValue("--particle-alpha") || "1");
    gsapApi.set(particle, {
      autoAlpha: 0,
      x: 0,
      y: 0,
      force3D: true,
    });
    particle.dataset.targetAlpha = String(alpha);
  });

  const setScore = (raw: number) => {
    const score = clampScore(raw);
    const rounded = Math.round(score);
    if (valueNode) {
      valueNode.textContent = String(rounded);
    }
    if (arc) {
      if (rounded <= 0) {
        arc.style.opacity = "0";
        arc.style.strokeDashoffset = "100";
      } else {
        arc.style.opacity = "1";
        arc.style.strokeDashoffset = String(100 - score);
      }
    }
  };

  gsapApi.set(backdrop, { backgroundColor: "#0f1322" });
  gsapApi.set(meterWrap, {
    autoAlpha: 0,
    y: 16,
    scale: 0.97,
    transformOrigin: "50% 58%",
  });
  gsapApi.set(heading, { autoAlpha: 0, y: 18 });
  gsapApi.set(description, { autoAlpha: 0, y: 12 });
  gsapApi.set(honesty, { autoAlpha: 0, y: 10 });
  setScore(0);

  const model = { score: 0 };
  const tl = gsapApi.timeline({
    paused: true,
    defaults: { ease: "none" },
  });

  // Dummy clock locks normalized duration at exactly 1.
  tl.to({ clock: 0 }, { clock: 1, duration: 1 }, 0);

  // 0.00–0.16: particles visible in upper field with slight drift.
  tl.to(
    activeParticles,
    {
      autoAlpha: (_i, el) =>
        Number((el as HTMLElement).dataset.targetAlpha ?? "1"),
      duration: 0.08,
      stagger: 0.004,
      ease: "power1.out",
      force3D: true,
    },
    0.02,
  );
  tl.to(
    activeParticles,
    {
      x: (_i, el) => {
        const index = Number((el as HTMLElement).dataset.particleIndex ?? "0");
        return index % 2 === 0 ? 8 : -6;
      },
      y: (_i, el) => {
        const index = Number((el as HTMLElement).dataset.particleIndex ?? "0");
        return index % 3 === 0 ? 10 : -8;
      },
      duration: 0.14,
      ease: "none",
      force3D: true,
    },
    0.02,
  );

  // 0.16–0.36: drift toward gauge zone + fade; backdrop dark→ivory.
  tl.to(
    activeParticles,
    {
      x: (_i, el) => {
        const index = Number((el as HTMLElement).dataset.particleIndex ?? "0");
        const lane = index % 3;
        if (lane === 0) {
          return 40;
        }
        if (lane === 1) {
          return -30;
        }
        return 10;
      },
      y: (_i, el) => {
        const index = Number((el as HTMLElement).dataset.particleIndex ?? "0");
        return 90 + (index % 5) * 18;
      },
      autoAlpha: 0,
      duration: 0.2,
      ease: "power1.inOut",
      force3D: true,
    },
    0.16,
  );
  tl.to(
    backdrop,
    { backgroundColor: "#f0eee7", duration: 0.2, ease: "none" },
    0.16,
  );

  // 0.36–0.48: meter entry (no overshoot).
  tl.to(
    meterWrap,
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.12,
      ease: "power2.out",
      force3D: true,
    },
    0.36,
  );

  // 0.44–0.72: arc + number share one score model.
  tl.to(
    model,
    {
      score: gaugeContent.value,
      duration: 0.28,
      ease: "power1.inOut",
      onUpdate: () => setScore(model.score),
    },
    0.44,
  );

  // 0.64–0.80: explanation enters.
  tl.to(
    heading,
    { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" },
    0.64,
  );
  tl.to(
    description,
    { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" },
    0.7,
  );
  tl.to(
    honesty,
    { autoAlpha: 1, y: 0, duration: 0.08, ease: "power2.out" },
    0.74,
  );

  // 0.80–1.00: readable hold (dummy clock already covers).
  return tl;
}

/** Final readable state for reduced-motion / short-viewport fallback. */
export function revealGaugeStatic(gsapApi: GsapLike, scene: Element) {
  const backdrop = scene.querySelector("[data-score-backdrop]");
  const meterWrap = scene.querySelector("[data-score-meter-wrap]");
  const arc = scene.querySelector<SVGPathElement>("[data-score-arc]");
  const valueNode = scene.querySelector("[data-score-value]");
  const heading = scene.querySelector("[data-score-heading]");
  const description = scene.querySelector("[data-score-description]");
  const honesty = scene.querySelector("[data-score-honesty]");
  const particles = scene.querySelectorAll("[data-score-particle]");

  gsapApi.set(backdrop, { backgroundColor: "#f0eee7" });
  gsapApi.set(particles, { autoAlpha: 0 });
  gsapApi.set([meterWrap, heading, description, honesty], {
    autoAlpha: 1,
    y: 0,
    scale: 1,
  });
  if (valueNode) {
    valueNode.textContent = String(gaugeContent.value);
  }
  if (arc) {
    arc.style.opacity = "1";
    arc.style.strokeDashoffset = String(100 - gaugeContent.value);
  }
}
