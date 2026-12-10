/** SVG path builders for the How We Work flow ribbon. */

const NS = "http://www.w3.org/2000/svg";

export type PathEntry = { el: SVGPathElement; length: number; last: number };

export type RibbonGeom = {
  T: number;
  B: number;
  M: number;
  E: number;
  processTop: number;
  docTop: number;
  vh: number;
  mobile: boolean;
  dot: SVGCircleElement;
};

export type RibbonBuildInput = {
  svg: SVGSVGElement;
  box: DOMRect;
  cards: HTMLElement[];
  markers: HTMLElement[];
  proc: HTMLElement;
  sticky: HTMLElement;
  scroll: number;
  root: HTMLElement;
};

export type RibbonBuildResult = {
  geom: RibbonGeom;
  paths: Record<string, PathEntry>;
};

export function addRibbonPath(
  svg: SVGSVGElement,
  paths: Record<string, PathEntry>,
  name: string,
  d: string,
): number {
  const el = document.createElementNS(NS, "path");
  el.setAttribute("d", d);
  el.dataset.part = name;
  svg.append(el);
  const length = el.getTotalLength();
  el.style.strokeDasharray = String(length);
  paths[name] = { el, length, last: -1 };
  return length;
}

export function buildHowWeWorkRibbon(
  input: RibbonBuildInput,
): RibbonBuildResult | undefined {
  const { svg, box, cards, markers, proc, sticky, scroll, root } = input;
  const bounds = cards.map((card) => card.getBoundingClientRect());
  const first = bounds[0];
  const lastCard = bounds[bounds.length - 1];
  const second = bounds[1];
  const firstMarker = markers[0];
  const lastMarker = markers[markers.length - 1];
  if (!first || !lastCard || !firstMarker || !lastMarker) {
    return undefined;
  }

  const pb = proc.getBoundingClientRect();
  const mb = markers.map((marker) => marker.getBoundingClientRect());
  const C = box.width / 2;
  const T = first.top - box.top;
  const B = lastCard.bottom - box.top;
  const mobile = window.innerWidth < 768;
  const compact = window.innerWidth < 1024;
  const processTop = pb.top - box.top;
  const railX = mb[0]!.left + mb[0]!.width / 2 - box.left;
  const last =
    mb[mb.length - 1]!.top + mb[mb.length - 1]!.height / 2 - box.top;
  const D = T - (mobile ? 65 : 107);
  const S = T - 58;
  const M = B + (compact ? 56 : 79);
  const E = processTop - (compact ? 24 : 41);
  const L = first.left + first.width / 2 - box.left;
  const R = mobile
    ? C
    : (second?.left ?? first.left) + (second?.width ?? first.width) / 2 -
      box.left;

  root.dataset.short = String(
    !compact &&
      sticky.offsetHeight +
        Number.parseFloat(getComputedStyle(sticky).top) +
        24 >
        window.innerHeight,
  );

  while (svg.firstChild) {
    svg.removeChild(svg.firstChild);
  }
  const paths: Record<string, PathEntry> = {};
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  svg.setAttribute("width", String(box.width));
  svg.setAttribute("height", String(box.height));

  const dot = document.createElementNS(NS, "circle");
  dot.setAttribute("cx", String(C));
  dot.setAttribute("cy", String(D));
  dot.setAttribute("r", mobile ? "7" : "10");
  svg.append(dot);

  const add = (name: string, d: string) => addRibbonPath(svg, paths, name, d);

  if (mobile) {
    add("stem", `M${C} ${D} V${T}`);
    add("legL", `M${C} ${T} V${B}`);
    add(
      "mergeL",
      `M${C} ${B} V${B + 24} Q${C} ${B + 40} ${C - 16} ${B + 40} H${railX + 16} Q${railX} ${B + 40} ${railX} ${B + 56} V${E}`,
    );
  } else {
    const r = 24;
    const j = 22;
    add("stem", `M${C} ${D} V${S - j}`);
    add(
      "upperL",
      `M${C} ${S - j} C${C} ${S - 6} ${C - 6} ${S} ${C - j} ${S} H${L + r} Q${L} ${S} ${L} ${S + r} V${T}`,
    );
    add(
      "upperR",
      `M${C} ${S - j} C${C} ${S - 6} ${C + 6} ${S} ${C + j} ${S} H${R - r} Q${R} ${S} ${R} ${S + r} V${T}`,
    );
    add("legL", `M${L} ${T} V${B}`);
    add("legR", `M${R} ${T} V${B}`);
    add(
      "mergeL",
      `M${L} ${B} V${M - r} Q${L} ${M} ${L + r} ${M} H${C - j} C${C - 6} ${M} ${C} ${M + 6} ${C} ${M + j}`,
    );
    add(
      "mergeR",
      `M${R} ${B} V${M - r} Q${R} ${M} ${R - r} ${M} H${C + j} C${C + 6} ${M} ${C} ${M + 6} ${C} ${M + j}`,
    );
    if (compact) {
      const y = M + j;
      add(
        "tail",
        `M${C} ${y} V${y + 10} Q${C} ${y + 22} ${C - 12} ${y + 22} H${railX + 12} Q${railX} ${y + 22} ${railX} ${y + 34} V${E}`,
      );
    } else {
      add("tail", `M${C} ${M + j} V${E}`);
    }
  }
  add("rail", `M${railX} ${E} V${last}`);

  return {
    paths,
    geom: {
      T,
      B,
      M,
      E,
      processTop,
      docTop: box.top + scroll,
      vh: window.innerHeight,
      mobile,
      dot,
    },
  };
}
