export const serviceDetailSlugs = [
  "truck-dispatch",
  "finance-accounting",
  "technology-services",
  "oak-rein",
] as const;

export type ServiceDetailSlug = (typeof serviceDetailSlugs)[number];

export function isServiceDetailSlug(
  value: string,
): value is ServiceDetailSlug {
  return (serviceDetailSlugs as readonly string[]).includes(value);
}

export type ServiceAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  focal: string;
};

export type ServiceDiscoveryLink = {
  slug: ServiceDetailSlug;
  label: string;
};

export const serviceContacts = {
  "truck-dispatch": "/start-a-project",
  "finance-accounting": "/start-a-project",
  "technology-services": "/start-a-project",
  "oak-rein": "/start-a-project",
} as const satisfies Record<ServiceDetailSlug, string>;

export const serviceMeta = {
  "truck-dispatch": {
    name: "Dispatch",
    title: "Dispatch",
    description:
      "Verdechgroup dispatch — coordinate load opportunities, schedules and communication around your fleet preferences.",
  },
  "finance-accounting": {
    name: "Finance & Accounting",
    title: "Finance & Accounting",
    description:
      "Verdechgroup Finance & Accounting — bookkeeping and accounting support within an agreed scope and reporting cadence.",
  },
  "technology-services": {
    name: "Tech services",
    title: "Tech services",
    description:
      "Verdechgroup Tech services — design, development and technology planning with clear milestones.",
  },
  "oak-rein": {
    name: "Oak & Rein",
    title: "Oak & Rein",
    description:
      "Oak & Rein — premium equestrian brand craft, product story and client experience.",
  },
} as const satisfies Record<
  ServiceDetailSlug,
  { name: string; title: string; description: string }
>;

export function discoveryLinksFor(
  current: ServiceDetailSlug,
): readonly ServiceDiscoveryLink[] {
  return serviceDetailSlugs
    .filter((slug) => slug !== current)
    .map((slug) => ({
      slug,
      label: serviceMeta[slug].name,
    }));
}
