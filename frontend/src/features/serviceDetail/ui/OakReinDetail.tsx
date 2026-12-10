import { oakReinContent } from "@/features/serviceDetail/model/serviceDetailContent";
import { oakReinSlots } from "@/features/serviceDetail/model/serviceSlotAssets";

import { ServiceDetailPage } from "./ServiceDetailPage";

export function OakReinDetail() {
  return <ServiceDetailPage content={oakReinContent} slots={oakReinSlots} />;
}
