const SHAPES = [
  "circle",
  "square",
  "hexagon",
  "diamond",
  "pentagon",
] as const;

export type BrandShape = (typeof SHAPES)[number];

export type BrandInput = {
  slug: string;
  name: string;
  externalUrl: string;
  logoPath: string;
  hoverLogoPath: string;
  shape: BrandShape;
  sortOrder: number;
  logoWidth: number;
  logoHeight: number;
  isWordmark: boolean;
  isActive: boolean;
};

export function isBrandShape(value: string): value is BrandShape {
  return (SHAPES as readonly string[]).includes(value);
}

export function slugifyBrandName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function readBrandInput(body: Record<string, unknown>): BrandInput {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const slugRaw = typeof body.slug === "string" ? body.slug.trim() : "";
  const slug = slugRaw || slugifyBrandName(name);
  const shapeRaw = typeof body.shape === "string" ? body.shape : "circle";
  if (!isBrandShape(shapeRaw)) {
    throw new Error("Invalid shape");
  }
  return {
    slug,
    name,
    externalUrl:
      typeof body.externalUrl === "string" ? body.externalUrl.trim() : "",
    logoPath: typeof body.logoPath === "string" ? body.logoPath.trim() : "",
    hoverLogoPath:
      typeof body.hoverLogoPath === "string" ? body.hoverLogoPath.trim() : "",
    shape: shapeRaw,
    sortOrder:
      typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
        ? body.sortOrder
        : 0,
    logoWidth:
      typeof body.logoWidth === "number" && Number.isFinite(body.logoWidth)
        ? body.logoWidth
        : 1200,
    logoHeight:
      typeof body.logoHeight === "number" && Number.isFinite(body.logoHeight)
        ? body.logoHeight
        : 1200,
    isWordmark: body.isWordmark === true,
    isActive: body.isActive !== false,
  };
}
