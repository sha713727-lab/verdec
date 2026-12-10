"use client";

import { WebsiteImpact } from "./WebsiteImpact";

type AdminContentWithImpactProps = {
  children: React.ReactNode;
};

export function AdminContentWithImpact({
  children,
}: AdminContentWithImpactProps) {
  return (
    <>
      <WebsiteImpact />
      {children}
    </>
  );
}
