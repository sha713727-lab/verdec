"use client";

import { useEffect, type MutableRefObject, type RefObject } from "react";

import { applyGrowthReveal } from "./applyGrowthReveal";

type EvidenceMotionRefs = {
  rootRef: RefObject<HTMLElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  graphRef: RefObject<HTMLDivElement | null>;
  svgRef: RefObject<SVGSVGElement | null>;
  rankingRef: RefObject<HTMLDivElement | null>;
  statRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  fillRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  isMobile: boolean;
};

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function part(progress: number, start: number, end: number): number {
  if (end <= start) {
    return progress >= end ? 1 : 0;
  }
  return clamp((progress - start) / (end - start));
}

function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

function drift(progress: number): number {
  return (
    -6 * part(progress, 0.41, 0.48) -
    7 * part(progress, 0.58, 0.65) -
    11 * part(progress, 0.75, 0.83)
  );
}

function panel(
  progress: number,
  enter: [number, number],
  exit?: [number, number],
) {
  const incoming = part(progress, enter[0], enter[1]);
  const outgoing = exit ? part(progress, exit[0], exit[1]) : 0;
  return {
    opacity: incoming * (1 - outgoing),
    y: 22 * (1 - incoming) - 22 * outgoing,
  };
}

function canPinMotion(): boolean {
  return (
    window.matchMedia("(min-width: 1024px)").matches &&
    window.innerHeight >= 700 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function measureWatermarkDelta(
  stage: HTMLElement,
  graph: HTMLElement,
): number {
  const stageHeight = Math.min(
    stage.clientHeight || window.innerHeight,
    window.innerHeight,
  );
  const stageRect = stage.getBoundingClientRect();
  const plot = graph.querySelector<HTMLElement>("[data-evidence-plot]");
  const plotRect = (plot ?? graph).getBoundingClientRect();
  const baseGridTop = plotRect.top - stageRect.top;
  const originY = stageHeight / 2;
  const targetGridTop = (278 / 771) * stageHeight;
  const delta = targetGridTop - (originY + 0.94 * (baseGridTop - originY));
  return Number.isFinite(delta) ? delta : 0;
}

export function useEvidenceStoryMotion({
  rootRef,
  stageRef,
  graphRef,
  svgRef,
  rankingRef,
  statRefs,
  fillRefs,
  isMobile,
}: EvidenceMotionRefs) {
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const graph = graphRef.current;
    const svg = svgRef.current;
    if (!root || !stage || !graph || !svg) {
      return;
    }

    const stats = statRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    const ranking = rankingRef.current;
    const fills = fillRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    if (!ranking || stats.length < 3 || fills.length < 7) {
      applyGrowthReveal(svg, 1, isMobile);
      return;
    }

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

      if (!canPinMotion()) {
        applyGrowthReveal(svg, 1, isMobile);
        gsap.set([graph, ...stats, ranking], { clearProps: "all" });
        gsap.set(fills, { clearProps: "transform,transformOrigin" });
        return;
      }

      root.dataset.motion = "true";
      ScrollTrigger.refresh();

      let moveToWatermarkY = measureWatermarkDelta(stage, graph);
      const playhead = { p: 0 };
      const panels = [...stats, ranking];

      gsap.set(graph, { transformOrigin: "50% 50%", force3D: true });
      gsap.set(fills, { transformOrigin: "0% 50%", scaleX: 0 });
      gsap.set(panels, { opacity: 0, y: 22 });

      const render = (progress: number) => {
        applyGrowthReveal(svg, part(progress, 0, 0.2), isMobile);
        const handoff = part(progress, 0.25, 0.31);
        gsap.set(graph, {
          opacity: lerp(1, 0.07, handoff),
          scale: lerp(1, 0.94, handoff),
          y: handoff * moveToWatermarkY + drift(progress),
        });

        const states = [
          panel(progress, [0.25, 0.31], [0.41, 0.4485]),
          panel(progress, [0.4415, 0.48], [0.58, 0.6185]),
          panel(progress, [0.6115, 0.65], [0.75, 0.794]),
          panel(progress, [0.786, 0.83]),
        ];
        states.forEach((state, index) => {
          const el = panels[index];
          if (!el) {
            return;
          }
          gsap.set(el, { opacity: state.opacity, y: state.y });
        });

        const rankProgress = part(progress, 0.75, 0.83);
        fills.forEach((fill, index) => {
          gsap.set(fill, {
            scaleX: part(
              rankProgress,
              0.12 + index * 0.045,
              0.52 + index * 0.045,
            ),
          });
        });
      };

      render(0);

      const tween = gsap.to(playhead, {
        p: 1,
        duration: 1,
        ease: "none",
        onUpdate: () => render(playhead.p),
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 5.6)}`,
          pin: stage,
          pinSpacing: true,
          pinType: "transform",
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            moveToWatermarkY = measureWatermarkDelta(stage, graph);
            render(self.progress);
          },
        },
      });

      cleanup = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        delete root.dataset.motion;
        gsap.set([graph, ...panels], { clearProps: "all" });
        gsap.set(fills, { clearProps: "transform,transformOrigin" });
        applyGrowthReveal(svg, 1, isMobile);
      };
    };

    void boot();

    return () => {
      killed = true;
      cleanup?.();
    };
  }, [
    rootRef,
    stageRef,
    graphRef,
    svgRef,
    rankingRef,
    statRefs,
    fillRefs,
    isMobile,
  ]);
}
