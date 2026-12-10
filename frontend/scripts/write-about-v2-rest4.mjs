import { writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const w = (rel, content) => {
  writeFileSync(join(root, rel), content, "utf8");
  console.log("wrote", rel);
};

w(
  "src/features/about/ui/AboutWork.tsx",
  `import Link from "next/link";

import { aboutWorkContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutWork.module.css";

const shapeClass = {
  circle: styles.circle,
  square: styles.square,
  hex: styles.hex,
  diamond: styles.diamond,
  pentagon: styles.pentagon,
} as const;

export function AboutWork() {
  return (
    <section
      className={\`\${shared.section} \${shared.lightWash} \${styles.work}\`}
      data-about-section="A10"
      aria-labelledby="about-work-heading"
    >
      <div className={shared.shell}>
        <div className={styles.top}>
          <div>
            <p className={shared.label} data-about-reveal>
              {aboutWorkContent.label}
            </p>
            <h2 id="about-work-heading" className={shared.h2Sm} data-about-reveal>
              {aboutWorkContent.headingBefore}{" "}
              <span className={shared.accent}>{aboutWorkContent.headingAccent}</span>
            </h2>
          </div>
          <Link href={aboutWorkContent.href} className={shared.btn} data-about-reveal>
            {aboutWorkContent.ctaLabel}
            <span className={shared.btnIcon} aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className={styles.grid}>
          {aboutWorkContent.shapes.map((shape, index) => (
            <li
              key={\`\${shape}-\${index}\`}
              className={\`\${styles.shape} \${shapeClass[shape]}\`}
              data-about-reveal
              data-draft="true"
            >
              <span className={styles.mark}>Brand pending</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutWork.module.css",
  `.top {
  display: flex; flex-wrap: wrap; justify-content: space-between;
  align-items: flex-end; gap: 24px; margin-bottom: 56px;
}
.top h2 { margin-top: 12px; }
.grid {
  list-style: none; margin: 0; padding: 0;
  display: grid; grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 64px 0; justify-items: center;
}
.shape {
  width: 200px; height: 200px; display: grid; place-items: center;
  position: relative; isolation: isolate;
}
.shape::before {
  content: ""; position: absolute; inset: 0; background: #fff; z-index: -1;
}
.circle::before { border-radius: 50%; }
.square::before { inset: 11px; }
.hex::before { clip-path: polygon(50% 0,94% 22%,94% 78%,50% 100%,6% 78%,6% 22%); }
.diamond::before { clip-path: polygon(50% 0,100% 50%,50% 100%,0 50%); }
.pentagon::before { clip-path: polygon(50% 0,100% 37%,81% 95%,19% 95%,0 37%); }
.mark {
  font-family: var(--font-body); font-size: 11px; font-weight: 600;
  letter-spacing: .06em; text-transform: uppercase; color: var(--about-navy); opacity: .45;
  text-align: center; max-width: 9ch;
}
@media (max-width: 1100px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 0; } }
@media (max-width: 700px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .shape { width: 160px; height: 160px; } }
`,
);

w(
  "src/features/about/ui/AboutReviews.tsx",
  `import Link from "next/link";

import { aboutReviewsContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutReviews.module.css";

function ReviewCard({
  item,
  clone = false,
}: {
  item: (typeof aboutReviewsContent.items)[number];
  clone?: boolean;
}) {
  return (
    <article
      className={styles.card}
      aria-hidden={clone ? true : undefined}
      data-draft={item.draft ? "true" : undefined}
    >
      <p className={styles.quote}>{item.quote}</p>
      <div className={styles.meta}>
        <span className={styles.avatar} aria-hidden="true">
          {item.initials}
        </span>
        <div>
          <p className={styles.name}>{item.name}</p>
          <p className={styles.role}>{item.role}</p>
        </div>
      </div>
    </article>
  );
}

function Lane({ reverse = false }: { reverse?: boolean }) {
  const items = [...aboutReviewsContent.items, ...aboutReviewsContent.items];
  return (
    <div
      className={\`\${styles.lane} \${reverse ? styles.reverse : ""}\`}
      data-about-review-lane={reverse ? "b" : "a"}
      aria-hidden="true"
    >
      <div className={styles.laneTrack}>
        {items.map((item, index) => (
          <ReviewCard key={\`\${reverse ? "b" : "a"}-\${item.id}-\${index}\`} item={item} clone />
        ))}
      </div>
    </div>
  );
}

export function AboutReviews() {
  return (
    <section
      className={\`\${shared.section} \${styles.reviews}\`}
      data-about-section="A11"
      aria-labelledby="about-reviews-heading"
    >
      <div className={styles.wall} aria-hidden="true">
        <Lane />
        <Lane reverse />
      </div>
      <div className={styles.panel} data-about-review-panel>
        <p className={shared.label}>{aboutReviewsContent.label}</p>
        <h2 id="about-reviews-heading" className={styles.heading}>
          {aboutReviewsContent.headingBefore}
          <br />
          <span className={shared.accent}>{aboutReviewsContent.headingAccent}</span>
        </h2>
        <Link href={aboutReviewsContent.ctaHref} className={shared.btn}>
          {aboutReviewsContent.ctaLabel}
          <span className={shared.btnIcon} aria-hidden="true">→</span>
        </Link>
        <p className={styles.draftNote} data-draft="true">
          {aboutReviewsContent.draftNote}
        </p>
      </div>
      <ul className={styles.srList}>
        {aboutReviewsContent.items.map((item) => (
          <li key={item.id}>
            <blockquote>
              <p>{item.quote}</p>
              <footer>
                {item.name} — {item.role}
              </footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutReviews.module.css",
  `.reviews {
  position: relative; min-height: clamp(720px, 90vh, 820px);
  background: var(--about-navy); overflow: hidden;
  display: grid; place-items: center;
}
.wall {
  position: absolute; inset: -8% -10%;
  transform: rotate(-3.5deg); opacity: .55; pointer-events: none;
  display: grid; gap: 28px;
}
.lane { overflow: hidden; width: 100%; }
.laneTrack { display: flex; gap: 28px; width: max-content; will-change: transform; }
.card {
  flex: 0 0 460px; min-height: 300px; box-sizing: border-box;
  background: var(--about-review-card); border-radius: 26px; padding: 32px;
  color: var(--about-white);
}
.quote {
  font-family: var(--font-body); font-size: 17px; line-height: 1.7;
  margin: 0 0 28px; opacity: .9;
}
.meta { display: flex; align-items: center; gap: 12px; }
.avatar {
  width: 48px; height: 48px; border-radius: 50%; background: var(--about-accent);
  display: grid; place-items: center; font-weight: 700; font-size: 13px;
}
.name { margin: 0; font-weight: 600; font-size: 14px; }
.role { margin: 0; font-size: 12px; opacity: .65; }
.panel {
  position: relative; z-index: 2; width: min(508px, 90vw); min-height: 326px;
  background: var(--about-navy); border-radius: 26px; padding: 48px 56px;
  box-shadow: 0 0 0 1px rgba(255,255,255,.06), 0 40px 80px rgba(0,0,0,.35);
  display: flex; flex-direction: column; align-items: flex-start; gap: 18px;
}
.heading {
  font-family: var(--font-body); font-weight: 700; font-size: clamp(40px, 4vw, 56px);
  line-height: 1.08; letter-spacing: -.055em; margin: 0;
}
.draftNote {
  font-size: 12px; opacity: .55; margin: 8px 0 0; letter-spacing: .04em;
}
.srList {
  position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0);
}
@media (prefers-reduced-motion: reduce) {
  .wall { opacity: .25; transform: none; }
  .laneTrack { transform: none !important; }
}
`,
);

w(
  "src/features/about/ui/AboutContact.tsx",
  `import Link from "next/link";

import { departments } from "@/features/home/model/vordechContent";
import { ButtonLink } from "@/shared/ui/ButtonLink";

import { aboutBrandsContent, aboutContactContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutContact.module.css";

export function AboutContact() {
  return (
    <section
      className={\`\${shared.section} \${shared.lightWash} \${styles.contact}\`}
      data-about-section="A12"
      aria-labelledby="about-contact-heading"
    >
      <div className={shared.shell}>
        <h2 id="about-contact-heading" className={shared.h2} data-about-reveal>
          {aboutContactContent.headingLine1}
          <br />
          {aboutContactContent.headingLine2}
        </h2>
        <p className={shared.body} data-about-reveal>
          {aboutContactContent.copy}
        </p>
        <p className={styles.chooserLabel}>{aboutContactContent.chooserLabel}</p>
        <ul className={styles.chooser}>
          {departments.map((department) => (
            <li key={department.number}>
              <Link href={department.href} className={styles.choice}>
                <span>{department.number}</span>
                <span>{department.name}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={aboutContactContent.unsureHref} className={styles.choice}>
              <span>—</span>
              <span>{aboutContactContent.unsureLabel}</span>
            </Link>
          </li>
        </ul>
        <div className={styles.cta}>
          <ButtonLink href="/contact">{aboutContactContent.ctaLabel}</ButtonLink>
        </div>
        <section id="brands" className={styles.brands}>
          <h3>{aboutBrandsContent.heading}</h3>
          <p className={shared.body}>{aboutBrandsContent.copy}</p>
        </section>
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutContact.module.css",
  `.contact h2 { margin-bottom: 18px; max-width: 14ch; color: var(--about-navy); }
.chooserLabel {
  font-family: var(--font-body); font-size: 12px; font-weight: 600;
  letter-spacing: .1em; text-transform: uppercase; color: rgba(11,20,35,.55);
  margin: 40px 0 14px;
}
.chooser {
  list-style: none; margin: 0; padding: 0;
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px;
}
.choice {
  display: flex; gap: 12px; align-items: baseline; min-height: 44px;
  padding: 14px 16px; border: 1px solid rgba(11,20,35,.14);
  background: var(--about-white); color: var(--about-navy); text-decoration: none;
  font-family: var(--font-body); font-size: 15px; border-radius: 12px;
}
.choice:hover, .choice:focus-visible { border-color: var(--about-accent); }
.cta { margin-top: 28px; }
.brands {
  margin-top: 72px; padding-top: 36px; border-top: 1px solid rgba(11,20,35,.12);
}
.brands h3 {
  font-family: var(--font-body); font-weight: 700; font-size: 28px;
  letter-spacing: -.04em; margin: 0 0 12px; color: var(--about-navy);
}
@media (max-width: 900px) { .chooser { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .chooser { grid-template-columns: 1fr; } }
`,
);

console.log("work reviews contact done");
