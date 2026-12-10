import type { Metadata } from "next";

import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { legalRobots } from "@/features/legalPages/model/legalPublication";
import { privacyDocument } from "@/features/legalPages/model/privacyContent";
import { LegalPage } from "@/features/legalPages/ui/LegalPage";

export const metadata: Metadata = {
  title: privacyDocument.metaTitle,
  description: privacyDocument.metaDescription,
  robots: legalRobots(),
};

export default function PrivacyPolicyRoute() {
  return (
    <>
      <SiteHeader />
      <LegalPage document={privacyDocument} dateKind="privacy" />
      <SiteFooter />
    </>
  );
}
