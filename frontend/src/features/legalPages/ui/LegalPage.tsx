import Link from "next/link";

import { formatLegalDates } from "../model/legalPublication";
import type { LegalPageDocument } from "../model/legalTypes";
import { LegalContents } from "./LegalContents";
import styles from "./LegalPage.module.css";
import { LegalRichText } from "./LegalRichText";

type Props = {
  document: LegalPageDocument;
  dateKind: "terms" | "privacy";
};

export function LegalPage({ document, dateKind }: Props) {
  const dates = formatLegalDates(dateKind);

  return (
    <main className={styles.page} id="main">
      <div className={styles.gutter}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowSq} aria-hidden="true" />
            Legal
          </p>
          <h1 className={styles.title}>
            <span>{document.h1Lead}</span>{" "}
            <span className={styles.titleAccent}>{document.h1Accent}</span>
          </h1>
          <p className={styles.intro}>{document.intro}</p>
          <p className={styles.dates}>
            {dates.effectiveIso && dates.updatedIso ? (
              <>
                Effective:{" "}
                <time dateTime={dates.effectiveIso}>{dates.effectiveIso}</time>
                {" · "}
                Last updated:{" "}
                <time dateTime={dates.updatedIso}>{dates.updatedIso}</time>
              </>
            ) : (
              dates.label
            )}
          </p>
        </header>

        <hr className={styles.rule} />

        <div className={styles.grid}>
          <LegalContents sections={document.sections} />
          <article className={styles.article}>
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className={styles.section}
                aria-labelledby={`${section.id}-heading`}
              >
                <h2 id={`${section.id}-heading`} className={styles.sectionTitle}>
                  <span className={styles.sectionNum}>{section.number}.</span>{" "}
                  {section.title}
                </h2>
                {section.blocks.map((block, blockIndex) => {
                  if (block.type === "ul") {
                    return (
                      <ul key={blockIndex} className={styles.list}>
                        {block.items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            <LegalRichText parts={item} />
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={blockIndex} className={styles.paragraph}>
                      <LegalRichText parts={block.parts} />
                    </p>
                  );
                })}
              </section>
            ))}

            <footer className={styles.endNav}>
              <hr className={styles.rule} />
              <nav className={styles.endLinks} aria-label="Related pages">
                <Link href={document.otherLegalHref}>
                  {document.otherLegalLabel}
                </Link>
                <Link href="/contact">Contact us</Link>
              </nav>
            </footer>
          </article>
        </div>
      </div>
    </main>
  );
}
