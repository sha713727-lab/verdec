import styles from "./TiltedLabel.module.css";

type TiltedLabelProps = {
  children: string;
  className?: string;
};

export function TiltedLabel({ children, className = "" }: TiltedLabelProps) {
  return (
    <p className={`${styles.label} ${className}`.trim()} data-about-tilted-label>
      <span>{children}</span>
    </p>
  );
}
