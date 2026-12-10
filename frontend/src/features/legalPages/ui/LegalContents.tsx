"use client";

import { useEffect, useState, type MouseEvent } from "react";

import type { LegalSection } from "../model/legalTypes";
import styles from "./LegalPage.module.css";

type Props = {
  sections: readonly LegalSection[];
};

export function LegalContents({ sections }: Props) {
  const [activeId, setActiveId] = useState<string | null>(
    sections[0]?.id ?? null,
  );

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => node !== null);

    if (nodes.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              (a.target as HTMLElement).offsetTop -
              (b.target as HTMLElement).offsetTop,
          );
        const first = visible[0]?.target;
        if (first?.id) {
          setActiveId(first.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    for (const node of nodes) {
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, [sections]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
  };

  return (
    <nav className={styles.contents} aria-label="On this page">
      <details className={styles.contentsMobile}>
        <summary>On this page</summary>
        <ol className={styles.contentsList}>
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={styles.contentsLink}
                aria-current={activeId === section.id ? "location" : undefined}
                onClick={(event) => handleClick(event, section.id)}
              >
                <span className={styles.contentsNum}>{section.number}.</span>{" "}
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </details>
      <div className={styles.contentsDesktop}>
        <p className={styles.contentsHeading}>On this page</p>
        <ol className={styles.contentsList}>
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={styles.contentsLink}
                aria-current={activeId === section.id ? "location" : undefined}
                onClick={(event) => handleClick(event, section.id)}
              >
                <span className={styles.contentsNum}>{section.number}.</span>{" "}
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
