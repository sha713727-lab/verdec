export type ProjectBudgetOption = {
  id: string;
  label: string;
  min: number;
  max: number | null;
};

export const projectBudgetConfig = {
  currency: "EUR",
  currencyCaption: "Budget currency: EUR",
  options: [
    { id: "1k-5k", label: "€1k–5k", min: 1000, max: 5000 },
    { id: "5k-10k", label: "€5k–10k", min: 5000, max: 10000 },
    { id: "10k-25k", label: "€10k–25k", min: 10000, max: 25000 },
    { id: "25k-50k", label: "€25k–50k", min: 25000, max: 50000 },
    { id: "50k-plus", label: "€50k+", min: 50000, max: null },
  ] as const satisfies readonly ProjectBudgetOption[],
} as const;

export type ProjectBudgetId =
  (typeof projectBudgetConfig.options)[number]["id"];

export function isProjectBudgetId(value: string): value is ProjectBudgetId {
  return projectBudgetConfig.options.some((option) => option.id === value);
}
