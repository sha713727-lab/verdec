import type { WorkTile } from "../model/workMessageTypes";
import type { WorkMetrics } from "./workPoseAt";

const CONTROL_SELECTOR =
  "button,a,input,select,textarea,[data-work-interactive]";

export type MeasurableTile = {
  face: HTMLElement;
  w: number;
  h: number;
  radius: number;
  tailX: number;
  tailY: number;
  tailW: number;
  tailH: number;
  tailPoly: readonly (readonly [number, number])[];
};

const TAIL_UNITS = [
  [0.15, 0],
  [1, 0],
  [0, 1],
  [0.28, 0.55],
] as const;

/** Layout-only face/tail metric cache — never call from pointer handlers. */
export function measureTileFaces(
  stage: HTMLElement,
  tiles: MeasurableTile[],
): { metrics: WorkMetrics; controls: HTMLElement[]; width: number } {
  const width = stage.clientWidth;
  const mobile = width < 768;
  const U = width / 1426;
  const field =
    stage.querySelector<HTMLElement>("[data-work-bubble-field]") ?? stage;
  const fieldW = Math.max(field.clientWidth || width, 1);
  const fieldH = Math.max(
    field.clientHeight || (mobile ? Math.round(width * 1.45) : width),
    1,
  );
  // Mobile: finish B→A while the hero/bubble field still fills the viewport.
  const scrollStart = mobile ? window.innerHeight * 0.55 : 80 * U;
  const span = mobile ? window.innerHeight * 0.55 : 81 * U;
  let fieldLeft = 0;
  let fieldTop = 0;
  if (mobile && field !== stage) {
    const stageBox = stage.getBoundingClientRect();
    const fieldBox = field.getBoundingClientRect();
    fieldLeft = fieldBox.left - stageBox.left;
    fieldTop = fieldBox.top - stageBox.top;
  }
  const metrics: WorkMetrics = {
    width,
    U,
    mobile,
    span,
    scrollStart,
    fieldW,
    fieldH,
    fieldLeft,
    fieldTop,
  };
  for (const tile of tiles) {
    const cs = getComputedStyle(tile.face);
    const tail = getComputedStyle(tile.face, "::after");
    tile.w = Number.parseFloat(cs.width);
    tile.h = Number.parseFloat(cs.height);
    tile.radius = Number.parseFloat(cs.borderTopLeftRadius);
    tile.tailW = Number.parseFloat(tail.width) || 0;
    tile.tailH = Number.parseFloat(tail.height) || 0;
    tile.tailX = Number.parseFloat(tail.left) || 0;
    tile.tailY = tile.h - (Number.parseFloat(tail.bottom) || 0) - tile.tailH;
    tile.tailPoly = TAIL_UNITS.map(
      ([x, y]) =>
        [tile.tailX + x * tile.tailW, tile.tailY + y * tile.tailH] as const,
    );
    if (
      ![tile.w, tile.h, tile.radius].every(Number.isFinite) ||
      tile.w <= 0 ||
      tile.h <= 0
    ) {
      throw new Error("Invalid face metrics");
    }
  }
  return {
    metrics,
    controls: [...stage.querySelectorAll<HTMLElement>(CONTROL_SELECTOR)],
    width,
  };
}

export function buildTileRuntimes(
  stage: HTMLElement,
  manifest: readonly WorkTile[],
) {
  const nodes = [...stage.querySelectorAll<HTMLElement>("[data-tile]")];
  const entries = new Map(manifest.map((tile) => [tile.id, tile]));
  if (nodes.length !== 33 || entries.size !== 33) {
    throw new Error("Expected 33 unique tiles");
  }
  const tiles = nodes.map((el, i) => {
    const t = entries.get(el.dataset.tile ?? "");
    const face = el.querySelector<HTMLElement>("[data-face]");
    if (!t || !face) {
      throw new Error("Missing manifest or face");
    }
    return {
      el,
      face,
      t,
      i,
      state: 0 as 0 | 1 | 2 | 3,
      anim: null as Animation | null,
      restoreTimer: null as ReturnType<typeof setTimeout> | null,
      transform: "",
      next: "",
      cx: 0,
      cy: 0,
      cos: 1,
      sin: 0,
      w: 0,
      h: 0,
      radius: 0,
      tailX: 0,
      tailY: 0,
      tailW: 0,
      tailH: 0,
      tailPoly: [] as readonly (readonly [number, number])[],
    };
  });
  if (new Set(tiles.map((tile) => tile.t.id)).size !== 33) {
    throw new Error("Duplicate rendered ID");
  }
  const order = tiles.slice().sort((a, b) => b.t.z - a.t.z || b.i - a.i);
  return { tiles, order };
}

export { CONTROL_SELECTOR };
