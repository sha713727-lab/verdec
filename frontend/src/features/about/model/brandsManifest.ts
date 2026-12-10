export type BrandShapeKind =
  | "circle"
  | "square"
  | "hexagon"
  | "diamond"
  | "pentagon";

export type BrandEntry = {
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

/** Approved partner brands — supplied color/white WebP pairs. */
export const brandsManifest: readonly BrandEntry[] = [
  {
    id: "quantara-financial",
    name: "Quantara Financial",
    shape: "circle",
    href: "https://quantarafinancial.info/",
    logo: "/images/brands/quantara-financial-color.webp",
    hoverLogo: "/images/brands/quantara-financial-white.webp",
    logoWidth: 1600,
    logoHeight: 640,
    isWordmark: true,
  },
  {
    id: "oak-rein",
    name: "Oak & Rein",
    shape: "diamond",
    href: "https://oakrein.com/",
    logo: "/images/brands/oak-rein-color.webp",
    hoverLogo: "/images/brands/oak-rein-white.webp",
    logoWidth: 1200,
    logoHeight: 1200,
    isWordmark: false,
  },
  {
    id: "jump-if-zero",
    name: "Jump If Zero",
    shape: "circle",
    href: "https://jumpifzero.com/",
    logo: "/images/brands/jump-if-zero-color.webp",
    hoverLogo: "/images/brands/jump-if-zero-white.webp",
    logoWidth: 1200,
    logoHeight: 1200,
    isWordmark: false,
  },
] as const;

export const approvedBrands = brandsManifest;
