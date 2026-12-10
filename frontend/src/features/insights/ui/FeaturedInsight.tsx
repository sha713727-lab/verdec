import Image from "next/image";
import Link from "next/link";

import type { CssCustomProperties } from "@/shared/lib/cssCustomProperties";
import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import type { InsightRecord } from "../model/insightTypes";
import { featuredRail } from "../model/insightsPageCopy";
import { InsightsArrow } from "./InsightsArrow";
import styles from "./FeaturedInsight.module.css";
import { SectionCaption } from "./SectionCaption";

type FeaturedInsightProps = {
  featured: InsightRecord;
};

export function FeaturedInsight({ featured }: FeaturedInsightProps) {
  const lastIndex = featured.titleLines.length - 1;
  const pictureStyle: CssCustomProperties = {
    "--vi-at": featured.image.focalPoint,
    "--vi-at-m": featured.image.mobileFocalPoint,
  };

  return (
    <section
      id="featured"
      className={`vi-paper ${styles.featured}`}
      aria-labelledby="featured-title"
    >
      <SectionCaption left={featuredRail.left} right={featuredRail.right} />
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{featuredRail.eyebrow}</p>
          <h2 id="featured-title" className={styles.title}>
            {featured.titleLines.map((line, index) =>
              index === lastIndex ? (
                <span
                  key={line}
                  className={`vi-glitch ${styles.line} ${styles.accent}`}
                  data-text={line}
                >
                  {line}
                </span>
              ) : (
                <span key={line} className={styles.line}>
                  {line}
                </span>
              ),
            )}
          </h2>
          <p className={styles.body}>{featured.summary}</p>
          <div className={styles.action}>
            <WaveRevealButton href={featured.href} geometry="button">
              READ THE INSIGHT
            </WaveRevealButton>
          </div>
        </div>
        <Link href={featured.href} className={`vi-image-link ${styles.media}`}>
          <figure>
            <div
              className={`vi-picture ${styles.picture}`}
              style={pictureStyle}
            >
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                width={featured.image.width}
                height={featured.image.height}
                sizes="(min-width: 851px) 56vw, 100vw"
                className={styles.image}
              />
              <span className={styles.mask} aria-hidden="true" />
            </div>
            <figcaption className={styles.caption}>
              <span>BUSINESS SYSTEMS / EDITORIAL PERSPECTIVE</span>
              <span className={styles.note}>
                NOTE / 01 <InsightsArrow className={styles.arrow} />
              </span>
            </figcaption>
          </figure>
        </Link>
      </div>
    </section>
  );
}
