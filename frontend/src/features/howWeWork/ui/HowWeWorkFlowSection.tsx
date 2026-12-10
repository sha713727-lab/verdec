import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { HowWeWorkFlowMotionMount } from "../hooks/useHowWeWorkFlowMotion";
import {
  flowCopy,
  flowFeatures,
  flowSteps,
} from "../model/howWeWorkFlowCopy";
import styles from "./HowWeWorkFlowSection.module.css";
import "./howWeWorkFlowBreakpoints.css";
import "./howWeWorkFlowReveal.css";

export function HowWeWorkFlowSection() {
  return (
    <section
      className={styles.flow}
      data-ww-flow
      aria-labelledby="ww-title"
    >
      <div className={styles.wrap} data-ww-wrap>
        <header className={styles.intro}>
          <h1 className={styles.title} id="ww-title" data-ww-title>
            {flowCopy.titleLine1} <br />
            {flowCopy.titleLine2}
          </h1>
        </header>
        <div
          className={styles.branchSpace}
          data-ww-branch-space
          aria-hidden="true"
        />
        <div className={styles.featureGrid} data-ww-feature-grid>
          {flowFeatures.map((feature) => (
            <article
              key={feature.id}
              className={styles.featureCard}
              data-ww-feature-card
            >
              <div className={styles.featureArt} data-ww-feature-art>
                {/* Decorative SVG; meaning is in the card copy. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={feature.artSrc} width={492} height={324} alt="" />
              </div>
              <div className={styles.featureCopy} data-ww-feature-copy>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div
          className={styles.mergeSpace}
          data-ww-merge-space
          aria-hidden="true"
        />
        <div className={styles.process} data-ww-process>
          <aside className={styles.sticky} data-ww-sticky>
            <h2
              className={styles.stickyTitle}
              data-ww-sticky-title
            >
              {flowCopy.stickyPrimary}
              <span>
                {flowCopy.stickyMuted} <br />
                {flowCopy.stickyMutedEnd}
              </span>
            </h2>
            <div className={styles.cta} data-ww-cta>
              <WaveRevealButton href={flowCopy.ctaHref} geometry="button">
                {flowCopy.ctaLabel}
              </WaveRevealButton>
            </div>
          </aside>
          <ol className={styles.stepList} data-ww-step-list>
            {flowSteps.map((step) => (
              <li key={step.id} data-ww-step-item>
                <span
                  className={styles.marker}
                  data-ww-marker
                  aria-hidden="true"
                >
                  {step.marker}
                </span>
                <article
                  className={styles.stepCard}
                  data-ww-step-card
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={styles.stepArt}
                    data-ww-step-art
                    src={step.artSrc}
                    width={244}
                    height={120}
                    alt=""
                  />
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
        <svg
          className={styles.ribbon}
          data-ww-ribbon
          aria-hidden="true"
          focusable="false"
          xmlns="http://www.w3.org/2000/svg"
        />
      </div>
      <HowWeWorkFlowMotionMount />
    </section>
  );
}
