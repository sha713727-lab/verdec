"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { isNavGroup, navLinks } from "../model/vordechContent";
import styles from "./MobileMenu.module.css";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  onOpenServices: () => void;
};

export function MobileMenu({ open, onClose, onOpenServices }: MobileMenuProps) {
  const pathname = usePathname();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [policyOpen, setPolicyOpen] = useState(false);

  function handleClose() {
    setPolicyOpen(false);
    onClose();
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPolicyOpen(false);
        onClose();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        ref={closeRef}
        type="button"
        className={styles.close}
        onClick={handleClose}
        aria-label="Close menu"
      >
        ×
      </button>
      <p id={titleId} className="visually-hidden">
        Site navigation
      </p>
      <nav className={styles.nav} aria-label="Mobile">
        {navLinks.map((link) => {
          if (isNavGroup(link)) {
            return (
              <div key={link.label} className={styles.group}>
                <button
                  type="button"
                  className={styles.link}
                  aria-expanded={policyOpen}
                  onClick={() => setPolicyOpen((value) => !value)}
                >
                  {link.label}
                </button>
                {policyOpen
                  ? link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={styles.sublink}
                        onClick={handleClose}
                      >
                        {child.label}
                      </Link>
                    ))
                  : null}
              </div>
            );
          }

          if (link.href === "/services") {
            return (
              <button
                key={link.href}
                type="button"
                className={styles.link}
                onClick={() => {
                  onClose();
                  onOpenServices();
                }}
              >
                {link.label}
              </button>
            );
          }

          return (
            <Link
              key={link.href}
              href={link.href}
              className={styles.link}
              scroll={link.href === "/about"}
              onClick={() => {
                if (link.href === "/about" && pathname === "/about") {
                  window.history.replaceState(null, "", "/about");
                  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                }
                onClose();
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className={styles.actions}>
        <WaveRevealButton href="/contact" geometry="button">
          Contact
        </WaveRevealButton>
      </div>
    </div>
  );
}
