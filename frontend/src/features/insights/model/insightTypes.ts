export type InsightImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint: string;
  mobileFocalPoint: string;
  articleFocalPoint: string;
  sourceUrl: string;
  credit: string;
};

export type InsightSection = {
  heading: string;
  paragraphs: string[];
};

export type InsightRecord = {
  id: string;
  slug: string;
  href: string;
  role: "featured" | "index";
  order: number;
  department: string;
  format: string;
  title: string;
  titleLines: string[];
  titleSize: "large" | "compact";
  name: string;
  category: string;
  summary: string;
  author: "Verdechgroup Editorial";
  sampleDate: "2026-12-03";
  sampleDateLabel: string;
  isSample: true;
  wordCount: number;
  readingTimeMinutes: number;
  seoTitle: string;
  seoDescription: string;
  image: InsightImage;
  intro: string[];
  sections: InsightSection[];
};

export const INDEX_SPANS = [7, 5, 5, 7, 7, 5] as const;
export const INDEX_OFFSETS = [0, 90, 0, 70, 0, 90] as const;
