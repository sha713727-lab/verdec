export type SwarmBubbleLayout = {
  left: string;
  top: string;
  scale: number;
};

/** Desktop scatter matching the audited reference composition. */
export const desktopBubbleLayout: readonly SwarmBubbleLayout[] = [
  { left: "5%", top: "12%", scale: 0.85 },
  { left: "34%", top: "7%", scale: 1.05 },
  { left: "64%", top: "11%", scale: 0.75 },
  { left: "78%", top: "22%", scale: 1.0 },
  { left: "7%", top: "34%", scale: 1.1 },
  { left: "72%", top: "40%", scale: 0.8 },
  { left: "26%", top: "28%", scale: 0.7 },
  { left: "48%", top: "22%", scale: 0.95 },
  { left: "10%", top: "58%", scale: 0.9 },
  { left: "38%", top: "52%", scale: 0.8 },
  { left: "66%", top: "62%", scale: 1.05 },
  { left: "46%", top: "76%", scale: 0.75 },
] as const;

/** ≤820px — six bubbles only. */
export const mobileBubbleLayout: readonly SwarmBubbleLayout[] = [
  { left: "4%", top: "13%", scale: 0.95 },
  { left: "38%", top: "24%", scale: 0.8 },
  { left: "8%", top: "37%", scale: 1.05 },
  { left: "34%", top: "50%", scale: 0.85 },
  { left: "6%", top: "63%", scale: 0.9 },
  { left: "30%", top: "76%", scale: 1.0 },
] as const;

export function bubbleOpacityForScale(scale: number): number {
  return scale > 0.9 ? 1 : 0.65;
}

export function resolveBubbleLayout(isNarrow: boolean): readonly SwarmBubbleLayout[] {
  return isNarrow ? mobileBubbleLayout : desktopBubbleLayout;
}
