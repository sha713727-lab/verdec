import Link from "next/link";

import type { LegalInline } from "../model/legalTypes";
import styles from "./LegalPage.module.css";

type Props = {
  parts: readonly LegalInline[];
};

export function LegalRichText({ parts }: Props) {
  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === "string") {
          return <span key={`t-${index}`}>{part}</span>;
        }
        if (part.href.startsWith("mailto:")) {
          return (
            <a key={`a-${index}`} href={part.href} className={styles.inlineLink}>
              {part.label}
            </a>
          );
        }
        return (
          <Link
            key={`l-${index}`}
            href={part.href}
            className={styles.inlineLink}
          >
            {part.label}
          </Link>
        );
      })}
    </>
  );
}
