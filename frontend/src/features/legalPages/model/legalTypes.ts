export type LegalInline =
  | string
  | {
      href: string;
      label: string;
    };

export type LegalBlock =
  | {
      type: "p";
      parts: readonly LegalInline[];
    }
  | {
      type: "ul";
      items: readonly (readonly LegalInline[])[];
    };

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalPageDocument = {
  route: "/terms-and-conditions" | "/privacy-policy";
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  otherLegalLabel: string;
  otherLegalHref: "/terms-and-conditions" | "/privacy-policy";
  sections: readonly LegalSection[];
};
