import type { ComponentType } from "react";

import type { ServicePickerCardId } from "../model/servicesPickerCopy";
import { DispatchArt } from "./icons/DispatchArt";
import { FinanceAccountingArt } from "./icons/FinanceAccountingArt";
import { OakReinArt } from "./icons/OakReinArt";
import { TechServicesArt } from "./icons/TechServicesArt";

export const servicePickerArts: Record<ServicePickerCardId, ComponentType> = {
  dispatch: DispatchArt,
  finance: FinanceAccountingArt,
  tech: TechServicesArt,
  "oak-rein": OakReinArt,
};
