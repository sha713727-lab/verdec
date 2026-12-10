import type { Metadata } from "next";

import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { servicesPickerMeta } from "@/features/services/model/servicesPickerCopy";
import { ServicesPage } from "@/features/services/ui/ServicesPage";
import { ThinkForwardCta } from "@/features/thinkForwardCta/ui/ThinkForwardCta";

export const metadata: Metadata = {
  title: servicesPickerMeta.title,
  description: servicesPickerMeta.description,
};

export default function ServicesRoute() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <ServicesPage />
          <ThinkForwardCta />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
