"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import styles from "./AboutCursor.module.css";

type CursorMode = "ring" | "drag";

/** Fine-pointer custom cursor for About — portaled to body (outside ScrollSmoother). */
export function AboutCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<CursorMode>("ring");
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    const anyFine = window.matchMedia("(any-pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frame = window.requestAnimationFrame(() => {
      setIsMounted(true);
      if (canHover && anyFine && !reduced) {
        setIsEnabled(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    document.documentElement.classList.add("about-custom-cursor");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;

    const tick = () => {
      const root = rootRef.current;
      x += (tx - x) * 0.28;
      y += (ty - y) * 0.28;
      if (root) {
        root.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      tx = event.clientX;
      ty = event.clientY;
      setIsVisible(true);
      const target = event.target;
      // Drag cue only on the photo gallery — never on brands/work.
      const overGallery =
        target instanceof Element &&
        Boolean(target.closest('[data-about-drag-rail="gallery"]'));
      setMode(overGallery ? "drag" : "ring");
    };
    const onLeave = () => setIsVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("about-custom-cursor");
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [isEnabled]);

  if (!isMounted || !isEnabled) {
    return null;
  }

  return createPortal(
    <div
      ref={rootRef}
      className={`${styles.cursor} ${isVisible ? styles.visible : ""} ${mode === "drag" ? styles.drag : ""}`}
      aria-hidden="true"
      data-about-cursor
    >
      {mode === "drag" ? (
        <span className={styles.dragLabel}>
          DRAG
          <br />
          THE SLIDER
        </span>
      ) : null}
    </div>,
    document.body,
  );
}
