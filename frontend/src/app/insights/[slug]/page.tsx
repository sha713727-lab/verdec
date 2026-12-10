import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  getPublishedInsightBySlug,
  listPublishedInsightRecords,
  listPublishedInsightSlugs,
} from "@/features/insights/server/publishedInsights";
import { getAllSlugs as getStaticInsightSlugs } from "@/features/insights/model/insightsRecords";
import { InsightArticle } from "@/features/insights/ui/InsightArticle";
import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { ThinkForwardCta } from "@/features/thinkForwardCta/ui/ThinkForwardCta";
import "@/features/insights/ui/insightsTokens.css";

/** Backend CMS reads are request-time (uncached fetch). */
export const instant = false;

type InsightRouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const slugs = await listPublishedInsightSlugs();
    if (slugs.length > 0) return slugs.map((slug) => ({ slug }));
  } catch {
    // Build / generateStaticParams must not fail closed on Backend outage.
  }
  return getStaticInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: InsightRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const record = await getPublishedInsightBySlug(slug);
  if (!record) {
    return {};
  }
  return {
    title: { absolute: record.seoTitle },
    description: record.seoDescription,
  };
}

export default async function InsightRoute({ params }: InsightRouteProps) {
  const { slug } = await params;
  const [record, all] = await Promise.all([
    getPublishedInsightBySlug(slug),
    listPublishedInsightRecords(),
  ]);
  if (!record) {
    notFound();
  }
  const index = all.findIndex((item) => item.slug === slug);
  const next = all[(index + 1) % all.length] ?? record;

  return (
    <>
      <SiteHeader />
      <div className="v-insights">
        <InsightArticle record={record} next={next} />
        <ThinkForwardCta />
        <SiteFooter />
      </div>
    </>
  );
}
