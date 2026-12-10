import { truckDispatchContent } from "@/features/serviceDetail/model/serviceDetailContent";
import { truckDispatchSlots } from "@/features/serviceDetail/model/serviceSlotAssets";

import { ServiceDetailPage } from "./ServiceDetailPage";

export function TruckDispatchDetail() {
  return (
    <ServiceDetailPage content={truckDispatchContent} slots={truckDispatchSlots} />
  );
}
