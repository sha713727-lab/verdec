"use client";

import { useRef, type ReactNode } from "react";

import { useServiceDetailMotion } from "@/features/serviceDetail/hooks/useServiceDetailMotion";
import type { ServiceDetailSlug } from "@/features/serviceDetail/model/serviceDetailSlugs";

import "./serviceDetailScoped.css";
import "./serviceDetailFrames.css";
import "./serviceDetailEditorial.css";
import "./serviceDetailCapabilities.css";
import "./serviceDetailStory.css";

type Props = {
  slug: ServiceDetailSlug;
  children: ReactNode;
};

export function ServiceDetailShell({ slug, children }: Props) {
  const rootRef = useRef<HTMLElement | null>(null);
  useServiceDetailMotion(rootRef);

  return (
    <main
      ref={rootRef}
      className="vd-detail"
      id="main"
      data-service={slug}
      key={slug}
    >
      {children}
    </main>
  );
}
