import { serviceContacts } from "./serviceDetailSlugs";
import type { ServiceDetailContent } from "./serviceDetailTypes";

export const oakReinContent: ServiceDetailContent = {
  slug: "oak-rein",
  heroLines: ["OAK &", "REIN"],
  heroSubline: "Premium equestrian brand craft — presence, tack and trust.",
  heroWordmark: "Verdechgroup",
  heroCalloutLabel: "Discuss Oak & Rein",
  heroCalloutHref: serviceContacts["oak-rein"],
  anchors: [
    { href: "#intro", label: "Overview" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#story-one", label: "Process" },
    { href: "#outcome", label: "Outcomes" },
  ],
  statementEyebrow: "EQUESTRIAN WITH CARE",
  statement:
    "Oak & Rein shapes a refined equestrian presence — clear brand signals, careful product story and service that respects the horse and the rider.",
  introTitle: "Craft that holds the reins.",
  introBody:
    "From brand voice to customer journey, every touchpoint should feel considered — never rushed, never generic.",
  introCtaLabel: "Explore capabilities",
  capabilitiesDisplay: ["BRAND &", "SERVICE"],
  capabilitiesBody: [
    "Capabilities cover how Oak & Rein shows up: brand clarity, product storytelling, digital experience and client care.",
    "Review each area, then enquire with the scope you need next.",
  ],
  capabilities: [
    {
      title: "Brand presence",
      description: "A clear voice across digital and print.",
      slot: "d01",
    },
    {
      title: "Product story",
      description: "Tack and craft told without noise.",
      slot: "d02",
    },
    {
      title: "Digital experience",
      description: "Sites and flows that feel premium.",
      slot: "d03",
    },
    {
      title: "Client care",
      description: "Support that stays personal and precise.",
      slot: "d04",
    },
    {
      title: "Campaign polish",
      description: "Seasonal stories with disciplined detail.",
      slot: "d05",
    },
  ],
  stories: [
    {
      displayLine1: "SHAPE &",
      displayLine2: "SIGNAL",
      kicker: "Brand",
      title: "Make the mark unmistakable.",
      body: "Align wordmark, photography and product language so Oak & Rein reads as one house.",
      ctaLabel: "Talk about Oak & Rein",
      ctaHref: serviceContacts["oak-rein"],
      main: "e01",
      detail: "e02",
      surface: "accent",
    },
    {
      displayLine1: "RIDE &",
      displayLine2: "REVEAL",
      kicker: "Journey",
      title: "From first look to lasting trust.",
      body: "Guide riders through discovery, selection and care with the same quiet confidence.",
      ctaLabel: "Start a conversation",
      ctaHref: serviceContacts["oak-rein"],
      main: "f01",
      detail: "f02",
      surface: "light",
    },
  ],
  outcomeAlt: "Horse with elegant riding equipment — illustrative",
};
