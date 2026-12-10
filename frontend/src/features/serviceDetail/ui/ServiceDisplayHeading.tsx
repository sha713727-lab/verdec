type Props = {
  line1: string;
  line2: string;
  className?: string | undefined;
  as?: "h1" | "h2";
};

/** Two independent display lines; second line pushes right (Hotel 6000 offset). */
export function ServiceDisplayHeading({
  line1,
  line2,
  className,
  as: Tag = "h2",
}: Props) {
  return (
    <Tag
      className={["vd-display", className].filter(Boolean).join(" ")}
      data-display-heading
    >
      <span className="vd-display-line">
        <span data-reveal-line>{line1}</span>
      </span>
      <span className="vd-display-line">
        <span data-reveal-line>{line2}</span>
      </span>
    </Tag>
  );
}
