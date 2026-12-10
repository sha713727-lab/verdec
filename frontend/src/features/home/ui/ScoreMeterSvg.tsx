import { gaugeContent } from "../model/vordechContent";
import styles from "./GaugeScene.module.css";

const CX = 210;
const CY = 219;
const R = 166;

function point(angle: number, radius = R): [string, string] {
  const a = (angle * Math.PI) / 180;
  return [
    (CX + radius * Math.cos(a)).toFixed(4),
    (CY + radius * Math.sin(a)).toFixed(4),
  ];
}

const [startX, startY] = point(135);
const [endX, endY] = point(405);
const arcPath = `M ${startX} ${startY} A ${R} ${R} 0 1 1 ${endX} ${endY}`;

const ticks = Array.from({ length: 11 }, (_, index) => {
  const angle = 135 + index * 27;
  const major = index === 0 || index === 5 || index === 10;
  const [x1, y1] = point(angle, 194);
  const [x2, y2] = point(angle, major ? 208 : 201);
  return { key: index, x1, y1, x2, y2, major };
});

export function ScoreMeterSvg() {
  return (
    <svg
      className={styles.meter}
      viewBox="0 0 420 380"
      role="img"
      aria-label={`Illustrative readiness score ${gaugeContent.value} out of 100`}
      data-score-meter
    >
      {ticks.map((tick) => (
        <line
          key={tick.key}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="#bfbcae"
          strokeWidth={tick.major ? 3 : 2}
          strokeLinecap="round"
        />
      ))}
      <path
        d={arcPath}
        fill="none"
        stroke="#e7e4da"
        strokeWidth={34}
        strokeLinecap="round"
      />
      <path
        d={arcPath}
        fill="none"
        stroke="#9cc41c"
        strokeWidth={34}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100 100"
        strokeDashoffset={100 - gaugeContent.value}
        data-score-arc
      />
      <text
        x={210}
        y={234}
        textAnchor="middle"
        fill="#191a1e"
        fontFamily="var(--font-mono), monospace"
        fontSize={110}
        fontWeight={700}
        data-score-value
      >
        {gaugeContent.value}
      </text>
      <text
        x={210}
        y={281}
        textAnchor="middle"
        fill="#77756b"
        fontFamily="var(--font-mono), monospace"
        fontSize={24}
        letterSpacing={3.5}
        data-score-unit
      >
        {gaugeContent.unitLabel}
      </text>
    </svg>
  );
}
