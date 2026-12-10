"use client";

import Image from "next/image";

import { useAboutTeamCard } from "../hooks/useAboutTeamCard";
import { AboutTeamNetworkArt } from "./AboutTeamNetworkArt";
import styles from "./AboutPeople.module.css";

type PortraitCard = {
  kind: "portrait";
  id: string;
  detailsId: string;
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: string;
};

type NetworkCard = {
  kind: "network";
  id: string;
  detailsId: string;
  name: string;
  role: string;
  bio: string;
};

type AboutTeamCardProps = {
  card: PortraitCard | NetworkCard;
};

export function AboutTeamCard({ card }: AboutTeamCardProps) {
  const {
    isOpen,
    cardRef,
    toggleRef,
    detailsRef,
    handlePointerEnter,
    handlePointerLeave,
    handleToggle,
    handleKeyDown,
  } = useAboutTeamCard();

  return (
    <article className={styles.reveal} data-team-reveal>
      <div
        ref={cardRef}
        className={styles.card}
        data-kind={card.kind}
        data-open={isOpen ? "true" : "false"}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.front}>
          {card.kind === "portrait" ? (
            <Image
              key={card.imageSrc}
              className={styles.photo}
              src={card.imageSrc}
              alt={card.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
              style={{ objectPosition: card.imagePosition }}
              unoptimized
            />
          ) : (
            <div className={styles.networkArt}>
              <AboutTeamNetworkArt />
            </div>
          )}
          <div className={styles.caption}>
            <h3 className={styles.captionTitle}>{card.name}</h3>
            <p className={styles.captionRole}>{card.role}</p>
          </div>
        </div>
        <div
          ref={detailsRef}
          className={styles.details}
          id={card.detailsId}
          {...(isOpen ? {} : { inert: true })}
          aria-hidden={isOpen ? false : true}
        >
          <h3 className={styles.detailsTitle}>{card.name}</h3>
          <p className={styles.detailsRole}>{card.role}</p>
          <p className={styles.bio}>{card.bio}</p>
        </div>
        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-controls={card.detailsId}
          aria-expanded={isOpen}
          aria-label={
            isOpen ? `Close profile for ${card.name}` : `Read more about ${card.name}`
          }
          onClick={handleToggle}
        />
      </div>
    </article>
  );
}
