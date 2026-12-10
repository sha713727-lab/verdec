import type { InsightRecord } from "../model/insightTypes";
import { FeaturedInsight } from "./FeaturedInsight";
import { InsightsHero } from "./InsightsHero";
import { InsightsMotionMount } from "./InsightsMotionMount";
import { InsightsStatement } from "./InsightsStatement";
import { ReadingIndex } from "./ReadingIndex";

type InsightsPageProps = {
  featured: InsightRecord;
  indexCards: InsightRecord[];
};

export function InsightsPage({ featured, indexCards }: InsightsPageProps) {
  return (
    <main id="main">
      <InsightsHero />
      <FeaturedInsight featured={featured} />
      <ReadingIndex cards={indexCards} />
      <InsightsStatement />
      <InsightsMotionMount />
    </main>
  );
}
