"use client";

import Link from "next/link";

import { segmentLabel } from "../model/segmentLabel";
import type { ServiceNavItem } from "../model/servicesNavTypes";
import { ServiceRouteStrike } from "./ServiceRouteStrike";
import styles from "./ServicesOverlay.module.css";

type Props = {
  item: ServiceNavItem;
  isCurrent: boolean;
  isPreview: boolean;
  strikeAnimate: boolean;
  onHoverPreview: (id: ServiceNavItem["id"] | null) => void;
  onFocusPreview: (id: ServiceNavItem["id"] | null) => void;
  onNavigate: () => void;
};

export function ServiceNavLink({
  item,
  isCurrent,
  isPreview,
  strikeAnimate,
  onHoverPreview,
  onFocusPreview,
  onNavigate,
}: Props) {
  const glyphs = segmentLabel(item.label);
  const className = `${styles.navLink} ${isPreview ? styles.navLinkPreview : ""}`;

  const content = (
    <span className={styles.labelInk} aria-hidden="true">
      <span className={styles.labelClip}>
        {glyphs.map((char, index) => (
          <span className={styles.glyphClip} key={`${item.id}-${index}`}>
            <span
              className={styles.glyphRoll}
              style={{ ["--i" as string]: index }}
            >
              <span className={styles.glyphOriginal}>
                {char === " " ? "\u00A0" : char}
              </span>
              <span className={styles.glyphHover}>
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          </span>
        ))}
      </span>
      {isCurrent ? <ServiceRouteStrike animate={strikeAnimate} /> : null}
    </span>
  );

  const shared = {
    className,
    "aria-label": item.label,
    "data-current": isCurrent ? "true" : undefined,
    "data-preview": isPreview ? "true" : undefined,
    onMouseEnter: () => onHoverPreview(item.id),
    onMouseLeave: () => onHoverPreview(null),
    onFocus: () => onFocusPreview(item.id),
    onBlur: () => onFocusPreview(null),
  };

  if (item.external) {
    return (
      <a
        {...shared}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      {...shared}
      href={item.href}
      aria-current={isCurrent ? "page" : undefined}
      onClick={onNavigate}
    >
      {content}
    </Link>
  );
}
