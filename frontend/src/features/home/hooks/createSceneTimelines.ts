import type gsap from "gsap";

import { createConversationTimeline } from "./earlySceneTimelines";
import { createGaugeTimeline } from "./gaugeSceneTimeline";
import {
  createEnquiryTimeline,
  createProcessTimeline,
} from "./laterSceneTimelines";
import { pinScene } from "./pinScene";

type GsapLike = typeof gsap;

export function attachPinnedScenes(
  gsapApi: GsapLike,
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger,
  root: HTMLElement,
  probe: HTMLElement,
  isCoarse: boolean,
) {
  const builders = [
    ["conversation", createConversationTimeline],
    ["gauge", createGaugeTimeline],
    ["process", createProcessTimeline],
    ["enquiry", createEnquiryTimeline],
  ] as const;

  for (const [name, builder] of builders) {
    const scene = root.querySelector(`[data-scene="${name}"]`);
    if (!scene) {
      continue;
    }
    const timeline = builder(gsapApi, scene);
    pinScene(gsapApi, ScrollTrigger, scene, timeline, probe, isCoarse);
  }
}
