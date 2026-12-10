import { financeAccountingContent } from "@/features/serviceDetail/model/serviceDetailContent";
import { financeAccountingSlots } from "@/features/serviceDetail/model/serviceSlotAssets";

import { ServiceDetailPage } from "./ServiceDetailPage";

export function FinanceAccountingDetail() {
  return (
    <ServiceDetailPage
      content={financeAccountingContent}
      slots={financeAccountingSlots}
    />
  );
}
