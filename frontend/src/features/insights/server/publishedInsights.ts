import "server-only";

import type { InsightRecord } from "@/features/insights/model/insightTypes";
import {
  getAllSlugs as getStaticSlugs,
  getBySlug as getStaticBySlug,
  getFeatured as getStaticFeatured,
  getIndexCards as getStaticIndexCards,
} from "@/features/insights/model/insightsRecords";
import { backendPublicJson } from "@/shared/server/backendFetch";

export type PublicCmsSource = "static" | "backend";

export function getPublicCmsSource(): PublicCmsSource {
  const value = process.env.PUBLIC_CMS_SOURCE?.trim().toLowerCase();
  if (value === "backend") return "backend";
  return "static";
}

type PublicInsight = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  role: string;
  sortOrder: number;
  department: string;
  format: string;
  author: string;
  body?: {
    intro?: string[];
    sections?: Array<{ heading: string; paragraphs: string[] }>;
    titleLines?: string[];
    name?: string;
    category?: string;
    sampleDateLabel?: string;
  };
  cover: Partial<{
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
    mobileFocalPoint: string;
    articleFocalPoint: string;
    sourceUrl: string;
    credit: string;
  }>;
  seo: Partial<{ title: string; description: string }>;
  publishedAt: string | null;
  sampleDate: string | null;
  wordCount: number | null;
  readingTimeMinutes: number | null;
};

function mapToRecord(item: PublicInsight): InsightRecord {
  const cover = item.cover ?? {};
  const body = item.body ?? {};
  const seo = item.seo ?? {};
  return {
    id: item.id,
    slug: item.slug,
    href: `/insights/${item.slug}`,
    role: item.role === "featured" ? "featured" : "index",
    order: item.sortOrder,
    department: item.department,
    format: item.format,
    title: item.title,
    titleLines: body.titleLines ?? [item.title],
    titleSize: "large",
    name: body.name ?? item.department,
    category: body.category ?? item.format,
    summary: item.summary,
    author: "Verdechgroup Editorial",
    sampleDate: "2026-12-03",
    sampleDateLabel: body.sampleDateLabel ?? item.sampleDate ?? "",
    isSample: true,
    wordCount: item.wordCount ?? 0,
    readingTimeMinutes: item.readingTimeMinutes ?? 1,
    seoTitle: seo.title ?? item.title,
    seoDescription: seo.description ?? item.summary,
    image: {
      src: cover.src ?? "",
      alt: cover.alt ?? "",
      width: cover.width ?? 1600,
      height: cover.height ?? 900,
      focalPoint: cover.focalPoint ?? "50% 50%",
      mobileFocalPoint: cover.mobileFocalPoint ?? "50% 50%",
      articleFocalPoint: cover.articleFocalPoint ?? "50% 50%",
      sourceUrl: cover.sourceUrl ?? "",
      credit: cover.credit ?? "",
    },
    intro: body.intro ?? [],
    sections: body.sections ?? [],
  };
}

function staticRecords(): InsightRecord[] {
  return [getStaticFeatured(), ...getStaticIndexCards()];
}

async function fetchBackendRecords(): Promise<InsightRecord[] | null> {
  if (!process.env.BACKEND_URL?.trim()) return null;

  const result = await backendPublicJson<{ items: PublicInsight[] }>(
    "/api/v1/public/insights",
  );
  if (!result.ok) {
    if (getPublicCmsSource() === "backend") {
      throw new Error(`Published insights unavailable: ${result.message}`);
    }
    return null;
  }
  if (result.data.items.length === 0) return null;
  return result.data.items.map(mapToRecord);
}

export async function listPublishedInsightRecords(): Promise<InsightRecord[]> {
  const backend = await fetchBackendRecords();
  if (backend) return backend;
  return staticRecords();
}

export async function getPublishedInsightBySlug(
  slug: string,
): Promise<InsightRecord | null> {
  if (process.env.BACKEND_URL?.trim()) {
    const result = await backendPublicJson<{ insight: PublicInsight }>(
      `/api/v1/public/insights/${encodeURIComponent(slug)}`,
    );
    if (result.ok) return mapToRecord(result.data.insight);
    if (result.status !== 404 && getPublicCmsSource() === "backend") {
      throw new Error(`Published insight unavailable: ${result.message}`);
    }
    if (result.status === 404 && getPublicCmsSource() === "backend") {
      return null;
    }
  } else if (getPublicCmsSource() === "backend") {
    throw new Error("Published insight unavailable: BACKEND_URL missing");
  }

  return getStaticBySlug(slug) ?? null;
}

export async function listPublishedInsightSlugs(): Promise<string[]> {
  const records = await listPublishedInsightRecords();
  if (records.length > 0) return records.map((item) => item.slug);
  return getStaticSlugs();
}
