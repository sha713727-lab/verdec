import type { ServiceDetailSlug } from "./serviceDetailSlugs";
import { financeAccountingContent } from "./financeAccountingContent";
import { oakReinContent } from "./oakReinContent";
import type { ServiceDetailContent } from "./serviceDetailTypes";
import { technologyServicesContent } from "./technologyServicesContent";
import { truckDispatchContent } from "./truckDispatchContent";

export type {
  CapabilityCard,
  ServiceDetailContent,
  StoryBlock,
} from "./serviceDetailTypes";

export {
  financeAccountingContent,
  oakReinContent,
  technologyServicesContent,
  truckDispatchContent,
};

export function contentForSlug(slug: ServiceDetailSlug): ServiceDetailContent {
  switch (slug) {
    case "truck-dispatch":
      return truckDispatchContent;
    case "finance-accounting":
      return financeAccountingContent;
    case "technology-services":
      return technologyServicesContent;
    case "oak-rein":
      return oakReinContent;
  }
}
