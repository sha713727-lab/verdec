"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, type RefObject } from "react";

import { siteConfig } from "@/shared/config/site";
import { BrandLogo } from "@/shared/ui/BrandLogo";

import { useServicesOverlay } from "../hooks/useServicesOverlay";
import {
  resolveServicesNavCurrentId,
  servicesNavItems,
} from "../model/servicesNavItems";
import { ServiceImageGrid } from "./ServiceImageGrid";
import { ServiceNavLink } from "./ServiceNavLink";
import { ServicesContour } from "./ServicesContour";
import styles from "./ServicesOverlay.module.css";

type Props = {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  panelId: string;
  restoreFocus?: boolean;
};

export function ServicesOverlay({
  open,
  onClose,
  triggerRef,
  panelId,
  restoreFocus = true,
}: Props) {
  const pathname = usePathname();
  const currentId = useMemo(
    () => resolveServicesNavCurrentId(pathname),
    [pathname],
  );
  const {
    panelRef,
    closeRef,
    phase,
    hoveredId,
    keyboardFocusedId,
    strikeAnimate,
    setPreviewFromHover,
    setPreviewFromFocus,
  } = useServicesOverlay({ open, onClose, triggerRef, restoreFocus });

  if (!open && phase === "closed") {
    return null;
  }

  const previewId = hoveredId ?? keyboardFocusedId ?? currentId ?? null;

  return (
    <div
      ref={panelRef}
      id={panelId}
      className={`${styles.overlay} ${styles[phase]}`}
      role="dialog"
      aria-modal="true"
      aria-label="Services navigation"
    >
      <ServicesContour />
      <div className={styles.chrome}>
        <Link
          href="/"
          className={styles.brand}
          aria-label={`${siteConfig.name} home`}
          onClick={onClose}
        >
          <BrandLogo className={styles.brandLogo} priority sizes="160px" />
        </Link>
        <div className={styles.chromeActions}>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            aria-label="Close services navigation"
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      </div>

      <div className={styles.layout}>
        <ServiceImageGrid
          items={servicesNavItems}
          previewId={previewId}
          revealed={phase === "opening" || phase === "open"}
        />
        <div className={styles.right}>
          <nav className={styles.nav} aria-label="Services">
            {servicesNavItems.map((item) => (
              <ServiceNavLink
                key={item.id}
                item={item}
                isCurrent={currentId === item.id}
                isPreview={previewId === item.id}
                strikeAnimate={strikeAnimate && currentId === item.id}
                onHoverPreview={setPreviewFromHover}
                onFocusPreview={setPreviewFromFocus}
                onNavigate={onClose}
              />
            ))}
          </nav>
          <div className={styles.utilities}>
            <Link
              href="/terms-and-conditions"
              className={styles.utilityLink}
              onClick={onClose}
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy-policy"
              className={styles.utilityLink}
              onClick={onClose}
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
