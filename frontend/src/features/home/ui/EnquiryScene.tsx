"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";

import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { enquiryContent } from "../model/vordechContent";
import styles from "./EnquiryScene.module.css";
import shared from "./storyShared.module.css";

export function EnquiryScene() {
  const router = useRouter();
  const fieldId = useId();
  const [businessName, setBusinessName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = businessName.trim();
    if (!trimmed) {
      setError("Enter your business name to continue to the project enquiry.");
      return;
    }
    setError(null);
    router.push("/start-a-project");
  };

  return (
    <section
      className={`${shared.stage} ${styles.scene}`}
      data-scene="enquiry"
      aria-label="Start a conversation"
    >
      <div className={shared.stageInner} data-stage-shift>
      <p className={shared.sceneNote} data-enquiry-note>
        {enquiryContent.note}
      </p>
      <h2 className={styles.title} data-enquiry-title>
        {enquiryContent.heading}
      </h2>
      <p className={styles.italic} data-enquiry-italic>
        {enquiryContent.italic}
      </p>
      <svg
        className={styles.timeline}
        viewBox="0 0 900 90"
        role="img"
        aria-label="Requirements to next step timeline"
      >
        <path
          d="M20 50 H880"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          pathLength="860"
          strokeDasharray="860"
          strokeDashoffset="860"
          data-timeline-line
        />
        <circle
          cx="220"
          cy="50"
          r="7"
          fill="var(--series-3)"
          opacity="0"
          data-timeline-dot-start
        />
        <circle
          cx="700"
          cy="50"
          r="9"
          fill="var(--signal)"
          opacity="0"
          data-timeline-dot-end
        />
        <text
          x="220"
          y="28"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="12"
          fill="currentColor"
          opacity="0"
          data-timeline-label-start
        >
          {enquiryContent.timelineStart}
        </text>
        <text
          x="700"
          y="78"
          textAnchor="middle"
          fontFamily="var(--font-mono), monospace"
          fontSize="12"
          fill="currentColor"
          opacity="0"
          data-timeline-label-end
        >
          {enquiryContent.timelineEnd}
        </text>
      </svg>
      <div className={styles.cta} data-enquiry-cta>
        <h3>{enquiryContent.ctaHeading}</h3>
        <p>{enquiryContent.ctaBody}</p>
        <form className={styles.form} onSubmit={onSubmit}>
          <label className="visually-hidden" htmlFor={fieldId}>
            Business name
          </label>
          <input
            id={fieldId}
            className={styles.input}
            name="business"
            value={businessName}
            onChange={(event) => setBusinessName(event.target.value)}
            placeholder={enquiryContent.placeholder}
            autoComplete="organization"
          />
          <WaveRevealButton
            as="button"
            type="submit"
            geometry="button"
            className={styles.submit}
          >
            {enquiryContent.button}
          </WaveRevealButton>
        </form>
        {error ? <p role="alert">{error}</p> : null}
      </div>
      </div>
    </section>
  );
}
