import Image from "next/image";
import type { CSSProperties } from "react";

import type { ServiceAsset } from "@/features/serviceDetail/model/serviceDetailSlugs";

type Props = {
  asset: ServiceAsset;
  slot: string;
  ratio: string;
  className?: string | undefined;
  priority?: boolean | undefined;
  sizes: string;
  radius?: "hero" | "frame" | undefined;
  motion?: "parallax" | "none" | undefined;
};

/** Outer frame reserves aspect; inner media covers with focal crop. */
export function ServiceFrame({
  asset,
  slot,
  ratio,
  className,
  priority = false,
  sizes,
  radius = "frame",
  motion = "parallax",
}: Props) {
  const style = {
    "--focal": asset.focal,
    "--frame-ratio": ratio,
  } as CSSProperties;

  return (
    <figure
      className={[
        "vd-frame",
        radius === "hero" ? "vd-frame-hero" : "vd-frame-round",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-image-slot={slot}
      {...(motion === "parallax" ? { "data-motion": "parallax" } : {})}
      style={style}
    >
      <div className="vd-frame-parallax" data-parallax-inner>
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          className="vd-frame-img"
          {...(priority
            ? { priority: true, fetchPriority: "high" as const }
            : { loading: "lazy" as const })}
        />
      </div>
    </figure>
  );
}
