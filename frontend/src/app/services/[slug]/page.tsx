import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { ThinkForwardCta } from "@/features/thinkForwardCta/ui/ThinkForwardCta";
import {
  isServiceDetailSlug,
  serviceDetailSlugs,
  serviceMeta,
  type ServiceDetailSlug,
} from "@/features/serviceDetail/model/serviceDetailSlugs";
import { FinanceAccountingDetail } from "@/features/serviceDetail/ui/FinanceAccountingDetail";
import { OakReinDetail } from "@/features/serviceDetail/ui/OakReinDetail";
import { TechnologyServicesDetail } from "@/features/serviceDetail/ui/TechnologyServicesDetail";
import { TruckDispatchDetail } from "@/features/serviceDetail/ui/TruckDispatchDetail";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceDetailSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isServiceDetailSlug(slug)) {
    return { title: "Service" };
  }
  const meta = serviceMeta[slug];
  return {
    title: meta.title,
    description: meta.description,
  };
}

function renderServicePage(slug: ServiceDetailSlug) {
  switch (slug) {
    case "truck-dispatch":
      return <TruckDispatchDetail />;
    case "finance-accounting":
      return <FinanceAccountingDetail />;
    case "technology-services":
      return <TechnologyServicesDetail />;
    case "oak-rein":
      return <OakReinDetail />;
  }
}

export default async function ServiceDetailRoute({ params }: PageProps) {
  const { slug } = await params;
  if (!isServiceDetailSlug(slug)) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          {renderServicePage(slug)}
          <ThinkForwardCta />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
