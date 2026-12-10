import Link from "next/link";

import {
  discoveryLinksFor,
  type ServiceDetailSlug,
} from "@/features/serviceDetail/model/serviceDetailSlugs";

type Props = {
  slug: ServiceDetailSlug;
};

export function ServiceDiscover({ slug }: Props) {
  const links = discoveryLinksFor(slug);
  return (
    <section className="vd-discover">
      <p className="vd-kicker">Discover more</p>
      {links.map((link) => (
        <Link key={link.slug} href={`/services/${link.slug}`}>
          {link.label}
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
      <Link href="/services" className="vd-back">
        ← All services
      </Link>
    </section>
  );
}
