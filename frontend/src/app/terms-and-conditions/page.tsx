import type { Metadata } from "next";

import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { legalRobots } from "@/features/legalPages/model/legalPublication";
import { termsDocument } from "@/features/legalPages/model/termsContent";
import { LegalPage } from "@/features/legalPages/ui/LegalPage";

export const metadata: Metadata = {
  title: termsDocument.metaTitle,
  description: termsDocument.metaDescription,
  robots: legalRobots(),
};

export default function TermsAndConditionsRoute() {
  return (
    <>
      <SiteHeader />
      <LegalPage document={termsDocument} dateKind="terms" />
      <SiteFooter />
    </>
  );
}
