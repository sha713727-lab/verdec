export function formatMinor(amount: string | number, currency: string): string {
  const minor = typeof amount === "string" ? Number(amount) : amount;
  if (!Number.isFinite(minor)) return "—";
  return `${(minor / 100).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`;
}

export function majorToMinor(value: string): number | null {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100);
}

export type CurrencyBucket = {
  currency: string;
  income: number;
  expenses: number;
  salaries: number;
};

export function summarizeByCurrency(input: {
  income: Array<{ currency: string; total: string }>;
  expenses: Array<{ currency: string; total: string }>;
  salaries: Array<{ currency: string; total: string }>;
}): CurrencyBucket[] {
  const map = new Map<string, CurrencyBucket>();
  const ensure = (currency: string) => {
    const existing = map.get(currency);
    if (existing) return existing;
    const created = { currency, income: 0, expenses: 0, salaries: 0 };
    map.set(currency, created);
    return created;
  };
  for (const row of input.income) {
    ensure(row.currency).income += Number(row.total) || 0;
  }
  for (const row of input.expenses) {
    ensure(row.currency).expenses += Number(row.total) || 0;
  }
  for (const row of input.salaries) {
    ensure(row.currency).salaries += Number(row.total) || 0;
  }
  return [...map.values()].sort((a, b) => a.currency.localeCompare(b.currency));
}
