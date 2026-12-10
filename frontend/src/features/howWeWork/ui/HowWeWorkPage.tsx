import styles from "./HowWeWorkPage.module.css";
import { HowWeWorkFlowSection } from "./HowWeWorkFlowSection";
import { WorkMessageScene } from "./WorkMessageScene";
import { WorkMotionMount } from "./WorkMotionMount";

export function HowWeWorkPage() {
  return (
    <main className={styles.page}>
      <HowWeWorkFlowSection />
      <WorkMessageScene />
      <WorkMotionMount />
    </main>
  );
}
