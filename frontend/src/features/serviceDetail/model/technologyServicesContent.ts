import { serviceContacts } from "./serviceDetailSlugs";
import type { ServiceDetailContent } from "./serviceDetailTypes";

export const technologyServicesContent: ServiceDetailContent = {
  slug: "technology-services",
  heroLines: ["TECHNOLOGY", "SERVICES"],
  heroSubline: "Design, build and support with milestones you can track.",
  heroWordmark: "Verdechgroup",
  heroCalloutLabel: "Discuss technology",
  heroCalloutHref: serviceContacts["technology-services"],
  anchors: [
    { href: "#intro", label: "Overview" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#story-one", label: "Process" },
    { href: "#outcome", label: "Outcomes" },
  ],
  statementEyebrow: "BUILD WITH CLEAR MILESTONES",
  statement:
    "Product, interface and implementation planned with milestones you can track — not an endless backlog.",
  introTitle: "Technology that serves the work.",
  introBody:
    "We shape tools and experiences around real workflows, then deliver in stages you can review.",
  introCtaLabel: "Explore capabilities",
  capabilitiesDisplay: ["DESIGN &", "BUILD"],
  capabilitiesBody: [
    "Capabilities span web delivery, product design, engineering, quality and technical consultation.",
    "Move through the carousel to see what this service covers before you enquire.",
  ],
  capabilities: [
    {
      title: "Web builds",
      description: "Sites and apps with production discipline.",
      slot: "d01",
    },
    {
      title: "Product design",
      description: "Interfaces shaped for how people work.",
      slot: "d02",
    },
    {
      title: "Engineering",
      description: "Implementation with reviewable checkpoints.",
      slot: "d03",
    },
    {
      title: "Quality",
      description: "Testing woven into delivery, not bolted on.",
      slot: "d04",
    },
    {
      title: "Consultation",
      description: "Technical decisions explained in plain language.",
      slot: "d05",
    },
  ],
  stories: [
    {
      displayLine1: "CODE &",
      displayLine2: "TEST",
      kicker: "Craft",
      title: "From sketch to system.",
      body: "Design and code stay close so the product does not drift.",
      ctaLabel: "Talk about technology",
      ctaHref: serviceContacts["technology-services"],
      main: "e01",
      detail: "e02",
      surface: "accent",
    },
    {
      displayLine1: "LAUNCH &",
      displayLine2: "SUPPORT",
      kicker: "Collaborate",
      title: "Teams that share the board.",
      body: "Workshops and reviews keep stakeholders in the same picture.",
      ctaLabel: "Start a conversation",
      ctaHref: serviceContacts["technology-services"],
      main: "f01",
      detail: "f02",
      surface: "light",
    },
  ],
  outcomeAlt: "Digital product review in a studio — illustrative",
};
