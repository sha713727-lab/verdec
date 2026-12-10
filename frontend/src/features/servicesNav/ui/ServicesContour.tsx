import styles from "./ServicesOverlay.module.css";

/** Decorative navy contour lines — local SVG, not interactive. */
export function ServicesContour() {
  return (
    <svg
      className={styles.contour}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M-40 120 C220 40, 380 220, 640 160 S980 40, 1220 180 S1480 320, 1680 240"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M-20 420 C180 520, 360 300, 620 380 S980 560, 1240 420 S1520 280, 1700 360"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M40 720 C280 640, 460 820, 720 740 S1080 600, 1320 700 S1560 820, 1720 760"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.85"
      />
      <path
        d="M200 -20 C260 180, 180 360, 320 520 S560 760, 480 940"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M1180 -40 C1260 160, 1120 340, 1280 520 S1480 760, 1400 960"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}
