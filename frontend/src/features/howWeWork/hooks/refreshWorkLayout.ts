const BASE_WIDTH = 1426;

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

/**
 * Layout-only transaction: --u, fragment font fit, stage min-height.
 * Never call from the pointer/scroll hot path.
 */
export function refreshWorkLayout(stage: HTMLElement): number {
  const width = stage.clientWidth;
  if (width <= 0) {
    return 0;
  }
  const unit = width / BASE_WIDTH;
  stage.style.setProperty("--u", `${unit}px`);

  const fragments = [
    ...stage.querySelectorAll<HTMLElement>("[data-fragment]"),
  ];
  if (width < 768) {
    for (const fragment of fragments) {
      fragment.style.removeProperty("--fs");
    }
  } else {
    for (const fragment of fragments) {
      fragment.style.setProperty("--fs", "51.6");
    }
    const widths = fragments.map(
      (fragment) => fragment.getBoundingClientRect().width / unit,
    );
    for (let i = 0; i < fragments.length; i += 1) {
      const fragment = fragments[i];
      const measured = widths[i] ?? 1;
      if (!fragment) {
        continue;
      }
      const target = Number(fragment.dataset.target);
      const size = clamp((51.6 * target) / Math.max(measured, 1), 44, 62);
      fragment.style.setProperty("--fs", String(size));
    }
  }

  if (width < 768) {
    stage.style.removeProperty("min-height");
    return unit;
  }

  const media = stage.querySelector<HTMLElement>("[data-work-media]");
  const prose = stage.querySelector<HTMLElement>("[data-work-prose]");
  const mediaBottom = media
    ? media.offsetTop + media.offsetHeight + 64 * unit
    : 0;
  const proseBottom = prose
    ? prose.offsetTop + prose.offsetHeight + 64 * unit
    : 0;
  stage.style.minHeight = `${Math.max(820 * unit, mediaBottom, proseBottom)}px`;
  return unit;
}
