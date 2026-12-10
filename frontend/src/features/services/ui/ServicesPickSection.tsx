"use client";

import Link from "next/link";

import { useServicesPickerReveal } from "../hooks/useServicesPickerReveal";
import {
  servicePickerCards,
  servicesPickerHeading,
} from "../model/servicesPickerCopy";
import { ServiceArrow } from "./icons/ServiceArrow";
import { servicePickerArts } from "./servicePickerArts";
import styles from "./ServicesPickSection.module.css";
import "./servicesPickerBreakpoints.css";

export function ServicesPickSection() {
  const rootRef = useServicesPickerReveal();

  return (
    <section
      ref={rootRef}
      className={styles.picker}
      data-svc-picker
      aria-labelledby="svc-picker-title"
    >
      <h1
        className={styles.heading}
        id="svc-picker-title"
        data-svc-heading
      >
        {servicesPickerHeading}
      </h1>
      <ul className={styles.grid} data-svc-grid role="list">
        {servicePickerCards.map((card, index) => {
          const Art = servicePickerArts[card.id];
          return (
            <li
              key={card.id}
              className={styles.item}
              data-svc-item
              style={{ ["--order" as string]: String(index) }}
            >
              <Link
                href={card.href}
                className={styles.card}
                data-svc-card
              >
                <h2 className={styles.title} data-svc-title>
                  {card.title}
                </h2>
                <span className={styles.art} data-svc-art aria-hidden="true">
                  <Art />
                </span>
                <span className={styles.bottom} data-svc-bottom>
                  <span className={styles.description}>{card.description}</span>
                  <span className={styles.arrow} data-svc-arrow>
                    <ServiceArrow />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
