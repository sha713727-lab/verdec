export type NavLeaf = {
  label: string;
  href: string;
};

export type NavGroup = {
  label: string;
  children: readonly NavLeaf[];
};

export type NavItem = NavLeaf | NavGroup;

export function isNavGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

export const navLinks: readonly NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Services", href: "/services" },
  {
    label: "Policy",
    children: [
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

export const heroContent = {
  eyebrow: "THREE SPECIALIST DEPARTMENTS. ONE COMPANY.",
  highlightWord: "you",
  h1Before: "Your business deserves more than scattered services. One connected team, built around ",
  h1After: ".",
  supporting:
    "Finance, technology and dispatch — connected through Verdechgroup, with the right team for every next step.",
  primaryCta: { label: "DISCUSS REQUIREMENTS", href: "/contact" },
  secondaryCta: { label: "OUR SERVICES", href: "/#services" },
  scrollLabel: "SCROLL — THAT'S HOW IT BEGINS",
} as const;

export const swarmPrompts = [
  "who can handle our monthly bookkeeping?",
  "who can build our new business website?",
  "who can support our truck dispatch?",
  "who can improve our digital workflows?",
  "can one company connect the right teams?",
  "who can help reconcile our accounts?",
  "can we improve our online presence?",
  "can we get help with dispatch paperwork?",
  "who can redesign our service website?",
  "who can turn our requirements into a plan?",
] as const;

export const conversationContent = {
  note: "A CLEAR STARTING POINT",
  question: "who can connect the right services for my business?",
  answerLabel: "Verdechgroup",
  answerIntro: "Start with your requirement. Verdechgroup connects you with the relevant specialist team:",
  answerItems: [
    "Finance and accounting support.",
    "Technology and digital services.",
    "Dispatch and logistics coordination.",
  ],
  answerClose: "One place to begin. A clear next step with the right team.",
  tags: [
    { label: "Business support", detail: "Finance & accounting" },
    { label: "Technology & digital", detail: "Digital delivery" },
    { label: "Dispatch", detail: "Logistics coordination" },
  ],
  verdict: "The right team changes what happens next.",
} as const;

export const gaugeContent = {
  value: 40,
  unitLabel: "OUT OF 100",
  headingLine1: "The readiness",
  headingLine2: "score.",
  supporting:
    "An illustrative score showing how business readiness could be assessed across operations, technology and support.",
  honesty: "Illustrative example — not a measured result.",
} as const;

export const growthEvidenceContent = {
  eyebrow: "PROGRESS YOU CAN MEASURE",
  headingLine1: "Progress isn't just a promise.",
  headingLine2: "It should be measurable.",
  caption: "ILLUSTRATIVE GROWTH TREND · SIX MONTHS",
  months: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"] as const,
  yTicks: [60, 40, 20, 0] as const,
  title: "Illustrative six-month growth trend",
  description:
    "An example trend increasing from approximately 9 in February to 40 in July. Not a verified business performance result.",
} as const;

export const evidenceStoryContent = {
  stats: [
    {
      id: "departments",
      value: "3",
      description:
        "Specialist departments connected through one company: Finance & Accounting, Dispatch and Technology.",
      source: "Verdechgroup · SERVICE SCOPE",
    },
    {
      id: "regions",
      value: "3",
      description:
        "Target regions for service delivery and coordination — the United States, Canada and Europe.",
      source: "Verdechgroup · SERVICE SCOPE",
    },
    {
      id: "brand",
      value: "1",
      description:
        "One unified brand as the starting point for every enquiry, with the right team for the next step.",
      source: "Verdechgroup · SERVICE SCOPE",
    },
  ],
  ranking: {
    title: "How recommendation share can look in an illustrative sample.",
    subtitle: "ILLUSTRATIVE COMPARISON · NOT MARKET DATA",
    max: 17.3,
    rows: [
      { id: "c1", label: "Competitor 1", value: 16.5, color: "#394257", highlight: false },
      { id: "you", label: "You", value: 13.7, color: "#9cc41c", highlight: true },
      { id: "c2", label: "Competitor 2", value: 12.4, color: "#566074", highlight: false },
      { id: "c3", label: "Competitor 3", value: 11.5, color: "#747d8f", highlight: false },
      { id: "c4", label: "Competitor 4", value: 10.6, color: "#949bab", highlight: false },
      { id: "c5", label: "Competitor 5", value: 10.0, color: "#b3b8c2", highlight: false },
      { id: "c6", label: "Competitor 6", value: 8.3, color: "#cdd0d7", highlight: false },
    ],
  },
} as const;

export const processContent = {
  heading: "The right team. A clear next step.",
  steps: [
    {
      number: "01",
      title: "Understand the requirement",
      copy: "Tell us what you need. We identify the relevant department and the information needed to begin.",
    },
    {
      number: "02",
      title: "Agree the next steps",
      copy: "The specialist team discusses scope, responsibilities, and a practical way forward.",
    },
    {
      number: "03",
      title: "Deliver with clarity",
      copy: "Work proceeds against the agreed scope, with communication and support suited to the service.",
    },
  ],
} as const;

export const enquiryContent = {
  note: "START HERE",
  heading:
    "Your next step should bring things together. Start with the team built around your requirements.",
  italic: "Three departments. One place to begin.",
  timelineStart: "Your requirements",
  timelineEnd: "A clear next step with the right team",
  ctaHeading: "Tell us what you need.",
  ctaBody:
    "Share your business name to continue to the contact form. Submitting a name alone does not send an enquiry.",
  placeholder: "What is your business called?",
  button: "START A CONVERSATION",
} as const;

export const departments = [
  {
    number: "01",
    name: "Finance & Accounting",
    descriptor: "Finance",
    copy: "Bookkeeping, reconciliations, and accounting support for businesses and professional firms.",
    href: "/services/finance-accounting",
  },
  {
    number: "02",
    name: "Technology & Digital",
    descriptor: "Technology",
    copy: "Websites, applications, design, and digital services built around your business goals.",
    href: "/services/technology-services",
  },
  {
    number: "03",
    name: "Truck Dispatch",
    descriptor: "Dispatch",
    copy: "Dispatch communication, load coordination, documentation, and operational support.",
    href: "/services/truck-dispatch",
  },
] as const;

export const statusRows = [
  {
    label: "CONNECTED",
    text: "A defined requirement, a relevant team, and an agreed next step.",
    state: "connected" as const,
  },
  {
    label: "SEPARATE",
    text: "Individual services are in place, with coordination still to resolve.",
    state: "separate" as const,
  },
  {
    label: "UNCLEAR",
    text: "Scope, responsibility, or the next step has yet to be defined.",
    state: "unclear" as const,
  },
] as const;

export const faqs = [
  {
    question: "What does Verdechgroup do?",
    answer:
      "Verdechgroup brings together Finance & Accounting, Technology & Digital, and Truck Dispatch. Start with your requirement and we connect you with the relevant team.",
  },
  {
    question: "Can I enquire about more than one service?",
    answer:
      "Yes. Describe the services you need so the relevant teams can discuss the scope and responsibilities with you.",
  },
  {
    question: "Who will handle my enquiry?",
    answer:
      "Your enquiry is directed to the department suited to the work. Specialist service and support arrangements are explained before you proceed.",
  },
  {
    question: "How do I get started?",
    answer:
      "Use the contact form to share your service requirement and contact details. The relevant team can then discuss the information and next steps needed.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Pricing depends on the service and agreed scope. Request details from the relevant department before committing to the work.",
  },
] as const;

export const footerContent = {
  equationLeft: "Your ambition",
  equationRight: "our team.",
  claim:
    "Verdechgroup connects specialist departments so your next step starts with the right team — not a scattered set of unrelated services.",
  columns: [
    {
      label: "SERVICES",
      links: departments.map((d) => ({ label: d.name, href: d.href })),
    },
    {
      label: "COMPANY",
      links: [
        { label: "About Verdechgroup", href: "/about" },
        { label: "Insights", href: "/insights" },
        { label: "How we work", href: "/how-we-work" },
        { label: "Our brands", href: "/about#brands" },
      ],
    },
    {
      label: "CONTACT & INFORMATION",
      links: [
        { label: "Contact", href: "/contact" },
        { label: "Support", href: "/contact?intent=support" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
        { label: "Privacy Policy", href: "/privacy-policy" },
      ],
    },
  ],
} as const;
