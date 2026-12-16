import type { Metadata } from "next";

import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { HowWeWorkPage } from "@/features/howWeWork/ui/HowWeWorkPage";
import { ThinkForwardCta } from "@/features/thinkForwardCta/ui/ThinkForwardCta";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "Every Verdechgroup project starts with a conversation. We work in clear stages: discovery, planning, execution and review.",
};

export default function HowWeWorkRoute() {
  return (
    <>
      <SiteHeader />
      <HowWeWorkPage />
      <ThinkForwardCta />
      <SiteFooter />
    </>
  );
}
