import { writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const w = (rel, content) => {
  writeFileSync(join(root, rel), content, "utf8");
  console.log("wrote", rel);
};

w(
  "src/features/about/ui/AboutStory.tsx",
  `import { aboutStoryContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutStory.module.css";

export function AboutStory() {
  return (
    <section
      className={\`\${shared.section} \${shared.darkWash} \${styles.story}\`}
      data-about-section="A03"
      aria-labelledby="about-story-heading"
    >
      <div className={shared.shell}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <p className={shared.label} data-about-reveal>
              <span className={styles.labelRule} aria-hidden="true" />
              {aboutStoryContent.label}
            </p>
            <h2 id="about-story-heading" className={shared.h2Sm} data-about-reveal>
              <span className={shared.mask}>
                <span className={shared.maskLine} data-reveal-line>
                  {aboutStoryContent.headingLine1}
                </span>
              </span>
              <span className={shared.mask}>
                <span className={shared.maskLine} data-reveal-line>
                  {aboutStoryContent.headingLine2}
                </span>
              </span>
            </h2>
          </div>
          <div className={styles.right}>
            <img
              className={styles.rings}
              src="/images/about/svg/08-concentric-rings.svg"
              alt=""
              aria-hidden="true"
              width={600}
              height={600}
            />
            <p className={styles.lead} data-about-reveal>
              {aboutStoryContent.lead}
            </p>
            <p className={shared.body} data-about-reveal>
              {aboutStoryContent.body}
            </p>
          </div>
        </div>
        <div className={styles.media} data-about-media data-draft="true">
          <div className={shared.mediaPlaceholder}>{aboutStoryContent.mediaLabel}</div>
        </div>
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutStory.module.css",
  `.story { overflow: hidden; }
.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(40px, 7vw, 100px);
  padding-inline: calc(var(--about-story-gutter) - var(--about-shell-gutter));
}
.labelRule {
  display: inline-block;
  width: 27px;
  height: 2px;
  background: var(--about-accent);
  margin-right: 10px;
  vertical-align: middle;
}
.left { max-width: 380px; }
.left h2 { margin-top: 28px; }
.right { position: relative; max-width: 520px; }
.rings {
  position: absolute;
  right: -18%;
  top: -10%;
  width: min(100%, 560px);
  opacity: 0.35;
  pointer-events: none;
  z-index: 0;
}
.lead {
  position: relative;
  z-index: 1;
  font-family: var(--font-body);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.5;
  margin: 0 0 24px;
}
.right .body, .right p { position: relative; z-index: 1; }
.media {
  margin-top: clamp(48px, 8vw, 96px);
  aspect-ratio: 16 / 9;
  border-radius: var(--about-card-radius);
  overflow: hidden;
  background: #152033;
}
@media (max-width: 900px) {
  .grid { grid-template-columns: 1fr; padding-inline: 0; gap: 28px; }
  .rings { position: relative; right: auto; top: auto; width: 70%; margin-bottom: 12px; opacity: 0.45; }
}
`,
);

w(
  "src/features/about/ui/AboutValues.tsx",
  `import { aboutValuesContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutValues.module.css";

const surfaceClass = {
  white: styles.white,
  navy: styles.navy,
  orange: styles.orange,
} as const;

export function AboutValues() {
  return (
    <section
      className={\`\${shared.section} \${shared.lightWash} \${styles.values}\`}
      data-about-section="A04"
      aria-labelledby="about-values-heading"
    >
      <div className={shared.shell}>
        <p className={shared.label} data-about-reveal>
          {aboutValuesContent.label}
        </p>
        <h2 id="about-values-heading" className={shared.h2} data-about-reveal>
          {aboutValuesContent.headingBefore}{" "}
          <span className={shared.accent}>{aboutValuesContent.headingAccent}</span>
        </h2>
        <ul className={styles.grid}>
          {aboutValuesContent.items.map((item) => (
            <li
              key={item.id}
              className={\`\${styles.card} \${surfaceClass[item.surface]}\`}
              data-about-reveal
              data-about-value-card
            >
              <div className={styles.art}>
                <img src={item.svg} alt="" width={220} height={220} aria-hidden="true" />
              </div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.copy}>{item.copy}</p>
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
  "src/features/about/ui/AboutValues.module.css",
  `.values h2 { max-width: 18ch; margin: 16px 0 68px; }
.grid {
  list-style: none; margin: 0; padding: 0;
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--about-grid-gap);
}
.card {
  border-radius: var(--about-card-radius);
  min-height: 384px;
  padding: 32px;
  display: flex; flex-direction: column;
  transition: outline-color .2s ease;
  outline: 1px solid transparent;
}
.card:hover, .card:focus-within { outline-color: var(--about-accent); }
.white { background: var(--about-white); color: var(--about-navy); }
.navy {
  background:
    radial-gradient(80% 70% at 90% 100%, rgba(255,84,1,.18), transparent 50%),
    var(--about-navy);
  color: var(--about-white);
}
.orange { background: var(--about-accent); color: var(--about-navy); }
.art { height: 220px; display: grid; place-items: center; margin-bottom: 12px; }
.art img { width: 220px; height: 220px; }
.title {
  font-family: var(--font-body); font-weight: 700; font-size: 24px;
  line-height: 1.22; letter-spacing: -.04em; margin: 0 0 10px;
}
.copy {
  font-family: var(--font-body); font-size: 15px; line-height: 1.6;
  margin: 0; opacity: .85; max-width: 28ch;
}
@media (max-width: 1023px) { .grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 700px) { .grid { grid-template-columns: 1fr; } .values h2 { margin-bottom: 36px; } }
`,
);

console.log("story+values done");
