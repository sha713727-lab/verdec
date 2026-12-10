export type ChartPoint = readonly [number, number];

export type GrowthChartLayout = {
  viewBox: string;
  width: number;
  height: number;
  points: readonly ChartPoint[];
  linePath: string;
  areaPath: string;
  yTicks: readonly number[];
  yFor: (value: number) => number;
  plotX1: number;
  plotX2: number;
  plotYTop: number;
  plotYBase: number;
  plotSpan: number;
  labelX: number;
  monthY: number;
  lineClipX: number;
  lineClipPad: number;
  areaClipPad: number;
  gridStroke: number;
  lineStroke: number;
  pointRadius: number;
  pointStroke: number;
  endRadius: number;
  labelFontSize: number;
};

const SAMPLE_VALUES = [9.13, 13.92, 21.4, 24.54, 33.37, 40.25] as const;

function buildPoints(
  x1: number,
  x2: number,
  yTop: number,
  yBase: number,
  yRange: number,
): ChartPoint[] {
  const count = SAMPLE_VALUES.length;
  const span = x2 - x1;
  const height = yBase - yTop;
  return SAMPLE_VALUES.map((value, index) => {
    const x = x1 + (span * index) / (count - 1);
    const y = yBase - (value * height) / yRange;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const;
  });
}

function pathsFromPoints(points: readonly ChartPoint[], yBase: number) {
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point[0]} ${point[1]}`)
    .join(" ");
  const last = points[points.length - 1];
  const first = points[0];
  if (!last || !first) {
    return { linePath: "", areaPath: "" };
  }
  const areaPath = `${linePath} L${last[0]} ${yBase} L${first[0]} ${yBase} Z`;
  return { linePath, areaPath };
}

export function createDesktopGrowthLayout(): GrowthChartLayout {
  const plotX1 = 55;
  const plotX2 = 1061;
  const plotYTop = 24;
  const plotYBase = 425;
  const yRange = 60;
  // Locked screenshot polyline.
  const lockedPoints: ChartPoint[] = [
    [55, 364],
    [256.2, 332],
    [457.4, 282],
    [658.6, 261],
    [859.8, 202],
    [1061, 156],
  ];
  const { linePath, areaPath } = pathsFromPoints(lockedPoints, plotYBase);
  return {
    viewBox: "0 0 1080 480",
    width: 1080,
    height: 480,
    points: lockedPoints,
    linePath,
    areaPath,
    yTicks: [60, 40, 20, 0],
    yFor: (value) => plotYBase - (value * (plotYBase - plotYTop)) / yRange,
    plotX1,
    plotX2,
    plotYTop,
    plotYBase,
    plotSpan: plotX2 - plotX1,
    labelX: 39,
    monthY: 469,
    lineClipX: 39,
    lineClipPad: 16,
    areaClipPad: 0,
    gridStroke: 2,
    lineStroke: 5,
    pointRadius: 7,
    pointStroke: 4,
    endRadius: 13,
    labelFontSize: 20,
  };
}

export function createMobileGrowthLayout(): GrowthChartLayout {
  const plotX1 = 38;
  const plotX2 = 340;
  const plotYTop = 16;
  const plotYBase = 196;
  const yRange = 60;
  const points = buildPoints(plotX1, plotX2, plotYTop, plotYBase, yRange);
  const { linePath, areaPath } = pathsFromPoints(points, plotYBase);
  return {
    viewBox: "0 0 360 250",
    width: 360,
    height: 250,
    points,
    linePath,
    areaPath,
    yTicks: [60, 40, 20, 0],
    yFor: (value) => plotYBase - (value * (plotYBase - plotYTop)) / yRange,
    plotX1,
    plotX2,
    plotYTop,
    plotYBase,
    plotSpan: plotX2 - plotX1,
    labelX: 28,
    monthY: 224,
    lineClipX: 30,
    lineClipPad: 8,
    areaClipPad: 0,
    gridStroke: 1,
    lineStroke: 2.5,
    pointRadius: 3.5,
    pointStroke: 1.5,
    endRadius: 6,
    labelFontSize: 11,
  };
}

export function getGrowthLayout(isMobile: boolean): GrowthChartLayout {
  return isMobile ? createMobileGrowthLayout() : createDesktopGrowthLayout();
}
