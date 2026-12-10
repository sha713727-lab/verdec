import "server-only";

import { faqs as staticFaqs } from "@/features/home/model/vordechContent";
import { backendPublicJson } from "@/shared/server/backendFetch";

export type PublishedFaq = {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
};

function staticPublishedFaqs(): PublishedFaq[] {
  return staticFaqs.map((faq, index) => ({
    id: `static-${index}`,
    question: faq.question,
    answer: faq.answer,
    sortOrder: index,
  }));
}

export async function getPublishedFaqs(): Promise<PublishedFaq[]> {
  if (!process.env.BACKEND_URL?.trim()) {
    return staticPublishedFaqs();
  }

  const result = await backendPublicJson<{ items: PublishedFaq[] }>(
    "/api/v1/public/faqs",
  );

  if (!result.ok) {
    if (process.env.PUBLIC_CMS_SOURCE?.trim().toLowerCase() === "backend") {
      throw new Error(`Published FAQs unavailable: ${result.message}`);
    }
    return staticPublishedFaqs();
  }

  if (result.data.items.length === 0) {
    return staticPublishedFaqs();
  }

  return result.data.items;
}
