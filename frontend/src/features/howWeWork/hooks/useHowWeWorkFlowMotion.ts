"use client";

import { useLayoutEffect } from "react";

import { installHowWeWorkReveals } from "./installHowWeWorkReveals";
import { mountHowWeWork } from "./mountHowWeWork";

export function useHowWeWorkFlowMotion() {
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-ww-flow]");
    if (!root) {
      throw new Error("How We Work flow is missing [data-ww-flow]");
    }
    const stopRibbon = mountHowWeWork(root);
    const stopReveals = installHowWeWorkReveals(root);
    return () => {
      stopRibbon();
      stopReveals();
    };
  }, []);
}

export function HowWeWorkFlowMotionMount() {
  useHowWeWorkFlowMotion();
  return null;
}
