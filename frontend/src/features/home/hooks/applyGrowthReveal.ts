import { getGrowthLayout } from "../model/growthChartGeometry";

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function ramp(progress: number, start: number, end: number): number {
  if (end <= start) {
    return progress >= end ? 1 : 0;
  }
  return clamp((progress - start) / (end - start));
}

/** Drive the growth chart clip/markers from normalized progress 0–1. */
export function applyGrowthReveal(
  root: SVGSVGElement,
  raw: number,
  isMobile: boolean,
) {
  const layout = getGrowthLayout(isMobile);
  const progress = clamp(raw);
  const lineClip = root.querySelector<SVGRectElement>("[data-line-clip]");
  const areaClip = root.querySelector<SVGRectElement>("[data-area-clip]");
  const stroke = root.querySelector<SVGGElement>("[data-stroke]");
  const dots = Array.from(
    root.querySelectorAll<SVGCircleElement>("[data-point]"),
  );

  if (lineClip) {
    const extra = progress === 1 ? layout.lineClipPad : 0;
    lineClip.setAttribute(
      "width",
      String(layout.lineClipPad + layout.plotSpan * progress + extra),
    );
  }
  if (areaClip) {
    areaClip.setAttribute(
      "width",
      String(layout.plotSpan * clamp(progress / 0.82)),
    );
  }
  if (stroke) {
    stroke.style.opacity = progress > 0 ? "1" : "0";
  }

  dots.forEach((dot, index) => {
    const stop = index / 5;
    let alpha = 0;
    if (index === 0) {
      alpha = 1;
    } else if (index === 5) {
      alpha = ramp(progress, 0.72, 0.79);
    } else {
      alpha = ramp(progress, stop - 0.02, stop);
    }
    dot.style.opacity = String(alpha);
  });
}
