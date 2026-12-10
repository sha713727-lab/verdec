"use client";

import { useLayoutEffect } from "react";

import { installFastWorkScene } from "./installFastWorkScene";

export function useWorkMessageMotion() {
  useLayoutEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-work-stage]");
    if (!stage) {
      throw new Error("Work collage is missing [data-work-stage]");
    }
    const controller = installFastWorkScene(stage);
    return () => {
      controller.destroy();
    };
  }, []);
}
