"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  resolveWebsiteImpact,
  type WebsiteImpactInfo,
} from "../model/websiteImpactMap";
import styles from "./WebsiteImpact.module.css";

type WebsiteImpactProps = {
  /** Override path-based lookup when needed on nested screens. */
  info?: WebsiteImpactInfo;
};

export function WebsiteImpact({ info }: WebsiteImpactProps) {
  const pathname = usePathname();
  const impact = info ?? resolveWebsiteImpact(pathname);

  return (
    <aside className={styles.note} aria-label="Website impact">
      <p className={styles.summary}>{impact.summary}</p>
      {impact.kind === "public" || impact.kind === "inquiry" ? (
        <p className={styles.meta}>
          {impact.affectedPage ? <span>Page: {impact.affectedPage}</span> : null}
          {impact.routes?.length ? (
            <span>Routes: {impact.routes.join(", ")}</span>
          ) : null}
          {impact.section ? <span>Section: {impact.section}</span> : null}
          {typeof impact.publishingRequired === "boolean" ? (
            <span>
              Publishing: {impact.publishingRequired ? "required" : "not required"}
            </span>
          ) : null}
          {impact.viewHref ? (
            <Link className={styles.link} href={impact.viewHref} target="_blank">
              View public page
            </Link>
          ) : null}
        </p>
      ) : null}
    </aside>
  );
}
