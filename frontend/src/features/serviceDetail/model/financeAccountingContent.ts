import { serviceContacts } from "./serviceDetailSlugs";
import type { ServiceDetailContent } from "./serviceDetailTypes";

export const financeAccountingContent: ServiceDetailContent = {
  slug: "finance-accounting",
  heroLines: ["FINANCE &", "ACCOUNTING"],
  heroSubline: "Books, reconciliations and reporting with a steady cadence.",
  heroWordmark: "Verdechgroup",
  heroCalloutLabel: "Discuss finance",
  heroCalloutHref: serviceContacts["finance-accounting"],
  anchors: [
    { href: "#intro", label: "Overview" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#story-one", label: "Process" },
    { href: "#outcome", label: "Outcomes" },
  ],
  statementEyebrow: "NUMBERS YOU CAN STAND BEHIND",
  statement:
    "Bookkeeping and accounting support within an agreed scope — reporting you can read, not a wall of noise.",
  introTitle: "Clarity across the month.",
  introBody:
    "We organise entries, reconciliations and reporting so finance stays usable for decisions you already make.",
  introCtaLabel: "Explore capabilities",
  capabilitiesDisplay: ["BOOKS &", "REPORTS"],
  capabilitiesBody: [
    "Capabilities cover the day-to-day work of keeping books clear: entries, reconciliation, reporting and support.",
    "Review each area in the carousel, then enquire with your entity and cadence in mind.",
  ],
  capabilities: [
    {
      title: "Bookkeeping",
      description: "Day-to-day entries with an agreed chart.",
      slot: "d01",
    },
    {
      title: "Reconciliation",
      description: "Accounts that close without mystery gaps.",
      slot: "d02",
    },
    {
      title: "Reporting",
      description: "Readable summaries on a set cadence.",
      slot: "d03",
    },
    {
      title: "Payroll prep",
      description: "Support around payroll inputs when scoped.",
      slot: "d04",
    },
    {
      title: "Advisory calls",
      description: "Time to walk numbers with a human.",
      slot: "d05",
    },
  ],
  stories: [
    {
      displayLine1: "REVIEW &",
      displayLine2: "RECONCILE",
      kicker: "Desk",
      title: "Work that stays organised.",
      body: "Documents and ledgers handled in a calm, repeatable rhythm.",
      ctaLabel: "Talk about finance",
      ctaHref: serviceContacts["finance-accounting"],
      main: "e01",
      detail: "e02",
      surface: "accent",
    },
    {
      displayLine1: "CLARITY &",
      displayLine2: "CONTROL",
      kicker: "Review",
      title: "Talk through the month.",
      body: "Sit with the figures so adjustments are intentional.",
      ctaLabel: "Start a conversation",
      ctaHref: serviceContacts["finance-accounting"],
      main: "f01",
      detail: "f02",
      surface: "light",
    },
  ],
  outcomeAlt: "City business district context for finance work — illustrative",
};
