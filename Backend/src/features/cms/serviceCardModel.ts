export type ServiceCardFields = {
  number: string;
  descriptor: string;
  href: string;
  sortOrder: number;
  showOnHome: boolean;
  sectionEyebrow: string;
  sectionHeading: string;
};

export const defaultSectionEyebrow = "WHAT WE DO";
export const defaultSectionHeading =
  "Three departments. One connected company.";

export function parseCard(content: unknown): ServiceCardFields {
  const root =
    content && typeof content === "object"
      ? (content as Record<string, unknown>)
      : {};
  const card =
    root.card && typeof root.card === "object"
      ? (root.card as Record<string, unknown>)
      : {};
  return {
    number: typeof card.number === "string" ? card.number : "",
    descriptor: typeof card.descriptor === "string" ? card.descriptor : "",
    href: typeof card.href === "string" ? card.href : "/start-a-project",
    sortOrder:
      typeof card.sortOrder === "number" && Number.isFinite(card.sortOrder)
        ? card.sortOrder
        : 0,
    showOnHome: card.showOnHome === true,
    sectionEyebrow:
      typeof card.sectionEyebrow === "string"
        ? card.sectionEyebrow
        : defaultSectionEyebrow,
    sectionHeading:
      typeof card.sectionHeading === "string"
        ? card.sectionHeading
        : defaultSectionHeading,
  };
}

export function mergeCardContent(
  existing: unknown,
  card: Partial<ServiceCardFields>,
): Record<string, unknown> {
  const root =
    existing && typeof existing === "object"
      ? { ...(existing as Record<string, unknown>) }
      : {};
  const prev = parseCard(existing);
  root.card = {
    number: card.number ?? prev.number,
    descriptor: card.descriptor ?? prev.descriptor,
    href: card.href ?? prev.href,
    sortOrder: card.sortOrder ?? prev.sortOrder,
    showOnHome: card.showOnHome ?? prev.showOnHome,
    sectionEyebrow: card.sectionEyebrow ?? prev.sectionEyebrow,
    sectionHeading: card.sectionHeading ?? prev.sectionHeading,
  };
  return root;
}

export function readCardInput(body: Record<string, unknown>): {
  slug?: string;
  title?: string;
  summary?: string;
  status?: string;
  card: Partial<ServiceCardFields>;
} {
  const status =
    typeof body.status === "string" ? body.status : undefined;
  if (
    status !== undefined &&
    !["draft", "published", "archived"].includes(status)
  ) {
    throw new Error("Invalid status");
  }
  const card: Partial<ServiceCardFields> = {};
  if (typeof body.number === "string") card.number = body.number.trim();
  if (typeof body.descriptor === "string") {
    card.descriptor = body.descriptor.trim();
  }
  if (typeof body.href === "string") card.href = body.href.trim();
  if (typeof body.sortOrder === "number") card.sortOrder = body.sortOrder;
  if (typeof body.showOnHome === "boolean") card.showOnHome = body.showOnHome;
  if (typeof body.sectionEyebrow === "string") {
    card.sectionEyebrow = body.sectionEyebrow.trim();
  }
  if (typeof body.sectionHeading === "string") {
    card.sectionHeading = body.sectionHeading.trim();
  }

  const result: {
    slug?: string;
    title?: string;
    summary?: string;
    status?: string;
    card: Partial<ServiceCardFields>;
  } = { card };
  if (typeof body.slug === "string") result.slug = body.slug.trim();
  if (typeof body.title === "string") result.title = body.title.trim();
  if (typeof body.summary === "string") result.summary = body.summary.trim();
  if (status !== undefined) result.status = status;
  return result;
}
