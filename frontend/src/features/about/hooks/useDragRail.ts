"use client";

import type { RefObject } from "react";

type GsapLike = typeof import("gsap").default;

type DragRailOptions = {
  root: HTMLElement;
  windowSel: string;
  trackSel: string;
  gsap: GsapLike;
  reduced: boolean;
  /** Continuous leftward loop (px/s). Gallery should move by default. */
  autoplaySpeed?: number;
  pauseOnHover?: boolean;
};

/** Pointer drag + inertia, optional seamless autoplay loop. */
export function initDragRail({
  root,
  windowSel,
  trackSel,
  gsap,
  reduced,
  autoplaySpeed = 0,
  pauseOnHover = true,
}: DragRailOptions): (() => void) | undefined {
  const win = root.querySelector<HTMLElement>(windowSel);
  const track = root.querySelector<HTMLElement>(trackSel);
  if (!win || !track) {
    return undefined;
  }

  if (reduced) {
    return undefined;
  }

  let x = 0;
  let velocity = 0;
  let dragging = false;
  let hovering = false;
  let lastPointer = 0;
  let lastTime = 0;
  let raf = 0;
  let autoplayRaf = 0;
  let lastAutoplayTs = 0;
  let isVisible = true;
  const half = () => {
    const sets = track.children;
    if (sets.length >= 2) {
      const first = sets[0] as HTMLElement;
      const style = getComputedStyle(track);
      const gap = Number.parseFloat(style.columnGap || style.gap || "0") || 0;
      return Math.max(1, first.offsetWidth + gap);
    }
    return Math.max(1, track.scrollWidth / 2);
  };

  const apply = () => {
    const span = half();
    if (span <= 0) {
      return;
    }
    while (x <= -span) x += span;
    while (x > 0) x -= span;
    gsap.set(track, { x });
  };

  const onResize = () => {
    apply();
  };

  const shouldAutoplay = () =>
    autoplaySpeed > 0 &&
    !dragging &&
    !hovering &&
    isVisible &&
    document.visibilityState === "visible";

  const autoplayTick = (now: number) => {
    if (!shouldAutoplay()) {
      lastAutoplayTs = now;
      autoplayRaf = window.requestAnimationFrame(autoplayTick);
      return;
    }
    if (!lastAutoplayTs) {
      lastAutoplayTs = now;
    }
    const dt = Math.min(48, now - lastAutoplayTs) / 1000;
    lastAutoplayTs = now;
    x -= autoplaySpeed * dt;
    apply();
    autoplayRaf = window.requestAnimationFrame(autoplayTick);
  };

  const startAutoplay = () => {
    if (autoplaySpeed <= 0) {
      return;
    }
    window.cancelAnimationFrame(autoplayRaf);
    lastAutoplayTs = 0;
    autoplayRaf = window.requestAnimationFrame(autoplayTick);
  };

  const decay = () => {
    if (dragging) {
      return;
    }
    velocity *= 0.92;
    x += velocity;
    apply();
    if (Math.abs(velocity) > 0.05) {
      raf = window.requestAnimationFrame(decay);
      return;
    }
    startAutoplay();
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) {
      return;
    }
    dragging = true;
    velocity = 0;
    lastPointer = event.clientX;
    lastTime = performance.now();
    win.setPointerCapture(event.pointerId);
    window.cancelAnimationFrame(raf);
    window.cancelAnimationFrame(autoplayRaf);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!dragging) {
      return;
    }
    const now = performance.now();
    const dx = event.clientX - lastPointer;
    const dt = Math.max(16, now - lastTime);
    x += dx;
    velocity = dx / (dt / 16);
    lastPointer = event.clientX;
    lastTime = now;
    apply();
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!dragging) {
      return;
    }
    dragging = false;
    try {
      win.releasePointerCapture(event.pointerId);
    } catch {
      // Already released.
    }
    raf = window.requestAnimationFrame(decay);
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      x += 80;
      apply();
    }
    if (event.key === "ArrowRight") {
      x -= 80;
      apply();
    }
  };

  const onEnter = () => {
    if (!pauseOnHover) {
      return;
    }
    hovering = true;
  };

  const onLeave = () => {
    hovering = false;
    if (!dragging) {
      startAutoplay();
    }
  };

  const onVisibility = () => {
    if (document.visibilityState === "visible") {
      startAutoplay();
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible) {
        startAutoplay();
      }
    },
    { threshold: 0.15 },
  );
  observer.observe(win);

  win.addEventListener("pointerdown", onPointerDown);
  win.addEventListener("pointermove", onPointerMove);
  win.addEventListener("pointerup", onPointerUp);
  win.addEventListener("pointercancel", onPointerUp);
  win.addEventListener("keydown", onKey);
  win.addEventListener("pointerenter", onEnter);
  win.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("resize", onResize);
  track.querySelectorAll("img").forEach((img) => {
    if (!img.complete) {
      img.addEventListener("load", onResize, { once: true });
    }
  });

  apply();
  startAutoplay();

  return () => {
    window.cancelAnimationFrame(raf);
    window.cancelAnimationFrame(autoplayRaf);
    observer.disconnect();
    win.removeEventListener("pointerdown", onPointerDown);
    win.removeEventListener("pointermove", onPointerMove);
    win.removeEventListener("pointerup", onPointerUp);
    win.removeEventListener("pointercancel", onPointerUp);
    win.removeEventListener("keydown", onKey);
    win.removeEventListener("pointerenter", onEnter);
    win.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("resize", onResize);
  };
}

export type DragRailRoot = RefObject<HTMLElement | null>;
