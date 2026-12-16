"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { ServicesOverlay } from "@/features/servicesNav/ui/ServicesOverlay";
import { siteConfig } from "@/shared/config/site";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { CurvedUnderline } from "@/shared/ui/CurvedUnderline";
import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { isNavGroup, navLinks } from "../model/vordechContent";
import { MobileMenu } from "./MobileMenu";
import { PolicyNavDropdown } from "./PolicyNavDropdown";
import styles from "./SiteHeader.module.css";

function scrollAboutToTop() {
  window.history.replaceState(null, "", "/about");
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function isFinePointerHover(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function SiteHeader() {
  const pathname = usePathname();
  const servicesPanelId = useId();
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const hoverOpenTimer = useRef<number | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [restoreServicesFocus, setRestoreServicesFocus] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setCollapsed(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverOpenTimer.current !== null) {
        window.clearTimeout(hoverOpenTimer.current);
      }
    };
  }, []);

  const openServices = (restoreFocus = true) => {
    if (hoverOpenTimer.current !== null) {
      window.clearTimeout(hoverOpenTimer.current);
      hoverOpenTimer.current = null;
    }
    setRestoreServicesFocus(restoreFocus);
    setServicesOpen(true);
    setMenuOpen(false);
  };

  const closeServices = () => {
    setServicesOpen(false);
  };

  const scheduleHoverOpen = () => {
    if (!isFinePointerHover() || servicesOpen) return;
    if (hoverOpenTimer.current !== null) {
      window.clearTimeout(hoverOpenTimer.current);
    }
    hoverOpenTimer.current = window.setTimeout(() => {
      hoverOpenTimer.current = null;
      openServices(false);
    }, 90);
  };

  const cancelHoverOpen = () => {
    if (hoverOpenTimer.current !== null) {
      window.clearTimeout(hoverOpenTimer.current);
      hoverOpenTimer.current = null;
    }
  };

  return (
    <>
      <header
        className={`${styles.header} ${collapsed ? styles.collapsed : ""}`}
      >
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.brand}
            aria-label={`${siteConfig.name} home`}
          >
            <BrandLogo className={styles.brandLogo} priority sizes="160px" />
          </Link>
          <nav className={styles.nav} aria-label="Primary">
            {navLinks.map((link) => {
              if (isNavGroup(link)) {
                return (
                  <PolicyNavDropdown
                    key={link.label}
                    label={link.label}
                    items={link.children}
                    compact={collapsed}
                  />
                );
              }

              if (link.href === "/services") {
                return (
                  <button
                    key={link.href}
                    ref={servicesTriggerRef}
                    type="button"
                    className={styles.link}
                    aria-expanded={servicesOpen}
                    aria-controls={servicesPanelId}
                    aria-haspopup="dialog"
                    onMouseEnter={scheduleHoverOpen}
                    onMouseLeave={cancelHoverOpen}
                    onClick={() => {
                      if (servicesOpen) {
                        closeServices();
                        return;
                      }
                      openServices(true);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openServices(true);
                      }
                    }}
                  >
                    {link.label}
                    <CurvedUnderline />
                  </button>
                );
              }

              const isAboutTop = link.href === "/about";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={styles.link}
                  scroll={isAboutTop}
                  onClick={() => {
                    if (isAboutTop && pathname === "/about") {
                      scrollAboutToTop();
                    }
                  }}
                >
                  {link.label}
                  <CurvedUnderline />
                </Link>
              );
            })}
          </nav>
          <div className={styles.actions}>
            <WaveRevealButton
              href="/contact"
              geometry="button"
              className={styles.consult}
            >
              Contact
            </WaveRevealButton>
            <WaveRevealButton
              as="button"
              geometry="menu"
              className={`${styles.menuButton} ${menuOpen ? styles.menuOpen : ""}`}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span
                className={`${styles.menuIcon} ${menuOpen ? styles.menuOpen : ""}`}
              >
                <span />
                <span />
                <span />
              </span>
            </WaveRevealButton>
          </div>
        </div>
      </header>
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenServices={() => openServices(true)}
      />
      <ServicesOverlay
        open={servicesOpen}
        onClose={closeServices}
        triggerRef={servicesTriggerRef}
        panelId={servicesPanelId}
        restoreFocus={restoreServicesFocus}
      />
    </>
  );
}
