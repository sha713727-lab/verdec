/** Color-first, then content — IntersectionObserver reveals for flow cards. */

export function installHowWeWorkReveals(root: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const targets = [
    ...root.querySelectorAll<HTMLElement>(
      "[data-ww-feature-card], [data-ww-step-item], [data-ww-sticky]",
    ),
  ];

  if (reduce.matches) {
    for (const el of targets) {
      el.dataset.wwReveal = "in";
    }
    root
      .querySelectorAll<HTMLElement>("[data-ww-feature-art]")
      .forEach((art) => {
        art.dataset.wwArtEnter = "true";
      });
    return () => undefined;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) {
          continue;
        }
        entry.target.dataset.wwReveal = "in";
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.18 },
  );

  for (const el of targets) {
    if (el.dataset.wwReveal === "in") continue;
    observer.observe(el);
  }

  const onReduce = () => {
    if (!reduce.matches) return;
    for (const el of targets) {
      el.dataset.wwReveal = "in";
    }
    observer.disconnect();
  };
  reduce.addEventListener("change", onReduce);

  return () => {
    reduce.removeEventListener("change", onReduce);
    observer.disconnect();
  };
}
