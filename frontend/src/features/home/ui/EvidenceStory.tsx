"use client";

import { useEffect, useRef, useState } from "react";

import { useEvidenceStoryMotion } from "../hooks/useEvidenceStoryMotion";
import {
  evidenceStoryContent,
  growthEvidenceContent,
} from "../model/vordechContent";
import { EvidenceRanking } from "./EvidenceRanking";
import { GrowthChart } from "./GrowthChart";
import styles from "./EvidenceStory.module.css";

export function EvidenceStory() {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const graphRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rankingRef = useRef<HTMLDivElement | null>(null);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEvidenceStoryMotion({
    rootRef,
    stageRef,
    graphRef,
    svgRef,
    rankingRef,
    statRefs,
    fillRefs,
    isMobile,
  });

  return (
    <section
      ref={rootRef}
      className={styles.story}
      aria-label="Measurable progress"
      data-evidence-story
    >
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.graphPosition}>
          <div ref={graphRef} className={styles.graphMotion}>
            <p className={styles.eyebrow}>{growthEvidenceContent.eyebrow}</p>
            <h2 className={styles.heading}>
              {growthEvidenceContent.headingLine1}{" "}
              {growthEvidenceContent.headingLine2}
            </h2>
            <figure className={styles.figure}>
              <div className={styles.plot} data-evidence-plot>
                <GrowthChart
                  key={isMobile ? "mobile" : "desktop"}
                  isMobile={isMobile}
                  svgRef={svgRef}
                />
              </div>
              <figcaption className={styles.caption}>
                {growthEvidenceContent.caption}
              </figcaption>
            </figure>
          </div>
        </div>
        <div className={styles.overlay}>
          {evidenceStoryContent.stats.map((stat, index) => (
            <div
              key={stat.id}
              className={styles.stat}
              data-evidence-stat
              ref={(el) => {
                statRefs.current[index] = el;
              }}
            >
              <div className={styles.statNumber}>{stat.value}</div>
              <p className={styles.statBody}>{stat.description}</p>
              <p className={styles.statSource}>{stat.source}</p>
            </div>
          ))}
          <EvidenceRanking
            fillRefs={fillRefs}
            rankingRef={rankingRef}
            className={styles.ranking ?? ""}
          />
        </div>
      </div>
    </section>
  );
}
