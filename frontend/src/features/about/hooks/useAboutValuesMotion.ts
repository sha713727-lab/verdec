"use client";

import { useEffect, type RefObject } from "react";

import { initVordechValues } from "./initVordechValues";

export function useAboutValuesMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    let killed = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (killed) {
        return;
      }
      cleanup = initVordechValues(root, gsapModule.default, ScrollTrigger);
    };

    void boot();
    return () => {
      killed = true;
      cleanup?.();
    };
  }, [rootRef]);
}
