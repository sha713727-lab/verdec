export type ParticleAnchor = {
  left: number;
  top: number;
  size: number;
  alpha: number;
};

/** Spec anchors (% of scene) — upper field only; lower region stays clear. */
const primaryAnchors: readonly Omit<ParticleAnchor, "size" | "alpha">[] = [
  { left: 7, top: 21 },
  { left: 14, top: 12 },
  { left: 14, top: 16 },
  { left: 20, top: 42 },
  { left: 21, top: 26 },
  { left: 31, top: 34 },
  { left: 36, top: 10 },
  { left: 47, top: 36 },
  { left: 49, top: 16 },
  { left: 50, top: 24 },
  { left: 58, top: 40 },
  { left: 59, top: 30 },
  { left: 61, top: 26 },
  { left: 63, top: 12 },
  { left: 65, top: 16 },
  { left: 66, top: 10 },
  { left: 66, top: 20 },
  { left: 70, top: 12 },
  { left: 70, top: 42 },
  { left: 76, top: 35 },
] as const;

const fillerAnchors: readonly Omit<ParticleAnchor, "size" | "alpha">[] = [
  { left: 10, top: 28 },
  { left: 18, top: 8 },
  { left: 27, top: 18 },
  { left: 33, top: 40 },
  { left: 42, top: 14 },
  { left: 44, top: 28 },
  { left: 54, top: 8 },
  { left: 57, top: 18 },
  { left: 72, top: 24 },
  { left: 80, top: 18 },
  { left: 12, top: 38 },
  { left: 38, top: 22 },
] as const;

function unit(index: number, salt: number): number {
  const raw = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return raw - Math.floor(raw);
}

function withStyle(
  anchors: readonly Omit<ParticleAnchor, "size" | "alpha">[],
  offset: number,
): ParticleAnchor[] {
  return anchors.map((anchor, index) => {
    const i = offset + index;
    return {
      ...anchor,
      size: Math.round(4 + unit(i, 1) * 14),
      alpha: Math.round((0.25 + unit(i, 2) * 0.75) * 100) / 100,
    };
  });
}

export function buildScoreParticles(isNarrow: boolean): ParticleAnchor[] {
  const primary = withStyle(primaryAnchors, 0);
  if (isNarrow) {
    return primary.slice(0, 16);
  }
  return [...primary, ...withStyle(fillerAnchors, primary.length)];
}
