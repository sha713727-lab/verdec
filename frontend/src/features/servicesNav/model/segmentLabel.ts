export function segmentLabel(label: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: "grapheme",
    });
    return [...segmenter.segment(label)].map((part) => part.segment);
  }
  return Array.from(label);
}
