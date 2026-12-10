import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import {
  conversationContent,
  heroContent,
  swarmPrompts,
} from "../model/vordechContent";
import { desktopBubbleLayout } from "../model/swarmBubbleLayout";
import styles from "./ConversationScene.module.css";
import shared from "./storyShared.module.css";

const tagLayout = [
  { top: "12%", left: "3%", rotate: -7 },
  { top: "22%", right: "3%", rotate: 6 },
  { bottom: "14%", right: "5%", rotate: -4 },
] as const;

export function ConversationScene() {
  return (
    <section
      className={`${shared.stage} ${styles.scene} scene-dark`}
      data-scene="conversation"
      aria-label="Hero and conversation"
    >
      <div className={shared.stageInner} data-stage-shift>
        <div className={styles.titleGroup} data-hero-title>
          <p className={styles.eyebrow}>{heroContent.eyebrow}</p>
          <h1 className={styles.h1}>
            {heroContent.h1Before}
            <mark className={styles.marker}>{heroContent.highlightWord}</mark>
            {heroContent.h1After}
          </h1>
          <p className={styles.lede}>{heroContent.supporting}</p>
          <div className={styles.ctas}>
            <WaveRevealButton
              href={heroContent.primaryCta.href}
              geometry="button"
              className={styles.heroPrimary}
            >
              {heroContent.primaryCta.label}
            </WaveRevealButton>
            <WaveRevealButton
              href={heroContent.secondaryCta.href}
              geometry="secondary"
              className={styles.heroSecondary}
            >
              {heroContent.secondaryCta.label}
            </WaveRevealButton>
          </div>
          <div className={styles.scrollCue} data-scroll-cue>
            <span>{heroContent.scrollLabel}</span>
            <span className={styles.chevron} aria-hidden="true" />
          </div>
        </div>

        <div className={styles.overlay} data-conversation-overlay>
          <p className={styles.swarmNote} data-swarm-note>
            Common questions across every department
          </p>
          {swarmPrompts.map((prompt, index) => {
            const layout = desktopBubbleLayout[index];
            if (!layout) {
              return null;
            }
            const isMobileOnlyHidden = index >= 6;
            return (
              <p
                key={prompt}
                className={`${styles.bubble} ${isMobileOnlyHidden ? styles.bubbleDesktopOnly : ""}`}
                data-prompt-bubble
                data-bubble-scale={layout.scale}
                data-bubble-index={index}
                style={{
                  left: layout.left,
                  top: layout.top,
                  ["--bubble-scale" as string]: String(layout.scale),
                }}
              >
                {prompt}
              </p>
            );
          })}

          <div className={styles.conversation}>
            <p className={styles.swarmNote} data-conversation-note>
              {conversationContent.note}
            </p>
            <p className={styles.question} data-typed-question>
              <span data-question-text>{conversationContent.question}</span>
              <span className={styles.caret} aria-hidden="true" />
            </p>
            <div className={styles.answer} data-typed-answer>
              <p className={styles.sourceLabel}>
                <span className={styles.dot} aria-hidden="true" />
                {conversationContent.answerLabel}
              </p>
              <p data-answer-copy>{conversationContent.answerIntro}</p>
              <ol className={styles.answerList}>
                {conversationContent.answerItems.map((item) => (
                  <li key={item}>
                    <span className={styles.highlight} data-answer-highlight>
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
              <p data-answer-copy>{conversationContent.answerClose}</p>
            </div>
          </div>

          {conversationContent.tags.map((tag, index) => {
            const layout = tagLayout[index];
            if (!layout) {
              return null;
            }
            const { rotate, ...position } = layout;
            return (
              <aside
                key={tag.label}
                className={styles.tag}
                data-float-tag
                data-tag-rotate={rotate}
                style={position}
                aria-hidden="true"
              >
                <span className={styles.tagLabel}>{tag.detail}</span>
                {tag.label}
              </aside>
            );
          })}

          <p className={styles.verdict} data-verdict>
            {conversationContent.verdict}
          </p>
        </div>
      </div>
    </section>
  );
}
