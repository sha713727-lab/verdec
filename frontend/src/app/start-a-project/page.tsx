import type { Metadata } from "next";

import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { projectPageMeta } from "@/features/startProject/model/projectCopy";
import { StartProjectWizard } from "@/features/startProject/ui/StartProjectWizard";

export const metadata: Metadata = {
  title: projectPageMeta.title,
  description: projectPageMeta.description,
};

export default function StartAProjectRoute() {
  return (
    <>
      <SiteHeader />
      <StartProjectWizard />
      <SiteFooter />
    </>
  );
}
