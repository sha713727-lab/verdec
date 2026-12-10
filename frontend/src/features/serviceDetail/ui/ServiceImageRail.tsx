"use client";

import {
  useCallback,
  useId,
  useState,
  type KeyboardEvent,
} from "react";

import type { CapabilityCard } from "@/features/serviceDetail/model/serviceDetailContent";
import type { ServiceSlotMap } from "@/features/serviceDetail/model/serviceSlotAssets";
import { WaveRevealButton } from "@/shared/ui/WaveRevealButton";

import { ServiceFrame } from "./ServiceFrame";

type Props = {
  items: readonly CapabilityCard[];
  slots: ServiceSlotMap;
  contactHref: string;
};

/** V4 carousel: active ~73.7% W 16:9, neighbors scaled, overlay title + CTA. */
export function ServiceImageRail({ items, slots, contactHref }: Props) {
  const labelId = useId();
  const [active, setActive] = useState(0);
  const last = items.length - 1;

  const go = useCallback(
    (dir: -1 | 1) => {
      setActive((current) => {
        const next = current + dir;
        if (next < 0 || next > last) return current;
        return next;
      });
    },
    [last],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  return (
    <div className="vd-carousel">
      <div
        className="vd-carousel-viewport"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-labelledby={labelId}
        onKeyDown={onKeyDown}
      >
        <p id={labelId} className="vd-visually-hidden">
          Service capabilities, slide {active + 1} of {items.length}
        </p>
        <div
          className="vd-carousel-track"
          style={{ ["--vd-active" as string]: String(active) }}
          data-active={active}
        >
          {items.map((item, index) => {
            const offset = index - active;
            const role =
              offset === 0 ? "active" : Math.abs(offset) === 1 ? "near" : "far";
            return (
              <article
                key={item.slot}
                className="vd-carousel-slide"
                data-role={role}
                data-offset={offset}
                aria-hidden={offset !== 0}
              >
                <ServiceFrame
                  asset={slots[item.slot]}
                  slot={item.slot}
                  ratio="16 / 9"
                  sizes="(max-width: 767px) 92vw, 74vw"
                  className="vd-carousel-media"
                />
                {offset === 0 ? (
                  <div className="vd-carousel-caption">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <WaveRevealButton
                      href={contactHref}
                      geometry="button"
                      className="vd-carousel-cta"
                    >
                      Enquire
                    </WaveRevealButton>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="vd-carousel-nav vd-carousel-prev"
        aria-label="Previous capability"
        disabled={active <= 0}
        onClick={() => go(-1)}
      >
        ←
      </button>
      <button
        type="button"
        className="vd-carousel-nav vd-carousel-next"
        aria-label="Next capability"
        disabled={active >= last}
        onClick={() => go(1)}
      >
        →
      </button>
    </div>
  );
}
