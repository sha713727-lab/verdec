export type HitGeometry = {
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

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

export function roundedHit(
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
): boolean {
  if (x < 0 || y < 0 || x > w || y > h) {
    return false;
  }
  const r = Math.min(radius, w / 2, h / 2);
  const dx = x - clamp(x, r, w - r);
  const dy = y - clamp(y, r, h - r);
  return dx * dx + dy * dy <= r * r;
}

export function polygonHit(
  x: number,
  y: number,
  poly: readonly (readonly [number, number])[],
): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
    const a = poly[i];
    const b = poly[j];
    if (!a || !b) {
      continue;
    }
    const [ax, ay] = a;
    const [bx, by] = b;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) {
      inside = !inside;
    }
  }
  return inside;
}

/** Stage-local hit against rotated face + tail (no DOM queries). */
export function hitTile(geometry: HitGeometry, x: number, y: number): boolean {
  const dx = x - geometry.cx;
  const dy = y - geometry.cy;
  const lx = dx * geometry.cos + dy * geometry.sin + geometry.w / 2;
  const ly = -dx * geometry.sin + dy * geometry.cos + geometry.h / 2;
  if (roundedHit(lx, ly, geometry.w, geometry.h, geometry.radius)) {
    return true;
  }
  return (
    lx >= geometry.tailX &&
    lx <= geometry.tailX + geometry.tailW &&
    ly >= geometry.tailY &&
    ly <= geometry.tailY + geometry.tailH &&
    polygonHit(lx, ly, geometry.tailPoly)
  );
}

/** Quadratic in/out opacity keyframes — visually matches power1.inOut. */
export const FADE_KEYFRAMES: Keyframe[] = Array.from({ length: 41 }, (_, i) => {
  const t = i / 40;
  const q = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  return { offset: t, opacity: 1 - q };
});

/** Inverse of FADE_KEYFRAMES — 0 → 1 with the same curve. */
export const RESTORE_KEYFRAMES: Keyframe[] = FADE_KEYFRAMES.map((frame) => {
  const keyframe: Keyframe = {
    offset: frame.offset ?? 0,
    opacity: 1 - Number(frame.opacity ?? 0),
  };
  return keyframe;
});
