"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from "react";

type OpenOrigin = "hover" | "explicit" | null;

type UseAboutTeamCardResult = {
  isOpen: boolean;
  origin: OpenOrigin;
  cardRef: RefObject<HTMLDivElement | null>;
  toggleRef: RefObject<HTMLButtonElement | null>;
  detailsRef: RefObject<HTMLDivElement | null>;
  handlePointerEnter: () => void;
  handlePointerLeave: (event: PointerEvent<HTMLElement>) => void;
  handleToggle: () => void;
  handleKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
};

function isFinePointer(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function useAboutTeamCard(): UseAboutTeamCardResult {
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState<OpenOrigin>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const originRef = useRef<OpenOrigin>(null);

  useEffect(() => {
    originRef.current = origin;
  }, [origin]);

  const close = useCallback((restoreFocus: boolean) => {
    setIsOpen(false);
    setOrigin(null);
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  }, []);

  const handlePointerEnter = useCallback(() => {
    if (!isFinePointer()) {
      return;
    }
    if (originRef.current === "explicit") {
      return;
    }
    setIsOpen(true);
    setOrigin("hover");
  }, []);

  const handlePointerLeave = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!isFinePointer()) {
        return;
      }
      if (originRef.current === "explicit") {
        return;
      }
      const next = event.relatedTarget;
      if (next instanceof Node && cardRef.current?.contains(next)) {
        return;
      }
      if (
        detailsRef.current?.contains(document.activeElement) ||
        toggleRef.current === document.activeElement
      ) {
        return;
      }
      close(false);
    },
    [close],
  );

  const handleToggle = useCallback(() => {
    if (isOpen && originRef.current === "hover") {
      setOrigin("explicit");
      return;
    }
    if (isOpen) {
      close(false);
      return;
    }
    setIsOpen(true);
    setOrigin("explicit");
  }, [close, isOpen]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      if (event.key !== "Escape" || !isOpen) {
        return;
      }
      event.preventDefault();
      close(true);
    },
    [close, isOpen],
  );

  useEffect(() => {
    if (!isOpen || origin !== "explicit") {
      return;
    }
    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) {
        return;
      }
      if (cardRef.current?.contains(target)) {
        return;
      }
      close(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [close, isOpen, origin]);

  return {
    isOpen,
    origin,
    cardRef,
    toggleRef,
    detailsRef,
    handlePointerEnter,
    handlePointerLeave,
    handleToggle,
    handleKeyDown,
  };
}
