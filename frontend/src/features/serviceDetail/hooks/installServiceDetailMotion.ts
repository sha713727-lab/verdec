import type gsap from "gsap";

type GsapApi = typeof gsap;

const EASE = "power3.out";
const REVEAL_START = "top 85%";

/** Route-scoped V4 scroll grammar — call inside gsap.context. */
export function installServiceDetailMotion(
  root: HTMLElement,
  gsapApi: GsapApi,
  options: { isDesktop: boolean },
): void {
  const { isDesktop } = options;

  const hero = root.querySelector<HTMLElement>(".vd-hero");
  const heroMedia = root.querySelector<HTMLElement>(
    ".vd-hero-media [data-parallax-inner]",
  );
  const heroCopy = root.querySelector<HTMLElement>(".vd-hero-copy");
  const heroCallout = root.querySelector<HTMLElement>(".vd-hero-callout");
  const wordmark = root.querySelector<HTMLElement>(".vd-hero-wordmark");

  if (heroCallout) {
    gsapApi.from(heroCallout, {
      autoAlpha: 0,
      y: 16,
      rotate: -14,
      duration: 0.75,
      delay: 0.2,
      ease: EASE,
    });
  }
  if (heroCopy) {
    const lines = heroCopy.querySelectorAll("h1 span, .vd-hero-sub");
    gsapApi.from(lines, {
      autoAlpha: 0,
      y: 20,
      duration: 0.75,
      delay: 0.28,
      stagger: 0.08,
      ease: EASE,
    });
  }
  if (hero && heroMedia) {
    gsapApi.fromTo(
      heroMedia,
      { yPercent: 0, scale: 1.04 },
      {
        yPercent: -5,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.55,
        },
      },
    );
  }
  if (hero && wordmark) {
    gsapApi.fromTo(
      wordmark,
      { yPercent: 0 },
      {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      },
    );
  }

  const anchors = root.querySelectorAll<HTMLElement>(".vd-anchors a");
  if (anchors.length) {
    gsapApi.from(anchors, {
      autoAlpha: 0,
      y: 12,
      duration: 0.55,
      stagger: 0.05,
      ease: EASE,
      scrollTrigger: {
        trigger: root.querySelector(".vd-anchors"),
        start: REVEAL_START,
        once: true,
      },
    });
  }

  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (el.closest(".vd-hero") || el.matches("[data-display-heading]")) return;
    gsapApi.from(el, {
      autoAlpha: 0,
      y: 16,
      duration: 0.65,
      ease: EASE,
      scrollTrigger: { trigger: el, start: REVEAL_START, once: true },
    });
  });

  root
    .querySelectorAll<HTMLElement>("[data-display-heading]")
    .forEach((heading) => {
      const lines = heading.querySelectorAll<HTMLElement>("[data-reveal-line]");
      if (!lines.length) return;
      gsapApi.from(lines, {
        yPercent: 110,
        duration: 0.85,
        stagger: 0.1,
        ease: EASE,
        scrollTrigger: { trigger: heading, start: REVEAL_START, once: true },
      });
    });

  const editorial = root.querySelector<HTMLElement>("#editorial-intro");
  if (editorial && isDesktop) {
    const b01 = editorial.querySelector<HTMLElement>(".vd-b01");
    const b02 = editorial.querySelector<HTMLElement>(".vd-b02");
    const b03 = editorial.querySelector<HTMLElement>(".vd-b03");
    const right = editorial.querySelector<HTMLElement>(".vd-editorial-right");
    if (b01) {
      gsapApi.fromTo(
        b01,
        { y: 56 },
        {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: editorial,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 0.65,
          },
        },
      );
    }
    if (right) {
      // Settles to layout y=0 so B02/B03 keep shared baseline at end.
      gsapApi.fromTo(
        right,
        { y: 96 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: editorial,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 0.65,
          },
        },
      );
    }
    if (b02) {
      gsapApi.from(b02, {
        autoAlpha: 0,
        y: 28,
        duration: 0.8,
        ease: EASE,
        scrollTrigger: { trigger: b02, start: REVEAL_START, once: true },
      });
    }
    if (b03) {
      gsapApi.from(b03, {
        autoAlpha: 0,
        y: 24,
        duration: 0.75,
        delay: 0.08,
        ease: EASE,
        scrollTrigger: { trigger: b03, start: REVEAL_START, once: true },
      });
    }
  }

  root
    .querySelectorAll<HTMLElement>("[data-motion='parallax']")
    .forEach((frame) => {
      if (frame.classList.contains("vd-hero-media")) return;
      gsapApi.from(frame, {
        clipPath: "inset(12% 0% 0% 0%)",
        duration: 0.9,
        ease: "power3.inOut",
        scrollTrigger: { trigger: frame, start: "top 88%", once: true },
      });
      const inner = frame.querySelector<HTMLElement>("[data-parallax-inner]");
      if (!inner || !isDesktop) return;
      gsapApi.fromTo(
        inner,
        { yPercent: -4 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.55,
          },
        },
      );
    });

  const carousel = root.querySelector<HTMLElement>(".vd-carousel");
  if (carousel) {
    gsapApi.from(carousel, {
      autoAlpha: 0,
      y: 32,
      duration: 0.85,
      ease: EASE,
      scrollTrigger: { trigger: carousel, start: "top 88%", once: true },
    });
  }

  const discoverLinks = root.querySelectorAll<HTMLElement>(".vd-discover a");
  const discoverRoot = root.querySelector(".vd-discover");
  if (discoverLinks.length && discoverRoot) {
    gsapApi.from(discoverLinks, {
      autoAlpha: 0,
      y: 24,
      duration: 0.65,
      stagger: 0.08,
      ease: EASE,
      scrollTrigger: {
        trigger: discoverRoot,
        start: REVEAL_START,
        once: true,
      },
    });
  }
}
