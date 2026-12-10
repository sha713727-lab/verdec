import { FADE_KEYFRAMES, RESTORE_KEYFRAMES } from "./workHitMath";

/** Stay fully hidden before fading back in. */
const HIDDEN_MS = 2500;
const FADE_MS = 1000;

export type FadeableTile = {
  el: HTMLElement;
  state: 0 | 1 | 2 | 3;
  anim: Animation | null;
  restoreTimer: ReturnType<typeof setTimeout> | null;
  transform: string;
};

function clearTileMotion(tile: FadeableTile) {
  if (tile.restoreTimer != null) {
    clearTimeout(tile.restoreTimer);
    tile.restoreTimer = null;
  }
  const anim = tile.anim;
  tile.anim = null;
  anim?.cancel();
}

export function resetTiles(tiles: FadeableTile[]) {
  for (const tile of tiles) {
    clearTileMotion(tile);
    tile.state = 0;
    tile.el.dataset.state = "intact";
    tile.el.style.removeProperty("opacity");
    tile.transform = "";
  }
}

function restoreTile(tile: FadeableTile, isAlive: () => boolean) {
  if (!isAlive() || tile.state !== 2) {
    return;
  }
  tile.state = 3;
  tile.el.dataset.state = "restoring";
  tile.el.style.removeProperty("opacity");
  const anim = tile.el.animate(RESTORE_KEYFRAMES, {
    duration: FADE_MS,
    easing: "linear",
    fill: "forwards",
    composite: "replace",
  });
  tile.anim = anim;
  anim.onfinish = () => {
    if (!isAlive() || tile.anim !== anim) {
      return;
    }
    tile.state = 0;
    tile.el.dataset.state = "intact";
    tile.anim = null;
    anim.cancel();
    tile.el.style.removeProperty("opacity");
  };
}

export function startTileFade(
  tile: FadeableTile,
  isAlive: () => boolean,
): void {
  if (tile.state !== 0) {
    return;
  }
  clearTileMotion(tile);
  tile.state = 1;
  tile.el.dataset.state = "erasing";
  const anim = tile.el.animate(FADE_KEYFRAMES, {
    duration: FADE_MS,
    easing: "linear",
    fill: "forwards",
    composite: "replace",
  });
  tile.anim = anim;
  anim.onfinish = () => {
    if (!isAlive() || tile.anim !== anim) {
      return;
    }
    tile.state = 2;
    tile.el.dataset.state = "erased";
    tile.anim = null;
    anim.cancel();
    tile.restoreTimer = setTimeout(() => {
      tile.restoreTimer = null;
      restoreTile(tile, isAlive);
    }, HIDDEN_MS);
  };
}

export function destroyTileMotion(tiles: FadeableTile[]) {
  for (const tile of tiles) {
    clearTileMotion(tile);
    tile.el.style.removeProperty("transform");
    tile.el.style.removeProperty("opacity");
    tile.el.dataset.state = "intact";
    tile.state = 0;
  }
}
