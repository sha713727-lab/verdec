import type { WorkTile } from "../model/workMessageTypes";

export const WORK_ARTBOARD_W = 1426;
export const WORK_ARTBOARD_H = 820;

export type WorkMetrics = {
  width: number;
  U: number;
  mobile: boolean;
  span: number;
  scrollStart: number;
  fieldW: number;
  fieldH: number;
  fieldLeft: number;
  fieldTop: number;
};

export type WorkPoseResult = {
  cx: number;
  cy: number;
  angle: number;
};

export type TileLerpCache = {
  bCx: number;
  bCy: number;
  bAngle: number;
  dCx: number;
  dCy: number;
  dAngle: number;
};

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

/** Scroll progress for B↔A. `top` is stage getBoundingClientRect().top. */
export function progressFromTop(top: number, metrics: WorkMetrics): number {
  return clamp((metrics.scrollStart - top) / metrics.span, 0, 1);
}

export function buildTileLerpCache(
  tile: WorkTile,
  metrics: WorkMetrics,
): TileLerpCache {
  if (metrics.mobile) {
    // Stretch artboard into the bubble field so the full collage fills the hero.
    const sx = metrics.fieldW / WORK_ARTBOARD_W;
    const sy = metrics.fieldH / WORK_ARTBOARD_H;
    return {
      bCx: tile.B[0] * sx,
      bCy: tile.B[1] * sy,
      bAngle: tile.B[2],
      dCx: (tile.A[0] - tile.B[0]) * sx,
      dCy: (tile.A[1] - tile.B[1]) * sy,
      dAngle: tile.A[2] - tile.B[2],
    };
  }
  const u = metrics.U;
  return {
    bCx: tile.B[0] * u,
    bCy: tile.B[1] * u,
    bAngle: tile.B[2],
    dCx: (tile.A[0] - tile.B[0]) * u,
    dCy: (tile.A[1] - tile.B[1]) * u,
    dAngle: tile.A[2] - tile.B[2],
  };
}

/** Pure pose from cached deltas — no layout reads. */
export function poseFromProgress(
  cache: TileLerpCache,
  _metrics: WorkMetrics,
  progress: number,
): WorkPoseResult {
  return {
    cx: cache.bCx + cache.dCx * progress,
    cy: cache.bCy + cache.dCy * progress,
    angle: cache.bAngle + cache.dAngle * progress,
  };
}
