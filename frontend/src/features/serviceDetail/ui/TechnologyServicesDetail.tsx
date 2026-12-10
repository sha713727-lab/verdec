import { technologyServicesContent } from "@/features/serviceDetail/model/serviceDetailContent";
import { technologyServicesSlots } from "@/features/serviceDetail/model/serviceSlotAssets";

import { ServiceDetailPage } from "./ServiceDetailPage";

export function TechnologyServicesDetail() {
  return (
    <ServiceDetailPage
      content={technologyServicesContent}
      slots={technologyServicesSlots}
    />
  );
}
