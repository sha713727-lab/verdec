import { serviceContacts } from "./serviceDetailSlugs";
import type { ServiceDetailContent } from "./serviceDetailTypes";

export const truckDispatchContent: ServiceDetailContent = {
  slug: "truck-dispatch",
  heroLines: ["TRUCK DISPATCH", "SERVICES"],
  heroSubline: "Loads, routes and communication in one coordinated desk.",
  heroWordmark: "Verdechgroup",
  heroCalloutLabel: "Discuss dispatch",
  heroCalloutHref: serviceContacts["truck-dispatch"],
  anchors: [
    { href: "#intro", label: "Overview" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#story-one", label: "Process" },
    { href: "#outcome", label: "Outcomes" },
  ],
  statementEyebrow: "DISPATCH WITH CLARITY",
  statement:
    "Coordinate load opportunities, schedules and driver communication around how your fleet actually runs — without inventing promises.",
  introTitle: "Keep freight moving with context.",
  introBody:
    "From planning to the yard, status stays visible so dispatch decisions stay grounded in the current load.",
  introCtaLabel: "Explore capabilities",
  capabilitiesDisplay: ["LOADS &", "ROUTES"],
  capabilitiesBody: [
    "Every capability maps to real dispatch work: planning, routing, communication, docks and paperwork.",
    "Use the carousel to review what this service covers — then enquire with that context ready.",
  ],
  capabilities: [
    {
      title: "Load planning",
      description: "Build workable plans before trucks roll.",
      slot: "d01",
    },
    {
      title: "Routing",
      description: "Schedule paths without exposing private data.",
      slot: "d02",
    },
    {
      title: "Driver desk",
      description: "Live coordination when plans change.",
      slot: "d03",
    },
    {
      title: "Dock ops",
      description: "Align loading with the dispatch window.",
      slot: "d04",
    },
    {
      title: "Paperwork",
      description: "Keep required checks in the same conversation.",
      slot: "d05",
    },
  ],
  stories: [
    {
      displayLine1: "PLAN &",
      displayLine2: "MOVE",
      kicker: "Yard",
      title: "From dock to departure.",
      body: "See the move as it forms — equipment, timing and the next handoff.",
      ctaLabel: "Talk about dispatch",
      ctaHref: serviceContacts["truck-dispatch"],
      main: "e01",
      detail: "e02",
      surface: "accent",
    },
    {
      displayLine1: "CONNECT &",
      displayLine2: "DELIVER",
      kicker: "Team",
      title: "Drivers and desk together.",
      body: "Keep the people who move freight aligned with the people who plan it.",
      ctaLabel: "Start a conversation",
      ctaHref: serviceContacts["truck-dispatch"],
      main: "f01",
      detail: "f02",
      surface: "light",
    },
  ],
  outcomeAlt: "Truck on an open road — illustrative",
};
