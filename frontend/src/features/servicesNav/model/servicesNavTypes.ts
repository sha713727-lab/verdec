export type ServiceNavId =
  | "truck-dispatch"
  | "oak-rein"
  | "jz"
  | "quantara-financials";

export type ServiceNavItem = {
  id: ServiceNavId;
  label: string;
  href: string;
  external: boolean;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  matchRoute?: (pathname: string) => boolean;
};

export type ServicesOverlayPhase =
  | "closed"
  | "opening"
  | "open"
  | "closing";
