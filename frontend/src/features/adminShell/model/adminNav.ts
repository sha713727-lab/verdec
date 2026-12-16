export type AdminNavItem = {
  href: string;
  label: string;
};

/** Exact order from Verdechgroup admin plan. */
export const adminNavItems: readonly AdminNavItem[] = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/brands", label: "Brands" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/sales-leads", label: "Leads & Inquiries" },
  { href: "/admin/finance", label: "Finance" },
  { href: "/admin/employees", label: "Employees" },
  { href: "/admin/cms", label: "Website CMS" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/settings", label: "Settings" },
] as const;

export const cmsNavItems: readonly AdminNavItem[] = [
  { href: "/admin/cms/insights", label: "Insights / Blogs" },
  { href: "/admin/cms/services", label: "Services" },
  { href: "/admin/cms/brands", label: "Brands" },
  { href: "/admin/cms/faqs", label: "FAQs" },
  { href: "/admin/cms/team", label: "Team" },
] as const;

export function isAdminNavActive(pathname: string, href: string): boolean {
  if (href === "/admin") {
    return pathname === "/admin";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
