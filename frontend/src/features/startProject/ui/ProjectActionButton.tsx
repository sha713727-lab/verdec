import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

type Props = {
  label: string;
  direction: "back" | "next";
  variant?: "default" | "primary";
  disabled?: boolean | undefined;
  type?: "button" | "submit";
  onClick?: (() => void) | undefined;
};

export function ProjectActionButton({
  label,
  direction,
  variant = "default",
  disabled = false,
  type = "button",
  onClick,
}: Props) {
  const geometry = variant === "primary" ? "button" : "secondary";
  return (
    <WaveRevealButton
      as="button"
      type={type}
      geometry={geometry}
      disabled={disabled}
      className={[
        "project-action",
        direction === "back" ? "project-action-back" : "project-action-next",
      ].join(" ")}
      onClick={onClick}
    >
      <span className="project-action-label">
        {direction === "back" ? `← ${label}` : `${label} →`}
      </span>
    </WaveRevealButton>
  );
}
