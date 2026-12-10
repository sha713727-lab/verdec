"use client";

import { useId, useMemo } from "react";

import {
  getGrowthLayout,
  type GrowthChartLayout,
} from "../model/growthChartGeometry";
import { growthEvidenceContent } from "../model/vordechContent";
import styles from "./GrowthEvidence.module.css";

type GrowthChartProps = {
  isMobile: boolean;
  svgRef: React.RefObject<SVGSVGElement | null>;
};

export function GrowthChart({ isMobile, svgRef }: GrowthChartProps) {
  const rawId = useId().replace(/:/g, "");
  const uid = `${rawId}-growth`;
  const layout = useMemo(() => getGrowthLayout(isMobile), [isMobile]);

  return (
    <svg
      ref={svgRef}
      className={styles.chart}
      viewBox={layout.viewBox}
      width={layout.width}
      height={layout.height}
      role="img"
      aria-labelledby={`${uid}-title ${uid}-desc`}
      data-growth-chart
      data-growth-mobile={isMobile ? "true" : "false"}
    >
      <title id={`${uid}-title`}>{growthEvidenceContent.title}</title>
      <desc id={`${uid}-desc`}>{growthEvidenceContent.description}</desc>
      <defs>
        <clipPath id={`${uid}-line`} clipPathUnits="userSpaceOnUse">
          <rect
            data-line-clip
            x={layout.lineClipX}
            y={0}
            width={layout.plotSpan + layout.lineClipPad * 2}
            height={layout.height}
          />
        </clipPath>
        <clipPath id={`${uid}-area`} clipPathUnits="userSpaceOnUse">
          <rect
            data-area-clip
            x={layout.plotX1}
            y={0}
            width={layout.plotSpan}
            height={layout.height}
          />
        </clipPath>
      </defs>
      <ChartBody layout={layout} uid={uid} />
    </svg>
  );
}

function ChartBody({
  layout,
  uid,
}: {
  layout: GrowthChartLayout;
  uid: string;
}) {
  return (
    <>
      <g className={styles.grid}>
        {layout.yTicks.map((value) => (
          <line
            key={value}
            x1={layout.plotX1}
            x2={layout.plotX2}
            y1={layout.yFor(value)}
            y2={layout.yFor(value)}
            strokeWidth={layout.gridStroke}
          />
        ))}
      </g>
      <path
        className={styles.area}
        d={layout.areaPath}
        clipPath={`url(#${uid}-area)`}
      />
      <g data-stroke clipPath={`url(#${uid}-line)`}>
        <path
          className={styles.line}
          d={layout.linePath}
          strokeWidth={layout.lineStroke}
        />
      </g>
      {layout.points.map((point, index) => {
        const isEnd = index === layout.points.length - 1;
        return (
          <circle
            key={`${point[0]}-${point[1]}`}
            data-point={index}
            cx={point[0]}
            cy={point[1]}
            r={isEnd ? layout.endRadius : layout.pointRadius}
            className={isEnd ? styles.end : styles.point}
            strokeWidth={isEnd ? undefined : layout.pointStroke}
          />
        );
      })}
      <g className={styles.labels} fontSize={layout.labelFontSize}>
        {layout.yTicks.map((value) => (
          <text
            key={`y-${value}`}
            x={layout.labelX}
            y={layout.yFor(value)}
            textAnchor="end"
            dominantBaseline="central"
          >
            {value}
          </text>
        ))}
        {growthEvidenceContent.months.map((month, index) => {
          const point = layout.points[index];
          if (!point) {
            return null;
          }
          return (
            <text
              key={month}
              x={point[0]}
              y={layout.monthY}
              textAnchor="middle"
            >
              {month}
            </text>
          );
        })}
      </g>
    </>
  );
}
