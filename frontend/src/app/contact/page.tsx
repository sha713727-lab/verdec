import type { Metadata } from "next";

import { contactPageMeta } from "@/features/contactPage/model/contactPageCopy";
import { getContactLinkedInUrl } from "@/features/contactPage/model/contactPublicConfig";
import { ContactPage } from "@/features/contactPage/ui/ContactPage";
import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";

export const metadata: Metadata = {
  title: contactPageMeta.title,
  description: contactPageMeta.description,
};

export default function ContactRoute() {
  return (
    <>
      <SiteHeader />
      <ContactPage linkedInUrl={getContactLinkedInUrl()} />
      <SiteFooter />
    </>
  );
}
