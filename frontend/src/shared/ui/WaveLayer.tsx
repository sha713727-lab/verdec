/** Decorative wave fill — inaccessible, never receives pointer events. */
export function WaveLayer() {
  return (
    <svg
      className="wave-cta__fill"
      viewBox="0 0 200 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Curved leading edge near top; solid fill below covers the button face */}
      <path
        d="M0 17 Q50 0 100 17 T200 17 V100 H0 Z"
        fill="currentColor"
      />
    </svg>
  );
}
