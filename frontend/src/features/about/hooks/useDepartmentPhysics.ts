"use client";

import type { Body, Engine } from "matter-js";
import { type RefObject, useEffect, useRef } from "react";

import {
  createEngine,
  createPillBody,
  createWalls,
  measureTile,
  renderBody,
  spawnCenter,
  type MatterApi,
  type PillBinding,
} from "./departmentPhysicsEngine";
import { createPointerDragController } from "./departmentPointerDrag";

const STEP_MS = 1000 / 60;
const MAX_FRAME_MS = 50;
const MAX_SUBSTEPS = 3;

type Options = {
  stageRef: RefObject<HTMLElement | null>;
  enabled: boolean;
  tileIds: readonly string[];
};

export function useDepartmentPhysics({ stageRef, enabled, tileIds }: Options) {
  const startedRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    let cancelled = false;
    let generation = 0;
    let engine: Engine | null = null;
    let Matter: MatterApi | null = null;
    let walls: Body[] = [];
    const bindings = new Map<string, PillBinding>();
    let raf = 0;
    let accumulator = 0;
    let lastTs = 0;
    let running = false;
    let visible = false;
    let spawned = false;
    let spawnTimers: number[] = [];
    let drag: ReturnType<typeof createPointerDragController> | null = null;
    let ro: ResizeObserver | null = null;
    let io: IntersectionObserver | null = null;
    let resizeTimer = 0;

    const syncDom = () => {
      for (const binding of bindings.values()) {
        renderBody(binding.el, binding.body, binding.width, binding.height);
      }
    };

    const pause = () => {
      running = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const wake = () => {
      if (!engine || !Matter || cancelled) {
        return;
      }
      running = true;
      lastTs = performance.now();
      accumulator = 0;
      if (!raf) {
        raf = window.requestAnimationFrame(step);
      }
    };

    const step = (ts: number) => {
      if (!engine || !Matter || cancelled || !running) {
        return;
      }
      const dt = Math.min(MAX_FRAME_MS, ts - lastTs || STEP_MS);
      lastTs = ts;
      accumulator += dt;
      let steps = 0;
      while (accumulator >= STEP_MS && steps < MAX_SUBSTEPS) {
        Matter.Engine.update(engine, STEP_MS);
        accumulator -= STEP_MS;
        steps += 1;
      }
      syncDom();
      raf = window.requestAnimationFrame(step);
    };

    const clearSpawnTimers = () => {
      for (const id of spawnTimers) {
        window.clearTimeout(id);
      }
      spawnTimers = [];
    };

    const resetTiles = () => {
      for (const el of stage.querySelectorAll<HTMLButtonElement>("[data-dept-tile]")) {
        el.style.transform = "";
        el.style.visibility = "";
        delete el.dataset.dragging;
      }
    };

    const teardownWorld = () => {
      clearSpawnTimers();
      drag?.clear();
      if (engine && Matter) {
        Matter.Composite.clear(engine.world, false);
      }
      bindings.clear();
      walls = [];
      spawned = false;
      stage.dataset.physics = "";
      resetTiles();
    };

    const buildWorld = async (token: number) => {
      if (!Matter || !engine || cancelled || token !== generation) {
        return;
      }
      await document.fonts.ready;
      if (cancelled || token !== generation) {
        return;
      }

      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w < 40 || h < 40) {
        return;
      }

      teardownWorld();
      walls = createWalls(Matter, w, h);
      Matter.Composite.add(engine.world, walls);

      const buttons = tileIds
        .map((id) =>
          stage.querySelector<HTMLButtonElement>(`[data-dept-tile="${id}"]`),
        )
        .filter((el): el is HTMLButtonElement => Boolean(el));

      for (const el of buttons) {
        el.style.visibility = "hidden";
      }
      stage.dataset.physics = "ready";

      const addOne = (index: number) => {
        if (!Matter || !engine || cancelled || token !== generation) {
          return;
        }
        const el = buttons[index];
        if (!el) {
          return;
        }
        el.style.visibility = "visible";
        const { w: tw, h: th } = measureTile(el);
        const { x, y } = spawnCenter(index, w, h, tw, th);
        const body = createPillBody(Matter, x, y, tw, th);
        Matter.Composite.add(engine.world, body);
        const id = el.dataset.deptTile ?? `tile-${index}`;
        bindings.set(id, { id, el, body, width: tw, height: th });
        renderBody(el, body, tw, th);
        wake();
      };

      for (let i = 0; i < buttons.length; i += 1) {
        spawnTimers.push(window.setTimeout(() => addOne(i), i * 75));
      }
      spawned = true;
    };

    const onVisibility = () => {
      if (document.hidden) {
        pause();
      } else if (visible && spawned) {
        wake();
      }
    };

    void (async () => {
      try {
        const mod = await import("matter-js");
        if (cancelled) {
          return;
        }
        Matter = {
          Engine: mod.Engine,
          Bodies: mod.Bodies,
          Body: mod.Body,
          Composite: mod.Composite,
          Sleeping: mod.Sleeping,
          Vector: mod.Vector,
          Constraint: mod.Constraint,
        };
        engine = createEngine(Matter);
        drag = createPointerDragController({
          Matter,
          engine,
          stage,
          getBindings: () => bindings,
          wake,
        });
        drag.attach();

        io = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (!entry) {
              return;
            }
            visible = entry.isIntersecting;
            if (visible) {
              if (!startedRef.current) {
                startedRef.current = true;
                generation += 1;
                void buildWorld(generation);
              } else if (spawned) {
                wake();
              }
            } else {
              pause();
            }
          },
          { threshold: 0.25 },
        );
        io.observe(stage);

        ro = new ResizeObserver(() => {
          if (!startedRef.current || !visible) {
            return;
          }
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            drag?.clear();
            generation += 1;
            void buildWorld(generation);
          }, 120);
        });
        ro.observe(stage);
        document.addEventListener("visibilitychange", onVisibility);
      } catch {
        stage.dataset.physics = "";
      }
    })();

    return () => {
      cancelled = true;
      generation += 1;
      pause();
      clearSpawnTimers();
      window.clearTimeout(resizeTimer);
      drag?.detach();
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      teardownWorld();
      engine = null;
      Matter = null;
    };
  }, [enabled, stageRef, tileIds]);
}
