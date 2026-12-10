"use client";

import { useRef } from "react";

import { useContactPageMotion } from "@/features/contactPage/hooks/useContactPageMotion";
import { contactPageCopy } from "@/features/contactPage/model/contactPageCopy";
import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import "./contactPage.css";

type Props = {
  linkedInUrl: string | null;
};

export function ContactPage({ linkedInUrl }: Props) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useContactPageMotion(rootRef);

  return (
    <div className="contact-page" ref={rootRef}>
      <main className="contact-main" id="main">
        <section className="contact-hero" aria-labelledby="contact-title">
          <p className="contact-eyebrow">
            <span className="contact-eyebrow-sq" aria-hidden="true" />
            <strong>{contactPageCopy.eyebrowHi}</strong>
            <span className="contact-eyebrow-label">
              {contactPageCopy.eyebrowLabel}
            </span>
          </p>
          <h1 id="contact-title" className="contact-title">
            <span className="contact-title-row">
              <span>{contactPageCopy.titleLine1}</span>
            </span>
            <span className="contact-title-row contact-title-row-mobile-split">
              <span>
                {contactPageCopy.titleLine2Lead}{" "}
                <span className="contact-accent">
                  {contactPageCopy.titleAccent}
                </span>
              </span>
            </span>
          </h1>
        </section>

        <section className="contact-details" aria-label="Contact options">
          <p className="contact-description">{contactPageCopy.description}</p>
          <a className="contact-email" href={contactPageCopy.emailHref}>
            {contactPageCopy.email}
          </a>
          <WaveRevealButton
            href={contactPageCopy.projectHref}
            geometry="circle"
            className="contact-project"
          >
            <span>
              {contactPageCopy.projectLabelLine1}
              <br />
              {contactPageCopy.projectLabelLine2}
            </span>
          </WaveRevealButton>
        </section>

        <div className="contact-band">
          <nav className="contact-links" aria-label="More about Vordec">
            {linkedInUrl ? (
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contactPageCopy.linkedInLabel}
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            <a href={contactPageCopy.servicesHref}>
              {contactPageCopy.servicesLabel}
              <span aria-hidden="true">↗</span>
            </a>
          </nav>
          <nav className="contact-legal" aria-label="Legal">
            <a href={contactPageCopy.termsHref}>
              {contactPageCopy.termsLabel}
            </a>
            <a href={contactPageCopy.privacyHref}>
              {contactPageCopy.privacyLabel}
            </a>
          </nav>
        </div>
      </main>
    </div>
  );
}
