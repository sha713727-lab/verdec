import { TILES } from "../model/workMessageManifest";
import { refreshWorkLayout } from "./refreshWorkLayout";
import {
  destroyTileMotion,
  resetTiles,
  startTileFade,
} from "./workSceneFade";
import { setTileLayerHint, syncWorkVideo } from "./workSceneLayers";
import { buildTileRuntimes, measureTileFaces } from "./workSceneMeasure";
import {
  collectHitsFromPath,
  pushPathPoint,
  type PathPoint,
} from "./workScenePath";
import {
  buildTileLerpCache,
  progressFromTop,
  type TileLerpCache,
  type WorkMetrics,
} from "./workPoseAt";
import { writeWorkTilePoses } from "./workSceneWritePoses";

const PATH_SAMPLE_LIMIT = 64;
const SCROLL_KEEPALIVE_MS = 160;

export type FastWorkSceneController = {
  invalidateScroll: () => void;
  invalidateSize: () => void;
  destroy: () => void;
};

type RuntimeTile = ReturnType<typeof buildTileRuntimes>["tiles"][number] & {
  lerp: TileLerpCache;
};

export function installFastWorkScene(
  stage: HTMLElement,
): FastWorkSceneController {
  const built = buildTileRuntimes(stage, TILES);
  const tiles = built.tiles as RuntimeTile[];
  const { order } = built;
  const seedMetrics: WorkMetrics = {
    width: 1426,
    U: 1,
    mobile: false,
    span: 81,
    scrollStart: 80,
    fieldW: 1426,
    fieldH: 820,
    fieldLeft: 0,
    fieldTop: 0,
  };
  for (const tile of tiles) {
    tile.lerp = buildTileLerpCache(tile.t, seedMetrics);
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");

  let alive = true;
  let raf = 0;
  let scrollDirty = true;
  let sizeDirty = true;
  let visit = false;
  let layersHot = false;
  let rect: DOMRect | null = null;
  let metrics: WorkMetrics | null = null;
  let controls: HTMLElement[] = [];
  let lastProgress = Number.NaN;
  let lastWidth = -1;
  let scrollUntil = 0;
  let last: PathPoint | null = null;
  const path: PathPoint[] = [];
  const video = stage.querySelector("video");
  let resumeVideo = false;

  const schedule = () => {
    if (alive && !raf) {
      raf = requestAnimationFrame(frame);
    }
  };
  const invalidateScroll = () => {
    scrollDirty = true;
    scrollUntil = performance.now() + SCROLL_KEEPALIVE_MS;
    schedule();
  };
  const invalidateSize = () => {
    sizeDirty = true;
    scrollDirty = true;
    schedule();
  };
  const clearPath = () => {
    last = null;
    path.length = 0;
  };
  const hint = (active: boolean) => {
    layersHot = setTileLayerHint(tiles, active, layersHot);
  };

  function writePoses(progress: number) {
    if (!metrics) {
      return;
    }
    writeWorkTilePoses(tiles, metrics, progress);
    lastProgress = progress;
  }

  function applyMetrics() {
    const measured = measureTileFaces(stage, tiles);
    metrics = measured.metrics;
    for (const tile of tiles) {
      tile.lerp = buildTileLerpCache(tile.t, metrics);
    }
    controls = measured.controls;
    lastWidth = measured.width;
    lastProgress = Number.NaN;
  }

  function frame() {
    raf = 0;
    if (!alive) {
      return;
    }
    const now = performance.now();
    const trackingScroll = now < scrollUntil;
    const hasPath = path.length > 0;

    if (sizeDirty) {
      sizeDirty = false;
      refreshWorkLayout(stage);
      if (reduced.matches) {
        clearPath();
        hint(false);
        return;
      }
      applyMetrics();
      scrollDirty = true;
    }
    if (reduced.matches || !metrics) {
      clearPath();
      hint(false);
      return;
    }
    if (scrollDirty || trackingScroll || !rect) {
      rect = stage.getBoundingClientRect();
      scrollDirty = false;
    }
    const stageRect = rect;
    const visible =
      stageRect.bottom > 0 &&
      stageRect.top < window.innerHeight &&
      stageRect.right > 0 &&
      stageRect.left < window.innerWidth;
    if (!visible) {
      visit = false;
      clearPath();
      hint(false);
      resumeVideo = syncWorkVideo(video, false, resumeVideo, false);
      return;
    }
    if (!visit) {
      visit = true;
      const keepPath = path.slice();
      const keepLast = last;
      clearPath();
      resetTiles(tiles);
      lastProgress = Number.NaN;
      path.push(...keepPath);
      last = keepLast;
      hint(true);
    }
    const progress = progressFromTop(stageRect.top, metrics);
    if (progress !== lastProgress) {
      writePoses(progress);
    }
    if (hasPath) {
      const exclusions = controls.map((c) => c.getBoundingClientRect());
      for (const o of collectHitsFromPath(path, stageRect, exclusions, order)) {
        startTileFade(o, () => alive);
      }
    }
    resumeVideo = syncWorkVideo(video, true, resumeVideo, !reduced.matches);
    if (trackingScroll || path.length > 0) {
      schedule();
    }
  }

  function move(event: PointerEvent) {
    if (
      !alive ||
      reduced.matches ||
      !fine.matches ||
      !["mouse", "pen"].includes(event.pointerType) ||
      (event.pointerType === "pen" && event.buttons !== 0)
    ) {
      clearPath();
      return;
    }
    const coalesced = event.getCoalescedEvents?.();
    const samples = coalesced?.length
      ? coalesced.slice(-PATH_SAMPLE_LIMIT)
      : [event];
    for (const sampleEvent of samples) {
      const point: PathPoint = {
        x: sampleEvent.clientX,
        y: sampleEvent.clientY,
        id: event.pointerId,
      };
      if (last && last.id !== point.id) {
        clearPath();
      }
      if (last && point.x === last.x && point.y === last.y) {
        continue;
      }
      if (last && path.length === 0) {
        pushPathPoint(path, last);
      }
      pushPathPoint(path, point);
      last = point;
    }
    if (path.length) {
      schedule();
    }
  }

  function changeMotion() {
    clearPath();
    resetTiles(tiles);
    lastProgress = Number.NaN;
    hint(false);
    invalidateSize();
  }

  window.addEventListener("scroll", invalidateScroll, { passive: true });
  const resizeObserver = new ResizeObserver((entries) => {
    const width = entries[0]?.contentRect.width;
    if (width != null && Math.abs(width - lastWidth) > 0.5) {
      invalidateSize();
    }
  });
  resizeObserver.observe(stage);
  window.addEventListener("resize", invalidateSize, { passive: true });
  stage.addEventListener("pointermove", move, { passive: true });
  stage.addEventListener("pointerleave", clearPath, { passive: true });
  stage.addEventListener("pointercancel", clearPath, { passive: true });
  window.addEventListener("blur", clearPath);
  document.addEventListener("visibilitychange", clearPath);
  reduced.addEventListener("change", changeMotion);
  fine.addEventListener("change", clearPath);
  void document.fonts.ready.then(() => {
    if (alive) invalidateSize();
  });

  refreshWorkLayout(stage);
  if (!reduced.matches) {
    applyMetrics();
    rect = stage.getBoundingClientRect();
    writePoses(progressFromTop(rect.top, metrics!));
    scrollDirty = false;
    sizeDirty = false;
    hint(true);
  }
  schedule();

  return {
    invalidateScroll,
    invalidateSize,
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", invalidateScroll);
      window.removeEventListener("resize", invalidateSize);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", clearPath);
      stage.removeEventListener("pointercancel", clearPath);
      window.removeEventListener("blur", clearPath);
      document.removeEventListener("visibilitychange", clearPath);
      reduced.removeEventListener("change", changeMotion);
      fine.removeEventListener("change", clearPath);
      hint(false);
      destroyTileMotion(tiles);
      clearPath();
      stage.style.removeProperty("--u");
      stage.style.removeProperty("min-height");
    },
  };
}
