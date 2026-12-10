import Image from "next/image";
import Link from "next/link";

import type { CssCustomProperties } from "@/shared/lib/cssCustomProperties";

import type { InsightRecord } from "../model/insightTypes";
import styles from "./InsightCard.module.css";
import { InsightsArrow } from "./InsightsArrow";

type InsightCardProps = {
  record: InsightRecord;
  span: number;
  offsetTop: number;
};

export function InsightCard({ record, span, offsetTop }: InsightCardProps) {
  const titleId = `insight-title-${record.id}`;
  const summaryId = `insight-summary-${record.id}`;
  const isWide = span >= 7;
  const itemStyle: CssCustomProperties = {
    "--vi-span": span,
    "--vi-top": `${offsetTop}px`,
  };
  const faceStyle: CssCustomProperties = {
    "--vi-at": record.image.focalPoint,
    "--vi-at-m": record.image.mobileFocalPoint,
  };
  const kicker = `NOTE / ${String(record.order + 1).padStart(2, "0")}`;

  return (
    <li className={styles.item} style={itemStyle}>
      <Link
        href={record.href}
        className={`vi-image-link ${styles.card}`}
        aria-labelledby={titleId}
        aria-describedby={summaryId}
      >
        <div
          className={`vi-picture ${styles.face} ${isWide ? styles.wide : styles.narrow}`}
          style={faceStyle}
        >
          <Image
            src={record.image.src}
            alt={record.image.alt}
            width={record.image.width}
            height={record.image.height}
            sizes={
              isWide
                ? "(min-width: 851px) 56vw, 100vw"
                : "(min-width: 851px) 40vw, 100vw"
            }
            className={styles.image}
          />
          <span className={styles.scrim} aria-hidden="true" />
          <span className={styles.kicker}>{kicker}</span>
          <span className={styles.arrow} aria-hidden="true">
            <InsightsArrow className={styles.arrowIcon} />
          </span>
          <h3 id={titleId} className={styles.title}>
            {record.titleLines.map((line) => (
              <span key={line} className={styles.plate}>
                {line}{" "}
              </span>
            ))}
          </h3>
        </div>
        <div className={styles.meta}>
          <span className={styles.name}>{record.name}</span>
          <span className={styles.category}>{record.category}</span>
        </div>
        <p id={summaryId} className={styles.summary}>
          {record.summary}
        </p>
      </Link>
    </li>
  );
}
