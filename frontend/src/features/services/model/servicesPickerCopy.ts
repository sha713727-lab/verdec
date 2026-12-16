export const servicesPickerMeta = {
  title: "Services · Verdechgroup",
  description:
    "Pick a Verdechgroup service — Dispatch, Finance & Accounting, Tech services, or Oak & Rein — and open the service detail page.",
} as const;

export const servicesPickerHeading = "Pick a service." as const;

export type ServicePickerCardId =
  | "dispatch"
  | "finance"
  | "tech"
  | "oak-rein";

export type ServicePickerCard = {
  id: ServicePickerCardId;
  title: string;
  description: string;
  href: string;
};

export const servicePickerCards: readonly ServicePickerCard[] = [
  {
    id: "dispatch",
    title: "Dispatch",
    description: "Logistics & coordination",
    href: "/services/truck-dispatch",
  },
  {
    id: "finance",
    title: "Finance & Accounting",
    description: "Bookkeeping & accounting support",
    href: "/services/finance-accounting",
  },
  {
    id: "tech",
    title: "Tech services",
    description: "Digital & software solutions",
    href: "/services/technology-services",
  },
  {
    id: "oak-rein",
    title: "Oak & Rein",
    description: "Premium equestrian brand craft",
    href: "/services/oak-rein",
  },
] as const;
