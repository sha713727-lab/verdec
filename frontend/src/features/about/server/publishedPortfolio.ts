import "server-only";

import type { PortfolioSlot } from "@/features/about/model/portfolioSlots";
import { portfolioSlots as staticSlots } from "@/features/about/model/portfolioSlots";
import type { BrandShapeKind } from "@/features/about/model/brandsManifest";
import { backendPublicJson } from "@/shared/server/backendFetch";

const shapes: readonly BrandShapeKind[] = [
  "circle",
  "square",
  "hexagon",
  "diamond",
  "pentagon",
];

function asShape(value: string): BrandShapeKind {
  return shapes.includes(value as BrandShapeKind)
    ? (value as BrandShapeKind)
    : "circle";
}

type PublicBrand = {
  id: string;
  slug: string;
  name: string;
  href: string;
  logo: string;
  hoverLogo: string;
  shape: string;
  sortOrder: number;
  logoWidth: number;
  logoHeight: number;
  isWordmark: boolean;
};

export async function getPublishedPortfolioSlots(): Promise<
  readonly PortfolioSlot[]
> {
  if (!process.env.BACKEND_URL?.trim()) {
    return staticSlots;
  }

  const result = await backendPublicJson<{ items: PublicBrand[] }>(
    "/api/v1/public/brands",
  );

  if (!result.ok) {
    if (process.env.PUBLIC_CMS_SOURCE?.trim().toLowerCase() === "backend") {
      throw new Error(`Published brands unavailable: ${result.message}`);
    }
    return staticSlots;
  }

  if (result.data.items.length === 0) {
    return staticSlots;
  }

  return result.data.items.map((item) => ({
    id: item.slug || item.id,
    name: item.name,
    shape: asShape(item.shape),
    href: item.href || "#",
    logo: item.logo,
    hoverLogo: item.hoverLogo || item.logo,
    logoWidth: item.logoWidth || 1200,
    logoHeight: item.logoHeight || 1200,
    isWordmark: item.isWordmark,
  }));
}
