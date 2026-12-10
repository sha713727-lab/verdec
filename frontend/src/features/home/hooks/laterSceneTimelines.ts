import type gsap from "gsap";

type GsapLike = typeof gsap;

export function createProcessTimeline(
  gsapApi: GsapLike,
  scene: Element,
): gsap.core.Timeline {
  const tl = gsapApi.timeline({ paused: true });
  const dashboard = scene.querySelector("[data-dashboard]");
  const cards = scene.querySelectorAll("[data-process-card]");
  if (dashboard) {
    tl.to(dashboard, {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      duration: 0.9,
      ease: "power2.out",
      force3D: true,
    });
  }
  tl.to({}, { duration: 0.15 });
  tl.to(cards, {
    autoAlpha: 1,
    y: 0,
    duration: 0.45,
    stagger: 0.28,
    force3D: true,
  });
  // Short settle — pin releases soon after the last card lands.
  tl.to({}, { duration: 0.1 });
  return tl;
}

export function createEnquiryTimeline(
  gsapApi: GsapLike,
  scene: Element,
): gsap.core.Timeline {
  const tl = gsapApi.timeline({ paused: true });
  const note = scene.querySelector("[data-enquiry-note]");
  const title = scene.querySelector("[data-enquiry-title]");
  const italic = scene.querySelector("[data-enquiry-italic]");
  const line = scene.querySelector("[data-timeline-line]");
  const startDot = scene.querySelector("[data-timeline-dot-start]");
  const endDot = scene.querySelector("[data-timeline-dot-end]");
  const startLabel = scene.querySelector("[data-timeline-label-start]");
  const endLabel = scene.querySelector("[data-timeline-label-end]");
  const cta = scene.querySelector("[data-enquiry-cta]");

  tl.to(scene, {
    backgroundColor: "#0f1322",
    color: "#f1efe8",
    duration: 0.7,
    ease: "power1.inOut",
  });
  tl.to(
    [note, title, italic],
    { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.14, force3D: true },
    "-=0.25",
  );
  if (line) {
    tl.to(line, { strokeDashoffset: 0, duration: 0.95, ease: "none" });
  }
  if (startDot) {
    tl.to(startDot, { autoAlpha: 1, scale: 1, duration: 0.25 }, "-=0.7");
  }
  if (startLabel) {
    tl.to(startLabel, { autoAlpha: 1, duration: 0.25 }, "<");
  }
  if (endDot) {
    tl.to(
      endDot,
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.3,
        ease: "back.out(1.8)",
        force3D: true,
      },
      "+=0.28",
    );
  }
  if (endLabel) {
    tl.to(endLabel, { autoAlpha: 1, duration: 0.25 }, "<");
  }
  if (cta) {
    tl.to(
      cta,
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.15)",
        force3D: true,
      },
      "+=0.2",
    );
  }
  tl.to({}, { duration: 0.2 });
  return tl;
}
