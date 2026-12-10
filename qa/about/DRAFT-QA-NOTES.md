# About V2 — DRAFT QA notes

Status: **DRAFT — not pixel-verified**

## Done
- Mounted feature About page on `/about` (stub removed)
- A02–A12 rebuilt to V2 composition roles (hero-over-frame, dark story + rings SVG, checkerboard values + SVGs 01–06, people overlay, horizontal equation track, social/metrics/gallery strips, geometric work grid, angled review wall, contact + `#brands`)
- About-local navy/orange/paper tokens (home lime untouched)
- GSAP: hero entrance, reveals, equation pin scrub (desktop), metrics/gallery/review marquees, progress strip, FAB
- Honesty: draft labels for photos, people, reviews, logos, pending metrics/social

## Not claimed
- Pixel match to 10 reference WebPs (needs side-by-side after approved photography)
- Live Playwright lock of reference timings (`tools/capture-reference.mjs` not fully executed in this pass)
- Authorized portraits, client logos, testimonials, social URL

## Next for sign-off
1. Run capture script against reference + local `/about`
2. Drop approved assets into `public/images/about/`
3. Diff against `implementation-pack/reference/*.webp`
