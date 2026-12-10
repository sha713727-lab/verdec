/** Patch kit SVG markup for CSS-module cards + inherited currentColor. */

export function prepareSvcSvg(raw: string): string {
  return raw
    .replaceAll(".service-card:hover", "[data-svc-card]:hover")
    .replaceAll(".service-card:focus-visible", "[data-svc-card]:focus-visible")
    .replace(/\scolor="[^"]*"/, "")
    .replace(/\sfocusable="false"/, ' focusable="false"');
}
