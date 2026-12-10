import { gaugeContent } from "../model/vordechContent";
import { buildScoreParticles } from "../model/scoreParticleAnchors";
import styles from "./GaugeScene.module.css";
import { ScoreMeterSvg } from "./ScoreMeterSvg";

const desktopParticles = buildScoreParticles(false);

export function GaugeScene() {
  return (
    <section
      className={styles.section}
      data-scene="gauge"
      id="vordech-score"
      aria-label="Illustrative readiness score"
    >
      <div className={styles.stage} data-score-stage>
        <div className={styles.backdrop} data-score-backdrop />
        <div className={styles.particles} aria-hidden="true" data-score-particles>
          {desktopParticles.map((particle, index) => (
            <span
              key={`${particle.left}-${particle.top}-${index}`}
              className={styles.particle}
              data-score-particle
              data-particle-index={index}
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: particle.size,
                height: particle.size,
                marginLeft: -particle.size / 2,
                marginTop: -particle.size / 2,
                ["--particle-alpha" as string]: String(particle.alpha),
              }}
            />
          ))}
        </div>
        <div className={styles.content} data-score-content>
          <div className={styles.meterWrap} data-score-meter-wrap>
            <ScoreMeterSvg />
          </div>
          <h2 className={styles.heading} data-score-heading>
            {gaugeContent.headingLine1}
            <br />
            {gaugeContent.headingLine2}
          </h2>
          <p className={styles.description} data-score-description>
            {gaugeContent.supporting}
          </p>
          <p className={styles.honesty} data-score-honesty>
            {gaugeContent.honesty}
          </p>
        </div>
      </div>
    </section>
  );
}
