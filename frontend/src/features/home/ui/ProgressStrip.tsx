import styles from "./ProgressStrip.module.css";

export function ProgressStrip() {
  return (
    <div
      className={styles.strip}
      data-progress-strip
      aria-hidden="true"
    />
  );
}
