"use client";

import { useRef } from "react";

import { aboutPeopleContent } from "../model/aboutContent";
import { useAboutTeamMotion } from "../hooks/useAboutTeamMotion";
import { AboutTeamCard } from "./AboutTeamCard";
import styles from "./AboutPeople.module.css";

export function AboutPeople() {
  const rootRef = useRef<HTMLElement | null>(null);
  useAboutTeamMotion(rootRef);

  return (
    <section
      ref={rootRef}
      id="about-people"
      className={styles.team}
      data-about-section="A04"
      aria-labelledby="about-people-heading"
    >
      <div className={styles.inner}>
        <h2 id="about-people-heading" className={styles.heading} data-team-heading>
          {aboutPeopleContent.headingBefore}
          <span className={styles.accent}>{aboutPeopleContent.headingAccent}</span>
          {aboutPeopleContent.headingAfter}
        </h2>
        <div className={styles.grid} data-team-grid>
          {aboutPeopleContent.profiles.map((profile) => (
            <AboutTeamCard
              key={profile.id}
              card={{
                kind: "portrait",
                id: profile.id,
                detailsId: profile.detailsId,
                name: profile.name,
                role: profile.role,
                bio: profile.bio,
                imageSrc: profile.imageSrc,
                imageAlt: profile.imageAlt,
                imagePosition: profile.imagePosition,
              }}
            />
          ))}
          <AboutTeamCard
            card={{
              kind: "network",
              id: aboutPeopleContent.network.id,
              detailsId: aboutPeopleContent.network.detailsId,
              name: aboutPeopleContent.network.name,
              role: aboutPeopleContent.network.role,
              bio: aboutPeopleContent.network.bio,
            }}
          />
        </div>
      </div>
    </section>
  );
}
