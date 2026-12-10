import { writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const w = (rel, content) => {
  writeFileSync(join(root, rel), content, "utf8");
  console.log("wrote", rel);
};

w(
  "src/features/about/ui/AboutSocial.tsx",
  `import { aboutSocialContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutSocial.module.css";

export function AboutSocial() {
  return (
    <section
      className={\`\${shared.section} \${shared.lightWash} \${styles.social}\`}
      data-about-section="A07"
      aria-labelledby="about-social-heading"
    >
      <div className={\`\${shared.shell} \${styles.row}\`}>
        <h2 id="about-social-heading" className={shared.h2Sm} data-about-reveal>
          {aboutSocialContent.heading}
        </h2>
        {aboutSocialContent.href ? (
          <a className={shared.btn} href={aboutSocialContent.href} target="_blank" rel="noopener noreferrer">
            {aboutSocialContent.ctaLabel}
            <span className={shared.btnIcon} aria-hidden="true">→</span>
          </a>
        ) : (
          <p className={styles.draftCta} data-draft="true">
            <span className={shared.draftBadge}>Draft</span>
            {aboutSocialContent.ctaLabel}
          </p>
        )}
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutSocial.module.css",
  `.social { padding-bottom: 24px; }
.row {
  display: flex; flex-wrap: wrap; align-items: center;
  justify-content: space-between; gap: 20px;
}
.draftCta {
  margin: 0; display: flex; flex-direction: column; gap: 8px;
  font-family: var(--font-body); font-size: 14px; color: var(--about-navy); opacity: .7;
}
`,
);

w(
  "src/features/about/ui/AboutMetrics.tsx",
  `import { aboutMetricsContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutMetrics.module.css";

function MetricSet({ clone = false }: { clone?: boolean }) {
  return (
    <ul className={styles.set} aria-hidden={clone ? true : undefined}>
      {aboutMetricsContent.items.map((item, index) => (
        <li key={\`\${clone ? "c" : "m"}-\${item.label}-\${index}\`} className={styles.item}>
          <p className={styles.label}>
            {item.label}
            {item.draft ? " · DRAFT" : ""}
          </p>
          <p className={styles.value}>{item.value}</p>
        </li>
      ))}
    </ul>
  );
}

export function AboutMetrics() {
  return (
    <section
      className={\`\${shared.lightWash} \${styles.metrics}\`}
      data-about-section="A08"
      aria-label="Company scope metrics"
    >
      <div className={styles.window} data-about-metrics-window>
        <div className={styles.track} data-about-metrics-track>
          <MetricSet />
          <MetricSet clone />
        </div>
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutMetrics.module.css",
  `.metrics { padding-block: 24px 40px; position: relative; overflow: hidden; }
.window { overflow: hidden; width: 100%; }
.track {
  display: flex; width: max-content; gap: 0; will-change: transform;
}
.set {
  list-style: none; margin: 0; padding: 0 0 0 var(--about-shell-gutter);
  display: flex; align-items: flex-start; gap: 0;
}
.item {
  width: 320px; padding-right: 28px; margin-right: 28px;
  border-right: 1px solid rgba(11,20,35,.16);
}
.item:last-child { border-right: none; }
.label {
  font-family: var(--font-body); font-size: 13px; font-weight: 600;
  letter-spacing: .06em; text-transform: uppercase; color: var(--about-accent);
  margin: 0 0 12px;
}
.value {
  font-family: var(--font-body); font-weight: 700; font-size: clamp(48px, 4.4vw, 64px);
  line-height: 1; letter-spacing: -.04em; color: var(--about-navy); margin: 0;
  font-variant-numeric: tabular-nums;
}
@media (prefers-reduced-motion: reduce) {
  .track { transform: none !important; }
  .set:last-child { display: none; }
}
`,
);

w(
  "src/features/about/ui/AboutGallery.tsx",
  `import { aboutGalleryContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutGallery.module.css";

function GallerySet({ clone = false }: { clone?: boolean }) {
  return (
    <div className={styles.set} aria-hidden={clone ? true : undefined}>
      {aboutGalleryContent.slots.map((slot) => (
        <div key={\`\${clone ? "c" : "g"}-\${slot.id}\`} className={styles.shot} data-draft="true">
          <div className={shared.mediaPlaceholder}>{slot.label}</div>
        </div>
      ))}
    </div>
  );
}

export function AboutGallery() {
  return (
    <section
      className={\`\${shared.lightWash} \${styles.gallery}\`}
      data-about-section="A09"
      aria-label="Editorial photography gallery"
    >
      <div className={styles.window} data-about-gallery-window>
        <div className={styles.track} data-about-gallery-track>
          <GallerySet />
          <GallerySet clone />
        </div>
      </div>
      <div className={shared.shell}>
        <button type="button" className={styles.pause} data-about-marquee-pause>
          Pause motion
        </button>
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutGallery.module.css",
  `.gallery { padding-block: 12px 48px; overflow: hidden; }
.window { overflow: hidden; width: 100%; }
.track { display: flex; width: max-content; gap: 40px; will-change: transform; }
.set { display: flex; gap: 40px; padding-inline: 20px; }
.shot {
  flex: 0 0 454px; height: 360px; border-radius: 24px; overflow: hidden;
  background: #d9d3cc;
}
.pause {
  margin-top: 20px; background: transparent; border: 1px solid rgba(11,20,35,.25);
  border-radius: 999px; padding: 8px 14px; font-family: var(--font-body);
  font-size: 12px; cursor: pointer; color: var(--about-navy);
}
@media (prefers-reduced-motion: reduce) {
  .track { transform: none !important; }
  .set:last-child { display: none; }
  .window { overflow-x: auto; }
}
`,
);

console.log("social metrics gallery done");
