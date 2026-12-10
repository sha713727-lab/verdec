import type { MatterApi, PillBinding } from "./departmentPhysicsEngine";
import { clampVelocity } from "./departmentPhysicsEngine";

type DragState = {
  pointerId: number;
  tileId: string;
  startX: number;
  startY: number;
  grabWorldOffset: { x: number; y: number };
  angleAtDown: number;
  isDragging: boolean;
  constraint: Matter.Constraint | null;
};

export type PointerDragController = {
  attach: () => void;
  detach: () => void;
  clear: () => void;
  wasDragSuppressed: () => boolean;
  clearClickSuppress: () => void;
};

function stageLocal(
  stage: HTMLElement,
  clientX: number,
  clientY: number,
): { x: number; y: number } {
  const rect = stage.getBoundingClientRect();
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  };
}

function clampPoint(
  x: number,
  y: number,
  w: number,
  h: number,
  inset = 6,
): { x: number; y: number } {
  return {
    x: Math.min(w - inset, Math.max(inset, x)),
    y: Math.min(h - inset, Math.max(inset, y)),
  };
}

export function createPointerDragController(options: {
  Matter: MatterApi;
  engine: Matter.Engine;
  stage: HTMLElement;
  getBindings: () => Map<string, PillBinding>;
  wake: () => void;
}): PointerDragController {
  const { Matter, engine, stage, getBindings, wake } = options;
  let drag: DragState | null = null;
  let suppressClick = false;

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 && event.pointerType === "mouse") {
      return;
    }
    const target = (event.target as HTMLElement | null)?.closest?.(
      "[data-dept-tile]",
    ) as HTMLButtonElement | null;
    if (!target || !stage.contains(target)) {
      return;
    }
    const id = target.dataset.deptTile;
    if (!id) {
      return;
    }
    const binding = getBindings().get(id);
    if (!binding) {
      return;
    }

    suppressClick = false;
    wake();
    Matter.Sleeping.set(binding.body, false);

    const local = stageLocal(stage, event.clientX, event.clientY);
    drag = {
      pointerId: event.pointerId,
      tileId: id,
      startX: event.clientX,
      startY: event.clientY,
      grabWorldOffset: {
        x: local.x - binding.body.position.x,
        y: local.y - binding.body.position.y,
      },
      angleAtDown: binding.body.angle,
      isDragging: false,
      constraint: null,
    };
    target.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) {
      return;
    }
    const binding = getBindings().get(drag.tileId);
    if (!binding) {
      return;
    }

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    const dist = Math.hypot(dx, dy);
    const threshold = event.pointerType === "touch" ? 8 : 5;

    if (!drag.isDragging && dist >= threshold) {
      drag.isDragging = true;
      suppressClick = true;
      binding.el.dataset.dragging = "true";
      const localAnchor = Matter.Vector.rotate(
        drag.grabWorldOffset,
        -drag.angleAtDown,
      );
      const point = clampPoint(
        stageLocal(stage, event.clientX, event.clientY).x,
        stageLocal(stage, event.clientX, event.clientY).y,
        stage.clientWidth,
        stage.clientHeight,
      );
      const constraint = Matter.Constraint.create({
        pointA: point,
        bodyB: binding.body,
        pointB: Matter.Vector.rotate(localAnchor, binding.body.angle),
        length: 0,
        stiffness: 0.34,
        damping: 0.15,
        render: { visible: false },
      });
      drag.constraint = constraint;
      Matter.Composite.add(engine.world, constraint);
    }

    if (drag.isDragging && drag.constraint) {
      const point = clampPoint(
        stageLocal(stage, event.clientX, event.clientY).x,
        stageLocal(stage, event.clientX, event.clientY).y,
        stage.clientWidth,
        stage.clientHeight,
      );
      drag.constraint.pointA.x = point.x;
      drag.constraint.pointA.y = point.y;
    }
  };

  const endDrag = (event: PointerEvent) => {
    if (!drag || event.pointerId !== drag.pointerId) {
      return;
    }
    const binding = getBindings().get(drag.tileId);
    if (drag.constraint) {
      Matter.Composite.remove(engine.world, drag.constraint);
      drag.constraint = null;
    }
    if (binding) {
      delete binding.el.dataset.dragging;
      if (drag.isDragging) {
        clampVelocity(Matter, binding.body, 16);
      }
    }
    drag = null;
  };

  const onClickCapture = (event: MouseEvent) => {
    if (!suppressClick) {
      return;
    }
    const target = (event.target as HTMLElement | null)?.closest?.(
      "[data-dept-tile]",
    );
    if (target && stage.contains(target)) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }
  };

  const attach = () => {
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    stage.addEventListener("lostpointercapture", endDrag);
    stage.addEventListener("click", onClickCapture, true);
  };

  const detach = () => {
    stage.removeEventListener("pointerdown", onPointerDown);
    stage.removeEventListener("pointermove", onPointerMove);
    stage.removeEventListener("pointerup", endDrag);
    stage.removeEventListener("pointercancel", endDrag);
    stage.removeEventListener("lostpointercapture", endDrag);
    stage.removeEventListener("click", onClickCapture, true);
    clear();
  };

  const clear = () => {
    if (drag?.constraint) {
      Matter.Composite.remove(engine.world, drag.constraint);
    }
    if (drag) {
      const binding = getBindings().get(drag.tileId);
      if (binding) {
        delete binding.el.dataset.dragging;
      }
    }
    drag = null;
  };

  return {
    attach,
    detach,
    clear,
    wasDragSuppressed: () => suppressClick,
    clearClickSuppress: () => {
      suppressClick = false;
    },
  };
}
