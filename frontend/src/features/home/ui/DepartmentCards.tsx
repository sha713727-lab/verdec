import Link from "next/link";

import type { HomeDepartmentsSection } from "../model/departmentTypes";
import styles from "./DepartmentCards.module.css";

type DepartmentCardsProps = {
  section: HomeDepartmentsSection;
};

export function DepartmentCards({ section }: DepartmentCardsProps) {
  return (
    <section id="services" className={styles.section} data-reveal-section>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{section.eyebrow}</p>
          <h2>{section.heading}</h2>
        </div>
        <div className={styles.grid}>
          {section.items.map((department) => (
            <Link
              key={department.id ?? `${department.number}-${department.name}`}
              href={department.href}
              className={styles.card}
              data-reveal-item
            >
              <span className={styles.fill} aria-hidden="true" />
              <p className={styles.number}>{department.number}</p>
              <p className={styles.descriptor}>{department.descriptor}</p>
              <h3>{department.name}</h3>
              <p className={styles.copy}>{department.copy}</p>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
