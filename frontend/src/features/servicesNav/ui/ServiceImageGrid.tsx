"use client";

import Image from "next/image";

import type { ServiceNavId, ServiceNavItem } from "../model/servicesNavTypes";
import styles from "./ServiceImageGrid.module.css";

type Props = {
  items: readonly ServiceNavItem[];
  previewId: ServiceNavId | null;
  revealed: boolean;
};

const SLOT_CLASS: Record<ServiceNavId, string> = {
  "truck-dispatch": styles.slotA1 ?? "",
  "oak-rein": styles.slotB1 ?? "",
  jz: styles.slotA2 ?? "",
  "quantara-financials": styles.slotB2 ?? "",
};

export function ServiceImageGrid({ items, previewId, revealed }: Props) {
  return (
    <div
      className={styles.gallery}
      aria-hidden="true"
      data-revealed={revealed ? "true" : "false"}
    >
      {items.map((item) => {
        const isActive = previewId === item.id;
        return (
          <div
            key={item.id}
            className={`${styles.tile} ${SLOT_CLASS[item.id]} ${isActive ? styles.tileActive : ""}`}
            data-service={item.id}
          >
            <Image
              className={styles.tileMuted}
              src={item.imageSrc}
              alt=""
              width={item.imageWidth}
              height={item.imageHeight}
              sizes="(max-width: 767px) 45vw, 22vw"
            />
            <Image
              className={styles.tileColor}
              src={item.imageSrc}
              alt=""
              width={item.imageWidth}
              height={item.imageHeight}
              sizes="(max-width: 767px) 45vw, 22vw"
            />
          </div>
        );
      })}
    </div>
  );
}
