import { prepareSvcSvg } from "./svgArtHtml";

type SvgArtProps = {
  markup: string;
};

/** Inline kit SVG so parent [data-svc-card] hover/focus drives embedded CSS. */
export function SvgArt({ markup }: SvgArtProps) {
  return (
    <span
      dangerouslySetInnerHTML={{ __html: prepareSvcSvg(markup) }}
      aria-hidden="true"
    />
  );
}
