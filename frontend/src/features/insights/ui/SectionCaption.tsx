import styles from "./SectionCaption.module.css";

type SectionCaptionProps = {
  left: string;
  right: string;
};

export function SectionCaption({ left, right }: SectionCaptionProps) {
  return (
    <div className={styles.caption}>
      <p>{left}</p>
      <p className={styles.right}>{right}</p>
    </div>
  );
}
