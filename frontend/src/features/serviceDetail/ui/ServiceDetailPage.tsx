import type { ServiceDetailContent } from "@/features/serviceDetail/model/serviceDetailContent";
import { serviceContacts } from "@/features/serviceDetail/model/serviceDetailSlugs";
import type { ServiceSlotMap } from "@/features/serviceDetail/model/serviceSlotAssets";

import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { ServiceDetailShell } from "./ServiceDetailShell";
import { ServiceDiscover } from "./ServiceDiscover";
import { ServiceDisplayHeading } from "./ServiceDisplayHeading";
import { ServiceFrame } from "./ServiceFrame";
import { ServiceImageRail } from "./ServiceImageRail";

type Props = {
  content: ServiceDetailContent;
  slots: ServiceSlotMap;
};

/** V4 screenshot-locked geometry — identical section order for every slug. */
export function ServiceDetailPage({ content, slots }: Props) {
  const [storyOne, storyTwo] = content.stories;

  return (
    <ServiceDetailShell slug={content.slug}>
      <section className="vd-hero" id="hero" data-surface="dark">
        <ServiceFrame
          asset={slots.a01}
          slot="a01"
          ratio="16 / 10"
          priority
          sizes="100vw"
          radius="hero"
          className="vd-hero-media"
        />
        <div className="vd-hero-scrim" aria-hidden="true" />
        <a
          className="vd-hero-callout"
          href={content.heroCalloutHref}
          data-reveal
        >
          {content.heroCalloutLabel}
        </a>
        <div className="vd-hero-copy" data-reveal>
          <h1>
            <span>{content.heroLines[0]}</span>
            <span>{content.heroLines[1]}</span>
          </h1>
          <p className="vd-hero-sub">{content.heroSubline}</p>
        </div>
        <p className="vd-hero-wordmark" aria-hidden="true">
          {content.heroWordmark}
        </p>
      </section>

      <section className="vd-intro" id="intro" data-surface="light">
        <nav className="vd-anchors" aria-label="On this page">
          {content.anchors.map((anchor) => (
            <a key={anchor.href} href={anchor.href}>
              {anchor.label}
            </a>
          ))}
        </nav>
        <div className="vd-statement" data-reveal>
          <p className="vd-kicker">{content.statementEyebrow}</p>
          <p className="vd-statement-text">{content.statement}</p>
        </div>
      </section>

      <section
        className="vd-editorial"
        id="editorial-intro"
        data-surface="light"
        aria-labelledby="editorial-heading"
      >
        <div className="vd-shell">
          <div className="vd-editorial-grid">
            <div className="vd-editorial-left">
              <ServiceFrame
                asset={slots.b01}
                slot="b01"
                ratio="3 / 4"
                sizes="(max-width: 767px) 92vw, 34vw"
                className="vd-b01"
              />
              <ServiceFrame
                asset={slots.b03}
                slot="b03"
                ratio="4 / 3"
                sizes="(max-width: 767px) 70vw, 21vw"
                className="vd-b03"
              />
            </div>
            <div className="vd-editorial-right">
              <div className="vd-editorial-copy" data-reveal>
                <h2 id="editorial-heading">{content.introTitle}</h2>
                <p>{content.introBody}</p>
                <WaveRevealButton href="#capabilities" geometry="button">
                  {content.introCtaLabel}
                </WaveRevealButton>
              </div>
              <ServiceFrame
                asset={slots.b02}
                slot="b02"
                ratio="4 / 3"
                sizes="(max-width: 767px) 92vw, 43vw"
                className="vd-b02"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="vd-capabilities"
        id="capabilities"
        data-surface="dark"
      >
        <div className="vd-shell">
          <ServiceDisplayHeading
            line1={content.capabilitiesDisplay[0]}
            line2={content.capabilitiesDisplay[1]}
            className="vd-capabilities-display"
          />
          <div className="vd-capabilities-body" data-reveal>
            {content.capabilitiesBody.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ServiceImageRail
          items={content.capabilities}
          slots={slots}
          contactHref={serviceContacts[content.slug]}
        />
      </section>

      <StorySection story={storyOne} slots={slots} sectionId="story-one" />
      <StorySection story={storyTwo} slots={slots} sectionId="story-two" />

      <section className="vd-outcome" id="outcome" data-surface="dark">
        <ServiceFrame
          asset={{ ...slots.g01, alt: content.outcomeAlt }}
          slot="g01"
          ratio="16 / 10"
          sizes="100vw"
          radius="hero"
          className="vd-outcome-media"
        />
      </section>

      <ServiceDiscover slug={content.slug} />
    </ServiceDetailShell>
  );
}

type StoryProps = {
  story: ServiceDetailContent["stories"][number];
  slots: ServiceSlotMap;
  sectionId: "story-one" | "story-two";
};

function StorySection({ story, slots, sectionId }: StoryProps) {
  return (
    <section
      className={[
        "vd-story",
        story.surface === "accent" ? "vd-story-accent" : "vd-story-light",
      ].join(" ")}
      id={sectionId}
      data-surface={story.surface === "accent" ? "accent" : "light"}
    >
      <div className="vd-shell">
        <ServiceDisplayHeading
          line1={story.displayLine1}
          line2={story.displayLine2}
        />
        <div className="vd-story-grid">
          <ServiceFrame
            asset={slots[story.main]}
            slot={story.main}
            ratio="3 / 4"
            sizes="(max-width: 767px) 92vw, 43vw"
            className="vd-story-main"
          />
          <div className="vd-story-right">
            <div className="vd-story-copy" data-reveal>
              <p className="vd-kicker">{story.kicker}</p>
              <h3>{story.title}</h3>
              <p>{story.body}</p>
              <WaveRevealButton href={story.ctaHref} geometry="button">
                {story.ctaLabel}
              </WaveRevealButton>
            </div>
            <ServiceFrame
              asset={slots[story.detail]}
              slot={story.detail}
              ratio="4 / 3"
              sizes="(max-width: 767px) 92vw, 26vw"
              className="vd-story-detail"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
