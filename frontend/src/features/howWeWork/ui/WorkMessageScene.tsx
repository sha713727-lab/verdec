import type { CssCustomProperties } from "@/shared/lib/cssCustomProperties";

import { HEAD, TILES, workCopy } from "../model/workMessageManifest";
import { WorkMedia } from "./WorkMedia";
import { WorkMessageBubble } from "./WorkMessageBubble";
import styles from "./WorkMessageScene.module.css";

export function WorkMessageScene() {
  return (
    <section
      className={styles.collage}
      data-work-scene
      aria-labelledby="work-heading"
    >
      <div className={styles.stage} data-work-stage>
        <div className={styles.divider} aria-hidden="true" />
        <h2 className={styles.srOnly} id="work-heading">
          {workCopy.accessibleTitle}
        </h2>
        <p className={styles.srOnly}>{workCopy.illustrativeNote}</p>

        <div className={styles.heroBlock}>
          <p className={styles.readableTitle}>{workCopy.accessibleTitle}</p>
          {HEAD.map((fragment) => {
            const style: CssCustomProperties = {
              "--x": fragment.x,
              "--y": fragment.y,
              "--z": fragment.z,
            };
            return (
              <span
                key={fragment.id}
                className={styles.fragment}
                data-fragment={fragment.id}
                data-target={fragment.target}
                style={style}
                aria-hidden="true"
              >
                {fragment.text}
              </span>
            );
          })}
          <div
            className={styles.bubbleField}
            data-work-bubble-field
            aria-hidden="true"
          >
            {TILES.map((tile) => (
              <WorkMessageBubble key={tile.id} tile={tile} />
            ))}
          </div>
        </div>

        <div className={styles.bodyBlock}>
          <WorkMedia copy={workCopy} />
          <div className={styles.prose} data-work-prose>
            {workCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
