/** Kit mountHowWeWork — native scroll ribbon with light exponential damping. */

import {
  buildHowWeWorkRibbon,
  type PathEntry,
  type RibbonGeom,
} from "./buildHowWeWorkRibbon";

const TAU = 42;
const SETTLE = 0.25;
const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));
const damp = (current: number, target: number, dt: number) => {
  const next = current + (target - current) * (1 - Math.exp(-dt / TAU));
  return Math.abs(target - next) < SETTLE ? target : next;
};

function requireEl<T extends Element>(root: HTMLElement, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) {
    throw new Error(`How We Work flow missing ${selector}`);
  }
  return el;
}

export function mountHowWeWork(root: HTMLElement): () => void {
  if (root.dataset.wwMounted === "true") {
    return () => undefined;
  }
  root.dataset.wwMounted = "true";

  const wrap = requireEl<HTMLElement>(root, "[data-ww-wrap]");
  const svg = requireEl<SVGSVGElement>(root, "[data-ww-ribbon]");
  const grid = requireEl<HTMLElement>(root, "[data-ww-feature-grid]");
  const cards = [...grid.children] as HTMLElement[];
  const proc = requireEl<HTMLElement>(root, "[data-ww-process]");
  const sticky = requireEl<HTMLElement>(root, "[data-ww-sticky]");
  const markers = [
    ...root.querySelectorAll<HTMLElement>("[data-ww-marker]"),
  ];
  if (cards.length < 2 || markers.length < 1) {
    throw new Error("How We Work flow needs feature cards and markers");
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let geom: RibbonGeom | undefined;
  let raf = 0;
  let needsRefresh = true;
  let dead = false;
  let prevTime = 0;
  const start = performance.now();
  let scroll = window.scrollY;
  const restored = scroll > 10;
  let enterDone = restored;
  let paths: Record<string, PathEntry> = {};
  let frontCurrent = Number.NaN;
  let railCurrent = 0;
  let stemCurrent = restored ? 1 : 0;
  let upperCurrent = restored ? 1 : 0;

  root.dataset.restored = String(restored);
  root.dataset.ready = "true";

  function request(refresh = false) {
    if (dead) return;
    if (refresh) needsRefresh = true;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function show(name: string, n: number) {
    const p = paths[name];
    if (!p) return;
    const v = clamp(n, 0, p.length);
    if (Math.abs(v - p.last) < SETTLE && p.last >= 0) return;
    p.el.style.strokeDashoffset = String(p.length - v);
    p.el.style.visibility = v > SETTLE ? "visible" : "hidden";
    p.last = v;
  }

  function refresh() {
    const built = buildHowWeWorkRibbon({
      svg,
      box: wrap.getBoundingClientRect(),
      cards,
      markers,
      proc,
      sticky,
      scroll,
      root,
    });
    if (!built) return;
    paths = built.paths;
    geom = built.geom;
    needsRefresh = false;
  }

  const lengthOf = (name: string) => paths[name]?.length ?? 0;
  const full = (name: string, p = 1) =>
    show(name, lengthOf(name) * clamp(p, 0, 1));

  function paintFeature(front: number, g: RibbonGeom) {
    const leg = clamp(front - g.T, 0, g.B - g.T);
    show("legL", leg);
    show("legR", leg);
    if (g.mobile) {
      full("mergeL", (front - g.B) / Math.max(g.E - g.B, 1));
    } else {
      const mergeSpan = Math.max(g.M + 22 - g.B, 1);
      full("mergeL", (front - g.B) / mergeSpan);
      full("mergeR", (front - g.B) / mergeSpan);
      full("tail", (front - g.M - 22) / Math.max(g.E - g.M - 22, 1));
    }
  }

  function tick(now: number) {
    raf = 0;
    if (dead) return;
    if (needsRefresh) refresh();
    const g = geom;
    if (!g) return;

    const all = reduce.matches;
    const dt = prevTime ? Math.min(now - prevTime, 50) : 16.67;
    prevTime = now;
    const elapsed = now - start;

    if (scroll > 100 || all || elapsed > 750) enterDone = true;

    const stemTarget = enterDone ? 1 : 1 - (1 - clamp((elapsed - 100) / 180, 0, 1)) ** 3;
    const upperTarget = enterDone
      ? 1
      : 1 - (1 - clamp((elapsed - 280) / 420, 0, 1)) ** 3;
    stemCurrent = all || restored ? 1 : damp(stemCurrent, stemTarget, dt);
    upperCurrent = all || restored ? 1 : damp(upperCurrent, upperTarget, dt);
    g.dot.style.opacity = String(
      all || restored ? 1 : clamp((elapsed - 100) / 180, 0, 1),
    );
    full("stem", stemCurrent);
    full("upperL", upperCurrent);
    full("upperR", upperCurrent);

    let frontTarget = scroll + g.vh * 0.72 - g.docTop;
    const early =
      scroll + g.vh * 0.5 - g.docTop >= g.processTop || all;
    if (early) frontTarget = Math.max(frontTarget, g.E);
    if (!enterDone) frontTarget = Math.min(frontTarget, g.T);

    const railLen = lengthOf("rail");
    const upstreamComplete = frontTarget >= g.E - SETTLE;
    let railTarget = all
      ? railLen
      : upstreamComplete
        ? clamp(scroll + g.vh * 0.405 - g.docTop - g.E, 0, railLen)
        : 0;

    if (Number.isNaN(frontCurrent)) frontCurrent = frontTarget;
    if (all || restored) {
      frontCurrent = frontTarget;
      railCurrent = railTarget;
    } else {
      // Reverse: retract rail first, hold upstream until rail settles near 0.
      const scrollingUp = frontTarget < frontCurrent - SETTLE;
      if (scrollingUp && railCurrent > SETTLE) {
        railTarget = Math.min(railTarget, railCurrent);
        frontTarget = Math.max(frontTarget, g.E);
      }
      frontCurrent = damp(frontCurrent, frontTarget, dt);
      railCurrent = damp(railCurrent, railTarget, dt);
    }

    paintFeature(frontCurrent, g);
    show("rail", railCurrent);

    if (all) {
      for (const name of Object.keys(paths)) full(name);
    }

    const settling =
      !enterDone ||
      Math.abs(frontCurrent - frontTarget) > SETTLE ||
      Math.abs(railCurrent - railTarget) > SETTLE ||
      Math.abs(stemCurrent - stemTarget) > 0.002 ||
      Math.abs(upperCurrent - upperTarget) > 0.002;
    if (settling) request();
    else prevTime = 0;
  }

  function onScroll() {
    scroll = window.scrollY;
    request();
  }
  function onResize() {
    scroll = window.scrollY;
    frontCurrent = Number.NaN;
    request(true);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  reduce.addEventListener("change", onResize);
  const observer = new ResizeObserver(onResize);
  observer.observe(wrap);
  observer.observe(grid);
  observer.observe(proc);
  void document.fonts.ready.then(() => {
    if (!dead) onResize();
  });

  const artObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          entry.target.dataset.wwArtEnter = "true";
          artObserver.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -15% 0px" },
  );
  root
    .querySelectorAll<HTMLElement>("[data-ww-feature-art]")
    .forEach((node) => artObserver.observe(node));

  request(true);

  return () => {
    dead = true;
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    reduce.removeEventListener("change", onResize);
    observer.disconnect();
    artObserver.disconnect();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    delete root.dataset.wwMounted;
    delete root.dataset.ready;
    delete root.dataset.short;
    delete root.dataset.restored;
  };
}
