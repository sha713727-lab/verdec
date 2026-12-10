import styles from "./ServicesOverlay.module.css";

type Props = {
  animate: boolean;
};

export function ServiceRouteStrike({ animate }: Props) {
  return (
    <svg
      className={`${styles.routeStrike} ${animate ? styles.routeStrikeDraw : ""}`}
      viewBox="0 0 440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        pathLength={1}
        d="M2 9 H77 C92 9 96 31 115 31 H200 C220 31 221 9 241 9 H322 C342 9 345 31 363 31 H438"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
