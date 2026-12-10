export const projectServices = [
  "truck-dispatch",
  "finance-accounting",
  "technology-services",
] as const;

export type ProjectService = (typeof projectServices)[number];

export const projectSteps = [
  "service",
  "budget",
  "details",
  "success",
] as const;

export type ProjectStep = (typeof projectSteps)[number];

export type ProjectDraft = {
  service: ProjectService | null;
  budgetId: string | null;
  budgetCurrency: string;
  fullName: string;
  email: string;
  company: string;
  phone: string;
  description: string;
};

export type ProjectSubmitResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

export function isProjectService(value: string): value is ProjectService {
  return (projectServices as readonly string[]).includes(value);
}

export function emptyProjectDraft(): ProjectDraft {
  return {
    service: null,
    budgetId: null,
    budgetCurrency: "EUR",
    fullName: "",
    email: "",
    company: "",
    phone: "",
    description: "",
  };
}
