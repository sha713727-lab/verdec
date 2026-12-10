export type WebsiteImpactKind = "public" | "internal" | "inquiry";

export type WebsiteImpactInfo = {
  kind: WebsiteImpactKind;
  summary: string;
  affectedPage?: string;
  routes?: readonly string[];
  section?: string;
  publishingRequired?: boolean;
  viewHref?: string;
};

/** Derived from admin-integration-map + live public routes in this repo. */
export const websiteImpactByPath: Record<string, WebsiteImpactInfo> = {
  "/admin": {
    kind: "internal",
    summary: "Internal management only. Changes do not affect the public website.",
  },
  "/admin/brands": {
    kind: "public",
    summary:
      "Published brand tiles appear in About → OUR WORK when the brand is active.",
    affectedPage: "About",
    routes: ["/about"],
    section: "OUR WORK",
    publishingRequired: false,
    viewHref: "/about#about-work",
  },
  "/admin/clients": {
    kind: "internal",
    summary: "Internal management only. Changes do not affect the public website.",
  },
  "/admin/projects": {
    kind: "internal",
    summary:
      "Internal management only. Project records are never published to the public website.",
  },
  "/admin/sales-leads": {
    kind: "inquiry",
    summary:
      "Incoming records from public Contact and Start a Project flows. Not shown on the public website.",
    routes: ["/contact", "/start-a-project"],
  },
  "/admin/finance": {
    kind: "internal",
    summary: "Internal management only. Changes do not affect the public website.",
  },
  "/admin/invoices": {
    kind: "internal",
    summary: "Internal management only. Changes do not affect the public website.",
  },
  "/admin/employees": {
    kind: "internal",
    summary: "Internal management only. Changes do not affect the public website.",
  },
  "/admin/cms": {
    kind: "public",
    summary: "Website CMS controls public content. Publishing may be required per item.",
    routes: ["/", "/insights", "/services", "/about"],
  },
  "/admin/cms/insights": {
    kind: "public",
    summary:
      "Published changes appear on the Insights listing and individual article pages.",
    affectedPage: "Insights",
    routes: ["/insights", "/insights/[slug]"],
    section: "Reading index / articles",
    publishingRequired: true,
    viewHref: "/insights",
  },
  "/admin/cms/services": {
    kind: "public",
    summary:
      "Published service cards appear on the homepage services section and /services routes.",
    affectedPage: "Home / Services",
    routes: ["/", "/services", "/services/[slug]"],
    section: "WHAT WE DO / service pages",
    publishingRequired: true,
    viewHref: "/services",
  },
  "/admin/cms/brands": {
    kind: "public",
    summary:
      "Published brand tiles appear in About → OUR WORK when the brand is active.",
    affectedPage: "About",
    routes: ["/about"],
    section: "OUR WORK",
    viewHref: "/about#about-work",
  },
  "/admin/cms/faqs": {
    kind: "public",
    summary: "Published FAQs appear in the homepage FAQ accordion.",
    affectedPage: "Home",
    routes: ["/"],
    section: "FAQ",
    publishingRequired: true,
    viewHref: "/#faq",
  },
  "/admin/cms/team": {
    kind: "internal",
    summary:
      "Team management uses the Employees directory. Changes do not automatically publish to About.",
  },
  "/admin/reports": {
    kind: "internal",
    summary: "Internal management only. Changes do not affect the public website.",
  },
  "/admin/settings": {
    kind: "internal",
    summary:
      "Internal security settings. Changes do not affect the public website.",
  },
};

export function resolveWebsiteImpact(pathname: string): WebsiteImpactInfo {
  const exact = websiteImpactByPath[pathname];
  if (exact) return exact;
  const prefixes = Object.keys(websiteImpactByPath).sort(
    (a, b) => b.length - a.length,
  );
  for (const prefix of prefixes) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return websiteImpactByPath[prefix]!;
    }
  }
  return {
    kind: "internal",
    summary: "Internal management only. Changes do not affect the public website.",
  };
}
