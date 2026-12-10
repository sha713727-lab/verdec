import type { LegalBlock, LegalInline } from "./legalTypes";

export function legalParagraph(
  ...parts: LegalInline[]
): Extract<LegalBlock, { type: "p" }> {
  return { type: "p", parts };
}

export function legalList(
  ...items: LegalInline[][]
): Extract<LegalBlock, { type: "ul" }> {
  return { type: "ul", items };
}
