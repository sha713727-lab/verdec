import { writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const w = (rel, content) => {
  writeFileSync(join(root, rel), content, "utf8");
  console.log("wrote", rel);
};

w(
  "src/features/about/ui/AboutPeople.tsx",
  `import { aboutPeopleContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutPeople.module.css";

export function AboutPeople() {
  return (
    <section
      className={\`\${shared.section} \${shared.lightWash} \${styles.people}\`}
      data-about-section="A05"
      aria-labelledby="about-people-heading"
    >
      <div className={shared.shell}>
        <h2 id="about-people-heading" className={shared.h2} data-about-reveal>
          {aboutPeopleContent.headingLine1}
          <br />
          {aboutPeopleContent.headingLine2}
        </h2>
        <div className={styles.grid}>
          {aboutPeopleContent.profiles.map((profile) => (
            <article
              key={profile.id}
              className={styles.card}
              data-about-profile
              tabIndex={0}
              data-draft={profile.draft ? "true" : undefined}
            >
              <div className={styles.portrait} data-draft="true">
                <div className={shared.mediaPlaceholder}>Portrait pending</div>
              </div>
              <div className={styles.sheet}>
                <h3 className={styles.name}>{profile.name}</h3>
                <p className={styles.role}>{profile.role}</p>
                <p className={styles.bio}>{profile.bio}</p>
                <span className={shared.draftBadge}>{aboutPeopleContent.draftNote}</span>
              </div>
              <div className={styles.caption}>
                <h3 className={styles.name}>{profile.name}</h3>
                <p className={styles.role}>{profile.role}</p>
              </div>
            </article>
          ))}
          <article className={styles.network} data-about-reveal>
            <img
              className={styles.networkArt}
              src={aboutPeopleContent.network.svg}
              alt=""
              width={320}
              height={160}
              aria-hidden="true"
            />
            <h3 className={styles.name}>{aboutPeopleContent.network.title}</h3>
            <p className={styles.role}>{aboutPeopleContent.network.role}</p>
            <p className={styles.bio}>{aboutPeopleContent.network.copy}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutPeople.module.css",
  `.people h2 { margin-bottom: 36px; max-width: 12ch; }
.grid {
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}
.card {
  position: relative; overflow: hidden; border-radius: 15px;
  aspect-ratio: 3 / 4; background: #1a2438; color: var(--about-white);
}
.portrait { position: absolute; inset: 0; background: #243044; }
.sheet {
  position: absolute; inset: 0; z-index: 2;
  background: rgba(11, 20, 35, 0.94);
  padding: 28px 24px;
  transform: translateY(100%);
  transition: transform .5s cubic-bezier(.22,1,.36,1);
  display: flex; flex-direction: column;
}
.card:hover .sheet, .card:focus-within .sheet, .card:focus .sheet {
  transform: translateY(7%);
}
.caption {
  position: absolute; left: 24px; right: 24px; bottom: 24px; z-index: 1;
}
.name {
  font-family: var(--font-body); font-weight: 700; font-size: 22px;
  letter-spacing: -.04em; margin: 0 0 6px;
}
.role {
  font-family: var(--font-body); font-size: 13px; opacity: .7; margin: 0 0 14px;
}
.bio {
  font-family: var(--font-body); font-size: 15px; line-height: 1.55;
  margin: 0 0 16px; max-width: 28ch;
}
.network {
  border-radius: 15px; background: var(--about-white); color: var(--about-navy);
  padding: 28px 24px; aspect-ratio: 3 / 4;
  display: flex; flex-direction: column; justify-content: flex-end;
}
.networkArt { width: min(100%, 320px); height: auto; margin-bottom: auto; }
@media (max-width: 1023px) {
  .grid { grid-template-columns: 1fr 1fr; }
  .network { grid-column: 1 / -1; aspect-ratio: auto; min-height: 280px; }
}
@media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
`,
);

w(
  "src/features/about/ui/AboutEquation.tsx",
  `import { aboutEquationContent } from "../model/aboutContent";
import shared from "./aboutShared.module.css";
import styles from "./AboutEquation.module.css";

export function AboutEquation() {
  return (
    <section
      className={\`\${shared.section} \${shared.darkWash} \${styles.equation}\`}
      data-about-section="A06"
      aria-labelledby="about-equation-heading"
    >
      <div className={shared.shell}>
        <p className={shared.label} data-about-reveal>
          {aboutEquationContent.label}
        </p>
        <h2 id="about-equation-heading" className={shared.h2} data-about-reveal>
          {aboutEquationContent.headingBefore}
          <br />
          with people <span className={shared.accent}>who understand</span>
          <br />
          {aboutEquationContent.headingAccent}
        </h2>
      </div>
      <div className={styles.window} data-about-equation-window>
        <div className={styles.track} data-about-equation-track>
          {aboutEquationContent.terms.map((term) => (
            <div key={term.index} className={styles.unit}>
              <article className={styles.card}>
                <span className={styles.index}>{term.index}</span>
                <h3 className={styles.title}>{term.title}</h3>
                <p className={styles.copy}>{term.copy}</p>
              </article>
              {term.operator ? (
                <span className={styles.operator} aria-hidden="true">
                  {term.operator}
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div className={shared.shell}>
        <div className={styles.progressLine} data-about-equation-line aria-hidden="true" />
      </div>
    </section>
  );
}
`,
);

w(
  "src/features/about/ui/AboutEquation.module.css",
  `.equation { padding-bottom: 48px; }
.equation h2 { max-width: 16ch; margin: 16px 0 48px; }
.window { overflow: clip; width: 100%; }
.track {
  display: flex; align-items: center; width: max-content;
  gap: 0; padding-inline: max(50px, var(--about-shell-gutter));
  will-change: transform;
}
.unit { display: flex; align-items: center; }
.card {
  flex: 0 0 440px; min-height: 360px; box-sizing: border-box;
  padding: 42px 50px; border-radius: 16px;
  background: var(--about-deep-card);
  border: 1px solid rgba(255,255,255,.05);
  position: relative;
}
.index {
  position: absolute; top: 36px; right: 40px;
  color: var(--about-accent); font-family: var(--font-body);
  font-weight: 700; font-size: 18px;
}
.title {
  font-family: var(--font-body); font-weight: 700; font-size: 24px;
  letter-spacing: -.04em; margin: 0 0 16px; max-width: 14ch;
}
.copy {
  font-family: var(--font-body); font-size: 17px; line-height: 1.55;
  margin: 0; opacity: .86; max-width: 28ch;
}
.operator {
  flex: 0 0 104px; text-align: center;
  font-family: var(--font-body); font-weight: 700; font-size: 28px;
  color: var(--about-accent);
}
.progressLine {
  margin-top: 40px; height: 1px; width: 100%;
  background: rgba(255,255,255,.18);
}
@media (max-width: 900px) {
  .window { overflow-x: auto; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
  .card { scroll-snap-align: start; flex-basis: min(440px, 86vw); }
}
`,
);

console.log("people+equation done");
