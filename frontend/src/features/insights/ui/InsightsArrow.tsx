type InsightsArrowProps = {
  className?: string | undefined;
};

export function InsightsArrow({ className }: InsightsArrowProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 19 19 5M8 5h11v11" />
    </svg>
  );
}
