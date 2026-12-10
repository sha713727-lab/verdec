import type { ServiceNavItem } from "./servicesNavTypes";

export const servicesNavItems: readonly ServiceNavItem[] = [
  {
    id: "truck-dispatch",
    label: "TRUCK DISPATCH",
    href: "/services/truck-dispatch",
    external: false,
    imageSrc: "/images/services-nav/truck-dispatch.webp",
    imageAlt: "Semi-truck on a freight route",
    imageWidth: 1200,
    imageHeight: 1500,
    matchRoute: (pathname) =>
      pathname === "/services/truck-dispatch" ||
      pathname.startsWith("/services/truck-dispatch/"),
  },
  {
    id: "oak-rein",
    label: "OAK & REIN",
    href: "/services/oak-rein",
    external: false,
    imageSrc: "/images/services-nav/oak-rein.webp",
    imageAlt: "Horse with elegant riding equipment",
    imageWidth: 1200,
    imageHeight: 1500,
    matchRoute: (pathname) =>
      pathname === "/services/oak-rein" ||
      pathname.startsWith("/services/oak-rein/"),
  },
  {
    id: "jz",
    label: "JZ",
    href: "/services/technology-services",
    external: false,
    imageSrc: "/images/services-nav/jz.webp",
    imageAlt: "Technology workspace",
    imageWidth: 1200,
    imageHeight: 1500,
    matchRoute: (pathname) =>
      pathname === "/services/technology-services" ||
      pathname.startsWith("/services/technology-services/"),
  },
  {
    id: "quantara-financials",
    label: "QUANTARA FINANCIALS",
    href: "/services/finance-accounting",
    external: false,
    imageSrc: "/images/services-nav/quantara-financials.webp",
    imageAlt: "Finance and accounting workspace",
    imageWidth: 1200,
    imageHeight: 1500,
    matchRoute: (pathname) =>
      pathname === "/services/finance-accounting" ||
      pathname.startsWith("/services/finance-accounting/"),
  },
] as const;

export function resolveServicesNavCurrentId(
  pathname: string,
): ServiceNavItem["id"] | null {
  for (const item of servicesNavItems) {
    if (item.matchRoute?.(pathname)) {
      return item.id;
    }
  }
  return null;
}
