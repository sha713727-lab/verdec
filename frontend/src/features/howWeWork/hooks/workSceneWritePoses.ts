import { poseFromProgress, type TileLerpCache, type WorkMetrics } from "./workPoseAt";

const RAD = Math.PI / 180;

type PoseTile = {
  state: 0 | 1 | 2 | 3;
  lerp: TileLerpCache;
  cx: number;
  cy: number;
  cos: number;
  sin: number;
  w: number;
  h: number;
  transform: string;
  el: HTMLElement;
};

/** Apply B↔A poses. Hit coords stay stage-relative; transform is field-local on mobile. */
export function writeWorkTilePoses(
  tiles: PoseTile[],
  metrics: WorkMetrics,
  progress: number,
): void {
  for (const tile of tiles) {
    if (tile.state !== 0) {
      continue;
    }
    const pose = poseFromProgress(tile.lerp, metrics, progress);
    tile.cx = pose.cx + metrics.fieldLeft;
    tile.cy = pose.cy + metrics.fieldTop;
    tile.cos = Math.cos(pose.angle * RAD);
    tile.sin = Math.sin(pose.angle * RAD);
    const next = `translate3d(${pose.cx - tile.w / 2}px,${pose.cy - tile.h / 2}px,0) rotate(${pose.angle}deg)`;
    if (tile.transform === next) {
      continue;
    }
    tile.el.style.transform = next;
    tile.transform = next;
  }
}
