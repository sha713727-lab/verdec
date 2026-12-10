"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { CurvedUnderline } from "@/shared/ui/CurvedUnderline";

import type { NavLeaf } from "../model/vordechContent";
import styles from "./PolicyNavDropdown.module.css";

type PolicyNavDropdownProps = {
  label: string;
  items: readonly NavLeaf[];
  compact?: boolean;
};

export function PolicyNavDropdown({
  label,
  items,
  compact = false,
}: PolicyNavDropdownProps) {
  const menuId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          setOpen(true);
        }
      }}
      onMouseLeave={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOpen : ""}`}
        style={
          compact
            ? { fontSize: "0.9rem", padding: "7px 11px" }
            : undefined
        }
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <span className={styles.chevron} aria-hidden="true" />
        <CurvedUnderline />
      </button>
      {open ? (
        <ul id={menuId} className={styles.menu} role="menu">
          {items.map((item) => (
            <li key={item.href} role="none">
              <Link
                href={item.href}
                className={styles.item}
                role="menuitem"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
