import type { ServiceAsset, ServiceDetailSlug } from "./serviceDetailSlugs";

/** V4 logical slots — mapped to existing public WebPs only (reuse, no generation). */
export type ServiceSlotId =
  | "a01"
  | "b01"
  | "b02"
  | "b03"
  | "d01"
  | "d02"
  | "d03"
  | "d04"
  | "d05"
  | "e01"
  | "e02"
  | "f01"
  | "f02"
  | "g01";

export type ServiceSlotMap = Record<ServiceSlotId, ServiceAsset>;

/** File on disk for each logical slot (b03 reuses existing c01.webp). */
const FILE_FOR_SLOT: Record<ServiceSlotId, string> = {
  a01: "a01.webp",
  b01: "b01.webp",
  b02: "b02.webp",
  b03: "c01.webp",
  d01: "d01.webp",
  d02: "d02.webp",
  d03: "d03.webp",
  d04: "d04.webp",
  d05: "d05.webp",
  e01: "e01.webp",
  e02: "e02.webp",
  f01: "f01.webp",
  f02: "f02.webp",
  g01: "g01.webp",
};

const SLOT_DIMS: Record<ServiceSlotId, { width: number; height: number }> = {
  a01: { width: 2400, height: 1500 },
  b01: { width: 1200, height: 1600 },
  b02: { width: 1600, height: 1200 },
  b03: { width: 1600, height: 1200 },
  d01: { width: 1920, height: 1080 },
  d02: { width: 1600, height: 900 },
  d03: { width: 1600, height: 900 },
  d04: { width: 1600, height: 900 },
  d05: { width: 1600, height: 900 },
  e01: { width: 1200, height: 1600 },
  e02: { width: 1200, height: 900 },
  f01: { width: 1200, height: 1600 },
  f02: { width: 1200, height: 900 },
  g01: { width: 2400, height: 1790 },
};

function slot(
  slug: ServiceDetailSlug,
  id: ServiceSlotId,
  alt: string,
  focal = "50% 50%",
): ServiceAsset {
  const dim = SLOT_DIMS[id];
  return {
    src: `/vordec-services/${slug}/${FILE_FOR_SLOT[id]}`,
    width: dim.width,
    height: dim.height,
    alt,
    focal,
  };
}

function buildMap(
  slug: ServiceDetailSlug,
  alts: Record<ServiceSlotId, string>,
  focals: Partial<Record<ServiceSlotId, string>> = {},
): ServiceSlotMap {
  const ids = Object.keys(SLOT_DIMS) as ServiceSlotId[];
  const map = {} as ServiceSlotMap;
  for (const id of ids) {
    map[id] = slot(slug, id, alts[id], focals[id] ?? "50% 50%");
  }
  return map;
}

export const truckDispatchSlots: ServiceSlotMap = buildMap(
  "truck-dispatch",
  {
    a01: "Semi-truck on a highway near a logistics yard — illustrative",
    b01: "Dispatcher working at multiple monitors — illustrative",
    b02: "Driver preparing a vehicle before departure — illustrative",
    b03: "Truck at a logistics loading dock — illustrative",
    d01: "Load planning workstation — illustrative",
    d02: "Route planning map without private data — illustrative",
    d03: "Dispatcher on a headset call — illustrative",
    d04: "Freight on a loading dock — illustrative",
    d05: "Paperwork review at a dispatch desk — illustrative",
    e01: "Truck moving through a distribution yard — illustrative",
    e02: "Close-up of truck wheel and trailer — illustrative",
    f01: "Driver talking with a dispatcher — illustrative",
    f02: "Dispatcher reviewing a logistics schedule — illustrative",
    g01: "Truck on an open road — illustrative",
  },
  { a01: "62% 50%", b01: "48% 28%" },
);

export const financeAccountingSlots: ServiceSlotMap = buildMap(
  "finance-accounting",
  {
    a01: "Finance workspace with ledgers and calm daylight — illustrative",
    b01: "Accountant reviewing statements at a desk — illustrative",
    b02: "Close-up of calculator and organised documents — illustrative",
    b03: "Meeting table with financial reports — illustrative",
    d01: "Bookkeeping workstation — illustrative",
    d02: "Reconciliation screens without private figures — illustrative",
    d03: "Monthly reporting binder and laptop — illustrative",
    d04: "Payroll preparation documents — illustrative",
    d05: "Advisory conversation over printed reports — illustrative",
    e01: "Organised finance desk in use — illustrative",
    e02: "Detail of stamped invoices and folders — illustrative",
    f01: "Team reviewing monthly numbers — illustrative",
    f02: "Hands annotating a financial summary — illustrative",
    g01: "City business district context for finance work — illustrative",
  },
);

export const technologyServicesSlots: ServiceSlotMap = buildMap(
  "technology-services",
  {
    a01: "Software team at studio monitors — illustrative",
    b01: "Designer working on an interface — illustrative",
    b02: "Close-up of sketchbook and stylus — illustrative",
    b03: "Team reviewing a digital prototype — illustrative",
    d01: "Web development workstation — illustrative",
    d02: "Mobile application design board — illustrative",
    d03: "Software engineering desk — illustrative",
    d04: "Quality assurance test setup — illustrative",
    d05: "Technical consultation conversation — illustrative",
    e01: "Developers reviewing code together — illustrative",
    e02: "Hands typing at a workstation — illustrative",
    f01: "Team collaboration session — illustrative",
    f02: "Interface design detail on screen — illustrative",
    g01: "Digital product review in a studio — illustrative",
  },
  { a01: "65% 50%" },
);

export const oakReinSlots: ServiceSlotMap = buildMap(
  "oak-rein",
  {
    a01: "Horse with elegant riding equipment — illustrative",
    b01: "Equestrian portrait with refined tack — illustrative",
    b02: "Leather bridle and bit detail — illustrative",
    b03: "Quiet paddock light on horse and tack — illustrative",
    d01: "Brand and product storytelling desk — illustrative",
    d02: "Crafted tack arranged for presentation — illustrative",
    d03: "Digital experience for an equestrian brand — illustrative",
    d04: "Client care conversation for riders — illustrative",
    d05: "Seasonal campaign materials — illustrative",
    e01: "Horse and tack in editorial light — illustrative",
    e02: "Close-up of polished leather reins — illustrative",
    f01: "Rider-facing brand journey still — illustrative",
    f02: "Detail of saddle stitching — illustrative",
    g01: "Open field equestrian scene — illustrative",
  },
  { a01: "48% 42%" },
);

export function slotsForSlug(slug: ServiceDetailSlug): ServiceSlotMap {
  switch (slug) {
    case "truck-dispatch":
      return truckDispatchSlots;
    case "finance-accounting":
      return financeAccountingSlots;
    case "technology-services":
      return technologyServicesSlots;
    case "oak-rein":
      return oakReinSlots;
  }
}
