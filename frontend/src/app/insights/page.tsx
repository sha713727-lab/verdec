import type { Metadata } from "next";

import { insightsMeta } from "@/features/insights/model/insightsPageCopy";
import { listPublishedInsightRecords } from "@/features/insights/server/publishedInsights";
import { InsightsPage } from "@/features/insights/ui/InsightsPage";
import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { ThinkForwardCta } from "@/features/thinkForwardCta/ui/ThinkForwardCta";
import "@/features/insights/ui/insightsTokens.css";

/** Backend CMS reads are request-time (uncached fetch). */
export const instant = false;

export const metadata: Metadata = {
  title: insightsMeta.title,
  description: insightsMeta.description,
};

export default async function InsightsRoute() {
  const records = await listPublishedInsightRecords();
  const sorted = [...records].sort((a, b) => a.order - b.order);
  const featured =
    sorted.find((item) => item.role === "featured") ?? sorted[0];
  if (!featured) {
    throw new Error("No published insights available");
  }
  const indexCards = sorted.filter((item) => item.id !== featured.id);

  return (
    <>
      <SiteHeader />
      <div className="v-insights">
        <InsightsPage featured={featured} indexCards={indexCards} />
        <ThinkForwardCta />
        <SiteFooter />
      </div>
    </>
  );
}
