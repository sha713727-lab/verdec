"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import type { WorkCopy } from "../model/workMessageTypes";
import styles from "./WorkMedia.module.css";

type WorkMediaProps = {
  copy: WorkCopy;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function WorkMedia({ copy }: WorkMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  // Poster-first until real collaboration video files are supplied (DESIGN §8).
  const [hasFailed, setHasFailed] = useState(true);
  const isReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    const video = videoRef.current;
    if (video && video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      setHasFailed(true);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || isReducedMotion) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }
        if (entry.isIntersecting) {
          // A blocked autoplay leaves the poster visible; the viewer can still start playback.
          video.play().catch(() => undefined);
          return;
        }
        video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [isReducedMotion, hasFailed]);

  const handleFailure = () => setHasFailed(true);

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <figure className={styles.media} data-work-media>
      <div className={styles.frame}>
        {hasFailed ? (
          <Image
            className={styles.visual}
            src={copy.posterSrc}
            alt="Verdechgroup team collaborating on a project plan"
            fill
            sizes="216px"
            unoptimized
          />
        ) : (
          <>
            <video
              ref={videoRef}
              className={styles.visual}
              poster={copy.posterSrc}
              aria-label="How Verdechgroup works with clients"
              autoPlay={!isReducedMotion}
              controls={isReducedMotion}
              muted
              loop
              playsInline
              preload="metadata"
              onError={handleFailure}
            >
              <source src={copy.videoMp4} type="video/mp4" />
              <source
                src={copy.videoWebm}
                type="video/webm"
                onError={handleFailure}
              />
            </video>
            <button
              type="button"
              className={styles.soundButton}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              onClick={handleToggleMute}
            >
              <span className={styles.soundIcon}>
                <svg viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                  <path d="M2 7v4h3l4 3.5v-11L5 7Z" fill="currentColor" />
                  {isMuted ? (
                    <path
                      d="m11.5 7 4 4m0-4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  ) : (
                    <path
                      d="M11.8 6.5a3.6 3.6 0 0 1 0 5M13.8 4.6a6.4 6.4 0 0 1 0 8.8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}
                </svg>
              </span>
            </button>
          </>
        )}
      </div>
      <figcaption className={styles.caption}>{copy.mediaCaption}</figcaption>
      <p className={styles.note}>{copy.mediaNote}</p>
    </figure>
  );
}
