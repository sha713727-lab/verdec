/**
 * Flip `isApproved` to true only after owner legal entity, dates, jurisdiction,
 * processing map, and counsel review are filled. Until then pages stay noindex.
 */
export const legalPublication = {
  isApproved: false,
  termsEffectiveDate: null,
  termsUpdatedDate: null,
  privacyEffectiveDate: null,
  privacyUpdatedDate: null,
} as const;

export type LegalPublication = typeof legalPublication;

export function legalRobots() {
  if (legalPublication.isApproved) {
    return { index: true, follow: true };
  }
  return { index: false, follow: false };
}

export function formatLegalDates(kind: "terms" | "privacy"): {
  label: string;
  effectiveIso: string | null;
  updatedIso: string | null;
} {
  const effective =
    kind === "terms"
      ? legalPublication.termsEffectiveDate
      : legalPublication.privacyEffectiveDate;
  const updated =
    kind === "terms"
      ? legalPublication.termsUpdatedDate
      : legalPublication.privacyUpdatedDate;

  if (!legalPublication.isApproved || !effective || !updated) {
    return {
      label: "Effective and last-updated dates pending owner approval",
      effectiveIso: null,
      updatedIso: null,
    };
  }

  return {
    label: `Effective: ${effective} · Last updated: ${updated}`,
    effectiveIso: effective,
    updatedIso: updated,
  };
}
