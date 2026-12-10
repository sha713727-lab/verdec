import type gsap from "gsap";

type GsapLike = typeof gsap;

/** Maps timeline seconds to pin travel. Higher = shorter runway. */
const PIN_DURATION_DIVISOR = 4.6;
/** Process scene ends sooner so the block settles a bit higher after reveals. */
const PROCESS_PIN_DURATION_DIVISOR = 5.8;
/** Conversation settles sooner after the verdict — less empty navy scroll. */
const CONVERSATION_PIN_DURATION_DIVISOR = 7.2;
const DEFAULT_STAGE_SHIFT_Y = -34;
const PROCESS_STAGE_SHIFT_Y = -72;
const CONVERSATION_STAGE_SHIFT_Y = -48;

function gaugePinDistance(probe: HTMLElement): number {
  const liveViewport =
    Math.max(
      probe.offsetHeight,
      window.innerHeight,
      document.documentElement.clientHeight,
    ) || 900;
  return Math.round(Math.min(1450, Math.max(900, liveViewport * 1.65)));
}

export function pinScene(
  _gsapApi: GsapLike,
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger,
  scene: Element,
  timeline: gsap.core.Timeline,
  probe: HTMLElement,
  isCoarse: boolean,
) {
  const duration = Math.max(timeline.duration(), 1);
  const sceneName = (scene as HTMLElement).dataset.scene;
  const isGauge = sceneName === "gauge";
  const isProcess = sceneName === "process";
  const isConversation = sceneName === "conversation";
  const stage = scene.querySelector("[data-score-stage]") ?? scene;
  const pinDivisor = isProcess
    ? PROCESS_PIN_DURATION_DIVISOR
    : isConversation
      ? CONVERSATION_PIN_DURATION_DIVISOR
      : PIN_DURATION_DIVISOR;
  const stageShiftY = isProcess
    ? PROCESS_STAGE_SHIFT_Y
    : isConversation
      ? CONVERSATION_STAGE_SHIFT_Y
      : DEFAULT_STAGE_SHIFT_Y;

  // Drift the inner layer only — never tween transform on the pinned section.
  const shift = scene.querySelector("[data-stage-shift]");
  if (shift && !isGauge) {
    timeline.to(
      shift,
      {
        y: stageShiftY,
        ease: "none",
        duration,
        force3D: true,
      },
      0,
    );
  }

  if (isGauge) {
    const shortViewport = window.innerHeight < 650;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || shortViewport || reduced) {
      // Normal-flow fallback: timeline still scrubbed lightly without a long pin.
      const el = scene as HTMLElement;
      el.style.minHeight = "100svh";
      ScrollTrigger.create({
        animation: timeline,
        trigger: scene,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 0.4,
        invalidateOnRefresh: true,
      });
      return;
    }

    ScrollTrigger.create({
      animation: timeline,
      trigger: scene,
      start: "top top",
      end: () => `+=${gaugePinDistance(probe)}`,
      pin: stage,
      pinSpacing: true,
      pinType: "transform",
      scrub: 0.55,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    });
    return;
  }

  if (isCoarse) {
    const heightSvh = Math.round(
      (1 + (duration / pinDivisor) * 0.75) * 100,
    );
    const el = scene as HTMLElement;
    el.style.minHeight = `${heightSvh}svh`;
    el.style.position = "sticky";
    el.style.top = isProcess ? "72px" : "0";
    ScrollTrigger.create({
      animation: timeline,
      trigger: scene,
      start: isProcess ? "top 72px" : "top top",
      end: "bottom bottom",
      scrub: 0.4,
      invalidateOnRefresh: true,
    });
    return;
  }

  ScrollTrigger.create({
    animation: timeline,
    trigger: scene,
    start: isProcess ? "top 64px" : "top top",
    end: () => {
      const liveViewport =
        Math.max(
          probe.offsetHeight,
          window.innerHeight,
          document.documentElement.clientHeight,
        ) || 900;
      return `+=${Math.round(liveViewport * (duration / pinDivisor))}`;
    },
    pin: true,
    pinType: "transform",
    scrub: true,
    anticipatePin: 0,
    invalidateOnRefresh: true,
  });
}
