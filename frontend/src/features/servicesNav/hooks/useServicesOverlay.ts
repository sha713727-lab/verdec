"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

import type { ServiceNavId, ServicesOverlayPhase } from "../model/servicesNavTypes";

type Options = {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  restoreFocus: boolean;
};

export function useServicesOverlay({
  open,
  onClose,
  triggerRef,
  restoreFocus,
}: Options) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<ServicesOverlayPhase>("closed");
  const [hoveredId, setHoveredId] = useState<ServiceNavId | null>(null);
  const [keyboardFocusedId, setKeyboardFocusedId] =
    useState<ServiceNavId | null>(null);
  const [strikeAnimate, setStrikeAnimate] = useState(false);
  const scrollYRef = useRef(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  useEffect(() => {
    if (open) {
      scrollYRef.current = window.scrollY;
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.width = "100%";
      setPhase(reducedMotion.current ? "open" : "opening");
      setStrikeAnimate(true);
      const settle = window.setTimeout(
        () => setPhase("open"),
        reducedMotion.current ? 0 : 650,
      );
      return () => window.clearTimeout(settle);
    }

    setPhase("closed");
    setHoveredId(null);
    setKeyboardFocusedId(null);
    setStrikeAnimate(false);
    document.body.style.overflow = "";
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollYRef.current);
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !panelRef.current) {
      return;
    }
    const root = panelRef.current;
    const focusables = root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    closeRef.current?.focus();

    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusables.length === 0) {
        return;
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    root.addEventListener("keydown", onTab);
    return () => root.removeEventListener("keydown", onTab);
  }, [open, phase]);

  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      return;
    }
    // Only restore after a real open→close — not on first mount (open=false).
    if (!wasOpenRef.current || !restoreFocus) {
      return;
    }
    wasOpenRef.current = false;
    triggerRef.current?.focus();
  }, [open, restoreFocus, triggerRef]);

  const setPreviewFromHover = useCallback((id: ServiceNavId | null) => {
    setHoveredId(id);
  }, []);

  const setPreviewFromFocus = useCallback((id: ServiceNavId | null) => {
    setKeyboardFocusedId(id);
  }, []);

  return {
    panelRef,
    closeRef,
    phase,
    hoveredId,
    keyboardFocusedId,
    strikeAnimate,
    setPreviewFromHover,
    setPreviewFromFocus,
  };
}
