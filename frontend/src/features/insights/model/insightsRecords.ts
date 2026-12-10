import { INDEX_OFFSETS, INDEX_SPANS, type InsightRecord } from "./insightTypes";
import { insightsRecords } from "./insightsRecordList";

export { INDEX_OFFSETS, INDEX_SPANS };

export function getFeatured(): InsightRecord {
  const featured = insightsRecords.find((item) => item.role === "featured");
  if (!featured) {
    throw new Error("Featured insight missing");
  }
  return featured;
}

export function getIndexCards(): InsightRecord[] {
  return insightsRecords
    .filter((item) => item.role === "index")
    .sort((a, b) => a.order - b.order);
}

export function getBySlug(slug: string): InsightRecord | undefined {
  return insightsRecords.find((item) => item.slug === slug);
}

export function getNextInsight(slug: string): InsightRecord {
  const index = insightsRecords.findIndex((item) => item.slug === slug);
  if (index < 0) {
    return insightsRecords[0]!;
  }
  return insightsRecords[(index + 1) % insightsRecords.length]!;
}

export function getAllSlugs(): string[] {
  return insightsRecords.map((item) => item.slug);
}
