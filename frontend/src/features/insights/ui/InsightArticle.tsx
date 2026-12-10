import Image from "next/image";
import Link from "next/link";

import type { CssCustomProperties } from "@/shared/lib/cssCustomProperties";

import type { InsightRecord } from "../model/insightTypes";
import styles from "./InsightArticle.module.css";
import { InsightsMotionMount } from "./InsightsMotionMount";
import { renderInlineMarkdown } from "./renderInlineMarkdown";

type InsightArticleProps = {
  record: InsightRecord;
  next: InsightRecord;
};

export function InsightArticle({ record, next }: InsightArticleProps) {
  const readingMinutes = Math.max(1, Math.ceil(record.wordCount / 200));
  const leadStyle: CssCustomProperties = {
    "--vi-at": record.image.articleFocalPoint,
    "--vi-at-m": record.image.articleFocalPoint,
  };

  return (
    <main id="main">
      <article>
        <header className={`vi-dark ${styles.intro}`}>
          <Link href="/insights#reading-index" className={styles.back}>
            ← BACK TO INSIGHTS
          </Link>
          <p className={styles.rail}>
            <span>{record.department}</span>
            <span aria-hidden="true">/</span>
            <span>{record.format}</span>
          </p>
          <h1 className={styles.title}>{record.title}</h1>
          <p className={styles.summary}>{record.summary}</p>
          <p className={styles.meta}>
            <span>{record.author}</span>
            <time dateTime={record.sampleDate}>{record.sampleDateLabel}</time>
            <span>{readingMinutes} MIN READ</span>
          </p>
        </header>
        <div className={styles.leadBand}>
          <figure className={styles.lead}>
            <div className={styles.frame} style={leadStyle}>
              <Image
                src={record.image.src}
                alt={record.image.alt}
                width={record.image.width}
                height={record.image.height}
                sizes="(min-width: 1500px) 1400px, 100vw"
                preload
                className={styles.image}
              />
            </div>
            <figcaption className={styles.credit}>
              Photo:{" "}
              <a
                href={record.image.sourceUrl}
                rel="noopener noreferrer"
                className={styles.creditLink}
              >
                {record.image.credit}
              </a>
            </figcaption>
          </figure>
        </div>
        <div className={`vi-paper ${styles.reading}`}>
          <div className={styles.prose}>
            {record.intro.map((paragraph) => (
              <p key={paragraph}>{renderInlineMarkdown(paragraph)}</p>
            ))}
            {record.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{renderInlineMarkdown(paragraph)}</p>
                ))}
              </section>
            ))}
            <nav className={styles.pager} aria-label="More insights">
              <Link href="/insights#reading-index" className={styles.pagerLink}>
                ← BACK TO INSIGHTS
              </Link>
              <Link href={next.href} className={styles.pagerLink}>
                NEXT INSIGHT →
              </Link>
            </nav>
          </div>
        </div>
      </article>
      <InsightsMotionMount />
    </main>
  );
}
