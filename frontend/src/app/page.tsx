import { getHomeDepartmentsSection } from "@/features/home/server/homeDepartments";
import { getPublishedFaqs } from "@/features/home/server/publishedFaqs";
import { DepartmentCards } from "@/features/home/ui/DepartmentCards";
import { FaqSection } from "@/features/home/ui/FaqSection";
import { BackToTop } from "@/features/home/ui/BackToTop";
import { SiteFooter } from "@/features/home/ui/SiteFooter";
import { SiteHeader } from "@/features/home/ui/SiteHeader";
import { StatusExamples } from "@/features/home/ui/StatusExamples";
import { StoryShell } from "@/features/home/ui/StoryShell";
import { ThinkForwardCta } from "@/features/thinkForwardCta/ui/ThinkForwardCta";

/** Homepage departments/FAQs read from Backend when available. */
export const instant = false;

export default async function HomePage() {
  const [departments, faqs] = await Promise.all([
    getHomeDepartmentsSection(),
    getPublishedFaqs(),
  ]);

  return (
    <>
      <SiteHeader />
      <main>
        <StoryShell>
          <DepartmentCards section={departments} />
          <StatusExamples />
          <FaqSection items={faqs} />
          <ThinkForwardCta />
          <SiteFooter />
        </StoryShell>
      </main>
      <BackToTop />
    </>
  );
}
