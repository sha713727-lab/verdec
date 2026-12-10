type LayerTile = { el: HTMLElement };

export function setTileLayerHint(tiles: LayerTile[], active: boolean, wasHot: boolean) {
  if (wasHot === active) {
    return active;
  }
  for (const tile of tiles) {
    if (active) {
      tile.el.style.willChange = "transform";
    } else {
      tile.el.style.removeProperty("will-change");
    }
  }
  return active;
}

export function syncWorkVideo(
  video: HTMLVideoElement | null,
  visible: boolean,
  resume: boolean,
  allowAutoplay: boolean,
): boolean {
  if (!video) {
    return resume;
  }
  if (!visible && !video.paused) {
    video.pause();
    return true;
  }
  if (visible && resume && allowAutoplay) {
    void video.play().catch(() => undefined);
    return false;
  }
  return resume;
}
