import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const ui = join(root, "src/features/about/ui");
const hooks = join(root, "src/features/about/hooks");
const appAbout = join(root, "src/app/about");
mkdirSync(ui, { recursive: true });
mkdirSync(hooks, { recursive: true });

const w = (rel, content) => {
  const path = join(root, rel);
  writeFileSync(path, content, "utf8");
  console.log("wrote", rel);
};

w(
  "src/features/about/ui/AboutPage.module.css",
  `.page {
  --about-navy: #0b1423;
  --about-deep-card: #101929;
  --about-review-card: #141b2b;
  --about-accent: #ff5401;
  --about-paper: #f4f0ed;
  --about-white: #fdfdfd;
  --about-shell-gutter: clamp(20px, 5.59vw, 80px);
  --about-hero-gutter: clamp(16px, 4.05vw, 58px);
  --about-story-gutter: clamp(24px, 10.42vw, 149px);
  --about-grid-gap: 18px;
  --about-card-radius: 16px;
  background: var(--about-navy);
  color: var(--about-white);
  font-family: var(--font-body);
}
.page :focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.progress {
  position: fixed; top: 0; left: 0; height: 3px; width: 100%;
  transform-origin: left center; transform: scaleX(0);
  background: var(--about-accent); z-index: 80; pointer-events: none;
}
.fab {
  position: fixed; right: 32px; bottom: 28px; width: 42px; height: 42px;
  border-radius: 50%; border: none; background: var(--about-accent); color: #fff;
  z-index: 70; cursor: pointer; display: grid; place-items: center;
}
.fab svg { width: 16px; height: 16px; }
.draftStrip {
  position: sticky; top: 0; z-index: 60;
  background: rgba(11, 20, 35, 0.92); color: var(--about-accent);
  font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
  text-align: center; padding: 8px 12px; border-bottom: 1px solid rgba(255, 84, 1, 0.35);
}
`,
);

w(
  "src/features/about/ui/AboutHero.module.css",
  `.hero { padding: var(--about-hero-gutter); background: var(--about-navy); }
.frame { position: relative; overflow: hidden; border-radius: var(--about-card-radius); min-height: clamp(520px, 72vh, 720px); isolation: isolate; }
.photo { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(11,20,35,.25) 0%, rgba(11,20,35,.72) 70%), #1a2438; }
.overlay { position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: flex-end; min-height: inherit; padding: clamp(28px, 4vw, 56px); max-width: min(100%, 980px); }
.eyebrow { font-family: var(--font-body); font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--about-accent); margin: 0 0 18px; }
.heading { font-family: var(--font-body); font-weight: 700; font-size: clamp(44px, 7vw, 100px); line-height: 1.05; letter-spacing: -.055em; color: var(--about-white); margin: 0; }
.accentLine { color: var(--about-accent); }
`,
);

w(
  "src/features/about/ui/AboutHero.tsx",
  `import { aboutHeroContent, aboutMeta } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutHero.module.css";

export function AboutHero() {
  return (
    <section className={styles.hero} data-about-section="A02" aria-label="About VORDECH">
      <div className={styles.frame} data-about-hero-frame>
        <div
          className={styles.photo}
          data-about-hero-media
          data-draft="true"
          role="img"
          aria-label={aboutHeroContent.mediaLabel}
        >
          <div className={shared.mediaPlaceholder}>
            <span className={shared.draftBadge}>{aboutMeta.draftBanner}</span>
            {aboutHeroContent.mediaLabel}
          </div>
        </div>
        <div className={styles.overlay}>
          <p className={styles.eyebrow} data-about-hero-eyebrow>
            {aboutHeroContent.eyebrow}
          </p>
          <h1 className={styles.heading} data-about-hero-heading>
            <span className={shared.mask}>
              <span className={shared.maskLine} data-reveal-line>
                {aboutHeroContent.headingBefore}
              </span>
            </span>
            <span className={shared.mask}>
              <span className={\`\${shared.maskLine} \${styles.accentLine}\`} data-reveal-line>
                {aboutHeroContent.headingAccent}
              </span>
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
`,
);

console.log("partial ok");
