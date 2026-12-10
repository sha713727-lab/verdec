import { brandsManifest, type BrandShapeKind } from "./brandsManifest";

export type PortfolioSlot = {
  id: string;
  name: string;
  shape: BrandShapeKind;
  href: string;
  logo: string;
  hoverLogo: string;
  logoWidth: number;
  logoHeight: number;
  isWordmark: boolean;
};

const shapes: BrandShapeKind[] = [
  "circle",
  "square",
  "hexagon",
  "diamond",
  "pentagon",
];

/** Single row of brand tiles — one slot per approved brand. */
export const portfolioSlots: readonly PortfolioSlot[] = brandsManifest.map(
  (brand, index) => ({
    id: brand.id,
    name: brand.name,
    shape: shapes[index % shapes.length]!,
    href: brand.href,
    logo: brand.logo,
    hoverLogo: brand.hoverLogo,
    logoWidth: brand.logoWidth,
    logoHeight: brand.logoHeight,
    isWordmark: brand.isWordmark,
  }),
);
