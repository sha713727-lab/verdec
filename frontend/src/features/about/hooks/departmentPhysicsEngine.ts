import type {
  Bodies as BodiesNS,
  Body as BodyNS,
  Composite as CompositeNS,
  Engine as EngineNS,
  Sleeping as SleepingNS,
} from "matter-js";

export type MatterApi = {
  Engine: typeof EngineNS;
  Bodies: typeof BodiesNS;
  Body: typeof BodyNS;
  Composite: typeof CompositeNS;
  Sleeping: typeof SleepingNS;
  Vector: typeof import("matter-js").Vector;
  Constraint: typeof import("matter-js").Constraint;
};

export type PillBinding = {
  id: string;
  el: HTMLButtonElement;
  body: Matter.Body;
  width: number;
  height: number;
};

const bodyOptions = {
  restitution: 0.26,
  friction: 0.24,
  frictionStatic: 0.45,
  frictionAir: 0.035,
  density: 0.001,
  sleepThreshold: 60,
} as const;

const SPAWN_X = [0.26, 0.71, 0.4, 0.68, 0.24, 0.78] as const;

export function createEngine(Matter: MatterApi) {
  const engine = Matter.Engine.create({
    enableSleeping: true,
    positionIterations: 10,
    velocityIterations: 8,
    constraintIterations: 4,
  });
  engine.gravity.x = 0;
  engine.gravity.y = 1;
  engine.gravity.scale = 0.001;
  return engine;
}

export function createWalls(
  Matter: MatterApi,
  width: number,
  height: number,
): Matter.Body[] {
  const t = 100;
  const p = 6;
  const opt = { isStatic: true, restitution: 0.18, friction: 0.35 };
  return [
    Matter.Bodies.rectangle(p - t / 2, height / 2, t, height + 2 * t, opt),
    Matter.Bodies.rectangle(width - p + t / 2, height / 2, t, height + 2 * t, opt),
    Matter.Bodies.rectangle(width / 2, p - t / 2, width + 2 * t, t, opt),
    Matter.Bodies.rectangle(width / 2, height - p + t / 2, width + 2 * t, t, opt),
  ];
}

export function createPillBody(
  Matter: MatterApi,
  x: number,
  y: number,
  w: number,
  h: number,
): Matter.Body {
  return Matter.Bodies.rectangle(x, y, w, h, {
    ...bodyOptions,
    chamfer: { radius: Math.max(1, h / 2 - 1) },
  });
}

export function renderBody(
  el: HTMLElement,
  body: Matter.Body,
  width: number,
  height: number,
) {
  el.style.transform = `translate3d(${body.position.x - width / 2}px, ${body.position.y - height / 2}px, 0) rotate(${body.angle}rad)`;
}

export function clampVelocity(Matter: MatterApi, body: Matter.Body, max = 16) {
  const { x, y } = body.velocity;
  const speed = Math.hypot(x, y);
  if (speed > max) {
    const scale = max / speed;
    Matter.Body.setVelocity(body, { x: x * scale, y: y * scale });
  }
}

export function spawnCenter(
  index: number,
  stageW: number,
  stageH: number,
  tileW: number,
  tileH: number,
): { x: number; y: number } {
  const inset = 6 + tileW / 2;
  const raw = SPAWN_X[index % SPAWN_X.length] ?? 0.5;
  const x = Math.min(stageW - inset, Math.max(inset, raw * stageW));
  const y = Math.min(stageH * 0.35, 24 + tileH / 2 + index * 8);
  return { x, y };
}

export function measureTile(el: HTMLButtonElement): { w: number; h: number } {
  const rect = el.getBoundingClientRect();
  return {
    w: Math.max(1, Math.round(rect.width)),
    h: Math.max(1, Math.round(rect.height)),
  };
}

export { SPAWN_X };
