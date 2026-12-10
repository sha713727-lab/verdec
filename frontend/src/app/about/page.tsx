import type { Metadata } from "next";

import { aboutMeta } from "@/features/about/model/aboutContent";
import { getPublishedPortfolioSlots } from "@/features/about/server/publishedPortfolio";
import { AboutPage } from "@/features/about/ui/AboutPage";
import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { ThinkForwardCta } from "@/features/thinkForwardCta/ui/ThinkForwardCta";

/** Backend brand tiles are request-time. */
export const instant = false;

export const metadata: Metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
};

export default async function AboutRoute() {
  const portfolioSlots = await getPublishedPortfolioSlots();

  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <AboutPage portfolioSlots={portfolioSlots} />
          <ThinkForwardCta />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
