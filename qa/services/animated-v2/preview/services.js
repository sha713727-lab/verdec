/* One-shot local observer. No global scroll handler; no duplicate Lenis/GSAP ticker. */
(() => {
  const section = document.querySelector('.services-picker');
  if (!section || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let observer;
  const reveal = () => {
    section.dataset.motion = 'revealed';
    observer?.disconnect();
    section.removeEventListener('focusin', reveal);
  };
  // Never hide content already visible on first paint (the Services route begins here).
  const rect = section.getBoundingClientRect();
  if (rect.top < innerHeight && rect.bottom > 0) { reveal(); return; }
  observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) reveal();
  }, { root: null, rootMargin: '0px 0px -48px 0px', threshold: 0 });
  section.dataset.motion = 'armed';
  section.addEventListener('focusin', reveal, { once: true });
  observer.observe(section);
  addEventListener('pagehide', () => { observer.disconnect(); delete section.dataset.motion; }, { once:true });
})();
