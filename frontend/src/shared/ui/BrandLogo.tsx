import Image from "next/image";

import { brandLogo } from "@/shared/config/brandLogo";
import { siteConfig } from "@/shared/config/site";

type BrandLogoProps = {
  className?: string | undefined;
  priority?: boolean | undefined;
  sizes?: string | undefined;
};

export function BrandLogo({
  className,
  priority = false,
  sizes = "140px",
}: BrandLogoProps) {
  return (
    <Image
      src={brandLogo.src}
      alt={siteConfig.name}
      width={brandLogo.width}
      height={brandLogo.height}
      className={className}
      sizes={sizes}
      {...(priority ? { priority: true } : { loading: "lazy" as const })}
    />
  );
}
