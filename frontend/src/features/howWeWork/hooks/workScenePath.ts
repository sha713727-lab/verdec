import { hitTile } from "./workHitMath";

export const PATH_LIMIT = 64;

export type PathPoint = { x: number; y: number; id: number };

export type HitCandidate = {
  state: 0 | 1 | 2 | 3;
  cx: number;
  cy: number;
  cos: number;
  sin: number;
  w: number;
  h: number;
  radius: number;
  tailX: number;
  tailY: number;
  tailW: number;
  tailH: number;
  tailPoly: readonly (readonly [number, number])[];
};

function samplePoint<T extends HitCandidate>(
  vx: number,
  vy: number,
  exclusions: DOMRect[],
  stageRect: DOMRect,
  order: readonly T[],
): T | null {
  if (
    vx < 0 ||
    vy < 0 ||
    vx >= window.innerWidth ||
    vy >= window.innerHeight ||
    vx < stageRect.left ||
    vx >= stageRect.right ||
    vy < stageRect.top ||
    vy >= stageRect.bottom
  ) {
    return null;
  }
  if (
    exclusions.some(
      (box) =>
        vx >= box.left &&
        vx <= box.right &&
        vy >= box.top &&
        vy <= box.bottom,
    )
  ) {
    return null;
  }
  const x = vx - stageRect.left;
  const y = vy - stageRect.top;
  for (const candidate of order) {
    if (candidate.state === 2 || !hitTile(candidate, x, y)) {
      continue;
    }
    // Erasing faces still block; only intact tiles enter the hit set.
    return candidate.state === 0 ? candidate : null;
  }
  return null;
}

/** Arc-length resample path → at most PATH_LIMIT hits this frame. */
export function collectHitsFromPath<T extends HitCandidate>(
  path: PathPoint[],
  stageRect: DOMRect,
  exclusions: DOMRect[],
  order: readonly T[],
): Set<T> {
  const hits = new Set<T>();
  const queued = path.splice(0, path.length);
  if (queued.length === 1 && queued[0]) {
    const hit = samplePoint(queued[0].x, queued[0].y, exclusions, stageRect, order);
    if (hit) {
      hits.add(hit);
    }
    return hits;
  }
  if (queued.length < 2) {
    return hits;
  }
  const lengths = [0];
  for (let i = 1; i < queued.length; i += 1) {
    const prev = queued[i - 1]!;
    const curr = queued[i]!;
    lengths.push(
      lengths[i - 1]! + Math.hypot(curr.x - prev.x, curr.y - prev.y),
    );
  }
  const total = lengths[lengths.length - 1] ?? 0;
  if (total <= 0) {
    return hits;
  }
  const n = Math.min(PATH_LIMIT - 1, Math.max(1, Math.ceil(total / 8)));
  let j = 1;
  for (let i = 0; i <= n; i += 1) {
    const s = (total * i) / n;
    while (j < lengths.length - 1 && (lengths[j] ?? 0) < s) {
      j += 1;
    }
    const a = queued[j - 1]!;
    const b = queued[j]!;
    const span = Math.max((lengths[j] ?? 0) - (lengths[j - 1] ?? 0), 1e-9);
    const f = (s - (lengths[j - 1] ?? 0)) / span;
    const hit = samplePoint(
      a.x + (b.x - a.x) * f,
      a.y + (b.y - a.y) * f,
      exclusions,
      stageRect,
      order,
    );
    if (hit) {
      hits.add(hit);
    }
  }
  return hits;
}

export function pushPathPoint(path: PathPoint[], point: PathPoint) {
  if (path.length === PATH_LIMIT) {
    path.splice(1, 1);
  }
  path.push(point);
}
