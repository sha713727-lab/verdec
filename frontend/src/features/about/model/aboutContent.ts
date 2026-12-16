export const aboutMeta = {
  title: "About Verdechgroup",
  description:
    "Verdechgroup connects Dispatch, Finance & Accounting, and Tech services — clear communication, practical solutions, reliable execution.",
} as const;

export const aboutHeroContent = {
  eyebrow: "THREE DEPARTMENTS · ONE SHARED DIRECTION",
  headingLine1: "We bring businesses",
  headingLine2Before: "and people ",
  headingLine2Accent: "together.",
  imageSrc: "/images/about/about-hero.jpg",
  imageAlt:
    "Colleagues reviewing connected services on a large display — illustrative workplace scene",
} as const;

export const aboutStoryContent = {
  label: "OUR STORY",
  headingLine1: "We work personally,",
  headingLine2: "clearly and without complexity.",
  lead: "Logistics, finance & accounting and technology work together under one direction.",
  body: "Our teams focus on practical solutions, direct communication and dependable execution. We connect everyday operations with the digital tools that support them.",
  imageSrc: "/images/about/gallery/gallery-01-office.webp",
  imageAlt:
    "Team collaborating in a naturally lit workspace — illustrative imagery",
} as const;

export const aboutValuesContent = {
  label: "WHAT MATTERS TO US",
  headingLine1: "Good service feels simple,",
  headingLine2Before: "works reliably, and ",
  headingLine2Accent: "puts people",
  headingLine3: "first.",
  items: [
    {
      id: "v1",
      surface: "plain" as const,
      title: "Work together",
      copy: "Clear communication and shared priorities.",
    },
    {
      id: "v2",
      surface: "dark" as const,
      title: "Smart and efficient",
      copy: "Practical processes without unnecessary complexity.",
    },
    {
      id: "v3",
      surface: "plain" as const,
      title: "Keep improving",
      copy: "Refine our systems as needs evolve.",
    },
    {
      id: "v4",
      surface: "lime" as const,
      title: "Quality matters",
      copy: "Careful work from planning to delivery.",
    },
    {
      id: "v5",
      surface: "dark" as const,
      title: "Attention to detail",
      copy: "Focus on the small things that make service feel effortless.",
    },
    {
      id: "v6",
      surface: "plain" as const,
      title: "Pride in our work",
      copy: "A thoughtful approach to every department.",
    },
  ],
} as const;

export const aboutPeopleContent = {
  headingBefore: "The ",
  headingAccent: "people",
  headingAfter: " behind Verdechgroup",
  profiles: [
    {
      id: "p1",
      detailsId: "team-details-01",
      name: "Leadership",
      role: "Strategy & direction",
      bio: "Approved leadership biography will appear here when verified for publication. This card is a department role placeholder, not a named individual claim.",
      imageSrc: "/images/about/team/vordech-team-male.webp",
      imageAlt: "Illustrative team portrait for leadership role placeholder",
      imagePosition: "50% 38%",
      kind: "portrait" as const,
    },
    {
      id: "p2",
      detailsId: "team-details-02",
      name: "Operations",
      role: "Delivery & coordination",
      bio: "Approved operations biography will appear here when verified for publication. This card is a department role placeholder, not a named individual claim.",
      imageSrc: "/images/about/team/vordech-team-02.webp",
      imageAlt: "Illustrative team portrait for operations role placeholder",
      imagePosition: "58% 28%",
      kind: "portrait" as const,
    },
  ],
  network: {
    id: "p3",
    detailsId: "team-details-03",
    name: "Specialist network",
    role: "Expertise across our departments",
    bio: "Our teams bring together expertise across dispatch, technology and finance & accounting. We coordinate the right specialists for each project.",
    kind: "network" as const,
  },
} as const;

export const aboutBenefitsContent = {
  label: "WHY WORK WITH Verdechgroup?",
  headingLine1: "Move faster,",
  headingLine2Before: "with people who ",
  headingLine2Accent: "understand",
  headingLine3: "your business.",
  items: [
    {
      id: "b1",
      surface: "accent" as const,
      title: "Everything under one roof",
      copy: "Dispatch, finance & accounting and technology come together in one business.",
      diagram: "layers" as const,
    },
    {
      id: "b2",
      surface: "light" as const,
      title: "Direct contact",
      copy: "Speak to the team responsible for your service, with clear updates and practical next steps.",
      diagram: "message" as const,
    },
    {
      id: "b3",
      surface: "dark" as const,
      title: "Personal approach",
      copy: "We take time to understand how your business works and what it needs.",
      diagram: "location" as const,
    },
    {
      id: "b4",
      surface: "light" as const,
      title: "Technically strong",
      copy: "We combine reliable processes and practical software solutions with careful implementation.",
      diagram: "code" as const,
    },
    {
      id: "b5",
      surface: "dark" as const,
      title: "Built for growth",
      copy: "Services that can adapt as your operations and priorities develop.",
      diagram: "growth" as const,
    },
  ],
} as const;

export const aboutSocialContent = {
  heading: "Follow our latest work",
  /** No verified public Instagram URL — CTA omitted until one exists. */
  ctaLabel: "Instagram",
  href: null as string | null,
} as const;

/** Factual department indices — not fabricated portfolio/uptime metrics. */
export const aboutMetricsContent = {
  items: [
    { label: "Dispatch", value: "01" },
    { label: "Finance", value: "02" },
    { label: "Technology", value: "03" },
  ],
} as const;

export const aboutGalleryContent = {
  slots: [
    {
      id: "g1",
      src: "/images/about/gallery/gallery-04-team-male.webp",
      alt: "Illustrative monochrome team portrait",
      position: "50% 28%",
      aspect: "portrait" as const,
    },
    {
      id: "g2",
      src: "/images/about/gallery/gallery-02-pitch.webp",
      alt: "Illustrative operations environment",
      position: "50% 40%",
      aspect: "landscape" as const,
    },
    {
      id: "g3",
      src: "/images/about/gallery/gallery-05-team-female.webp",
      alt: "Illustrative monochrome team portrait",
      position: "58% 28%",
      aspect: "wide" as const,
    },
    {
      id: "g4",
      src: "/images/about/gallery/gallery-01-office.webp",
      alt: "Workspace collaboration scene — illustrative",
      position: "50% 45%",
      aspect: "landscape" as const,
    },
    {
      id: "g5",
      src: "/images/about/gallery/gallery-03-entrance.webp",
      alt: "Workspace entrance with lime architectural accent — illustrative",
      position: "58% 50%",
      aspect: "wide" as const,
    },
  ],
} as const;

export const aboutWorkIntroContent = {
  label: "OUR WORK",
  headingLine1: "Work we",
  headingLine2: "stand behind",
  ctaLabel: "View projects",
  ctaHref: "/services",
} as const;

export const aboutReviewsContent = {
  label: "Client feedback",
  headingBefore: "What our clients",
  headingAccent: "say",
  ctaLabel: "Explore our services",
  ctaHref: "/services",
  emptyNote:
    "Approved client testimonials will appear here when permissioned for publication. Invented reviews are not shown.",
  items: [] as readonly {
    id: string;
    initials: string;
    quote: string;
    name: string;
    role: string;
    draft: boolean;
  }[],
} as const;
