export type DepartmentTone = "dark" | "light" | "outline";

export type DepartmentTile = {
  id: string;
  label: string;
  tone: DepartmentTone;
  serviceParam: string | null;
};

export const interactiveCtaContent = {
  eyebrow: "LET'S WORK TOGETHER",
  headingLine1: "Let's move your",
  headingLine2: "business forward.",
  description:
    "Tell us what you need and we'll help identify the right department for your next step.",
  panelLabel: "CHOOSE A DEPARTMENT",
  helperDesktop: "Drag or select a tile",
  helperMobile: "Drag or tap a tile",
  ctaLabel: "DISCUSS REQUIREMENTS",
  selectedPrefix: "Selected:",
} as const;

/** Department tiles — map to the Start a Project wizard. */
export const departmentTiles: readonly DepartmentTile[] = [
  {
    id: "finance",
    label: "Finance & Accounting",
    tone: "dark",
    serviceParam: "finance",
  },
  {
    id: "technology",
    label: "Tech services",
    tone: "light",
    serviceParam: "technology",
  },
  {
    id: "dispatch",
    label: "Dispatch",
    tone: "light",
    serviceParam: "dispatch",
  },
  {
    id: "unsure",
    label: "Not sure yet",
    tone: "outline",
    serviceParam: null,
  },
] as const;

export function contactHrefForSelection(selectedId: string | null): string {
  if (!selectedId) {
    return "/start-a-project";
  }
  const tile = departmentTiles.find((item) => item.id === selectedId);
  if (!tile?.serviceParam) {
    return "/start-a-project";
  }
  return "/start-a-project";
}

export function labelForSelection(selectedId: string | null): string | null {
  if (!selectedId) {
    return null;
  }
  return departmentTiles.find((item) => item.id === selectedId)?.label ?? null;
}
