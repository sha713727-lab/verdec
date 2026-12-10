import type { ServiceDetailSlug } from "./serviceDetailSlugs";

export type CapabilityCard = {
  title: string;
  description: string;
  slot: "d01" | "d02" | "d03" | "d04" | "d05";
};

export type StoryBlock = {
  displayLine1: string;
  displayLine2: string;
  kicker: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  main: "e01" | "f01";
  detail: "e02" | "f02";
  surface: "accent" | "light";
};

/** V4 screenshot-locked content record — one per active route. */
export type ServiceDetailContent = {
  slug: ServiceDetailSlug;
  heroLines: readonly [string, string];
  heroSubline: string;
  heroWordmark: string;
  heroCalloutLabel: string;
  heroCalloutHref: string;
  anchors: readonly { href: string; label: string }[];
  statementEyebrow: string;
  statement: string;
  introTitle: string;
  introBody: string;
  introCtaLabel: string;
  capabilitiesDisplay: readonly [string, string];
  capabilitiesBody: readonly [string, string];
  capabilities: readonly CapabilityCard[];
  stories: readonly [StoryBlock, StoryBlock];
  outcomeAlt: string;
};
