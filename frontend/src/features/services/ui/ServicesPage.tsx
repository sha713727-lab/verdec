import { ServicesPickSection } from "./ServicesPickSection";
import styles from "./ServicesPage.module.css";

export function ServicesPage() {
  return (
    <main className={styles.page}>
      <ServicesPickSection />
    </main>
  );
}
