import type gsap from "gsap";

type GsapLike = typeof gsap;

export function createConversationTimeline(
  gsapApi: GsapLike,
  scene: Element,
): gsap.core.Timeline {
  const tl = gsapApi.timeline({ paused: true });
  const title = scene.querySelector("[data-hero-title]");
  const cue = scene.querySelector("[data-scroll-cue]");
  const note = scene.querySelector("[data-swarm-note]");
  const bubbles = scene.querySelectorAll("[data-prompt-bubble]");
  const question = scene.querySelector("[data-typed-question]");
  const answer = scene.querySelector("[data-typed-answer]");
  const tags = scene.querySelectorAll("[data-float-tag]");
  const verdict = scene.querySelector("[data-verdict]");
  const highlights = scene.querySelectorAll("[data-answer-highlight]");

  tl.to({}, { duration: 0.28 });
  if (title) {
    tl.to(title, {
      autoAlpha: 0,
      y: -70,
      scale: 0.96,
      duration: 0.55,
      ease: "power2.in",
      force3D: true,
    });
  }
  if (cue) {
    tl.to(cue, { autoAlpha: 0, duration: 0.35, ease: "power2.in" }, "<");
  }
  if (note) {
    tl.to(note, { autoAlpha: 1, duration: 0.25 });
  }

  const isNarrow = window.matchMedia("(max-width: 820px)").matches;
  const visibleBubbles = Array.from(bubbles).filter((node, index) => {
    if (isNarrow && index >= 6) {
      return false;
    }
    return (node as HTMLElement).style.display !== "none";
  });

  visibleBubbles.forEach((node, order) => {
    const el = node as HTMLElement;
    const targetScale = Number(el.dataset.bubbleScale ?? "1");
    const targetAlpha = targetScale > 0.9 ? 1 : 0.65;
    tl.to(
      el,
      {
        autoAlpha: targetAlpha,
        scale: targetScale,
        duration: 0.4,
        ease: "back.out(1.6)",
        force3D: true,
      },
      order === 0 ? "-=0.1" : `<+=${0.09}`,
    );
  });

  tl.to(visibleBubbles, {
    y: (_i, el) =>
      (Number((el as HTMLElement).dataset.bubbleIndex ?? "0") % 2 === 0
        ? 12
        : -14),
    duration: isNarrow ? 0.9 : 0.45,
    ease: "none",
  });
  if (note) {
    tl.to(note, { autoAlpha: 0, duration: 0.25 });
  }
  tl.to(visibleBubbles, {
    autoAlpha: 0,
    scale: 0.3,
    x: (_i, el) => {
      const index = Number((el as HTMLElement).dataset.bubbleIndex ?? "0");
      const lane = index % 3;
      const amount = isNarrow ? 200 : 420;
      if (lane === 0) {
        return -amount;
      }
      if (lane === 1) {
        return amount;
      }
      return 0;
    },
    y: (_i, el) =>
      (Number((el as HTMLElement).dataset.bubbleIndex ?? "0") % 2 === 0
        ? 340
        : -320),
    duration: 0.6,
    stagger: { amount: 0.36, from: "random" },
    ease: "power2.in",
    force3D: true,
  });
  if (question) {
    tl.to(question, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.42,
      ease: "back.out(1.35)",
      force3D: true,
    });
  }
  if (answer) {
    tl.to(answer, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: "power2.out",
      force3D: true,
    });
  }
  tl.to({}, { duration: 0.12 });
  highlights.forEach((node, index) => {
    tl.to(
      node,
      { "--hl": 1, duration: 0.65, ease: "power1.inOut" },
      index === 0 ? ">" : "<0.4",
    );
  });
  if (tags.length) {
    tags.forEach((tag) => {
      const rotate = Number(
        (tag as HTMLElement).dataset.tagRotate ?? "0",
      );
      gsapApi.set(tag, { rotation: rotate, force3D: true });
    });
    // Bring all three in together so none are missed mid-scrub.
    tl.to(
      tags,
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "back.out(1.4)",
        force3D: true,
      },
      "+=0.12",
    );
  }
  tl.to({}, { duration: 0.2 });
  tl.to([answer, ...Array.from(tags)], {
    autoAlpha: 0.12,
    scale: 0.96,
    duration: 0.45,
    ease: "power2.inOut",
  });
  if (verdict) {
    tl.to(
      verdict,
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.38,
        ease: "power2.out",
        force3D: true,
      },
      "-=0.28",
    );
  }
  // Short settle only — long empty pin after verdict feels like dead scroll.
  tl.to({}, { duration: 0.18 });
  return tl;
}
