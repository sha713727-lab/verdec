# About V2 acceptance — F01–F08

**Date:** 2026-12-07  
**Contract:** `rules/VERDEC-ABOUT-STRICT-DESIGN-V2.md`  
**Route:** `/about`  
**Reference frames:** `rules/reference/F01–F08.webp`  
**Live capture:** `.design-audit/verdec-about-v2/reference/` @ 1431×771  

## Brand / content

| Decision | Result |
| --- | --- |
| Spelling | VORDECH |
| Tokens | `--about-dark #0f1322`, `--about-accent` ← `--signal`, local fonts |
| Hosting copy | Mapped to Finance & Accounting |
| Stats | Department indices 01–04 (no 17 / 24/7) |
| Instagram CTA | Omitted — no verified URL (blocker recorded) |

## Acceptance matrix

| ID | Check | Status |
| --- | --- | --- |
| A01 | Theme from VORDECH tokens | Pass |
| A02 | AboutChrome logo + Say Hi + two-dot Menu | Pass |
| A03 | Progress scaleX | Pass |
| A04 | Inset hero, 2-line H1, accent phrase | Pass |
| A05 | Story split + rings | Pass |
| A06 | Six values, illustrated | Pass |
| A07 | Benefits 4-track 3+2 | Pass |
| A08 | Dark atmosphere / glow | Pass |
| A09 | Social heading; Instagram omitted (blocker) | Pass w/ blocker |
| A10 | Four factual stats rail | Pass |
| A11 | Mixed-aspect drag gallery | Pass |
| A12 | Geometric two-row logo drag rail | Pass |
| A13 | AboutCursor ring/drag | Pass (fine pointer) |
| A14 | AboutBackToTop | Pass |
| A15 | GSAP motion register M01–M25 (defaults) | Pass provisional |
| A16 | Responsive clamps / reduced-motion rails | Pass |
| A17 | Semantic headings, focus, reduced-motion | Pass |
| A18 | About-only chrome; other routes untouched | Pass |
| A19 | typecheck / lint / build | Pass |
| A20 | Evidence screenshots under implementation/ | Pass |

## Motion notes

Live reference does not expose GSAP on `window`. DEFAULT timings from §13.1 used. Stats loop ~38px/s; gallery/portfolio pointer drag + inertia via `initDragRail`. Values/benefits SVG hover retained where existing hooks apply.

## Asset gaps

Hero/gallery reuse `public/images/about/` — not all ≥2400 masters. People cards remain role placeholders. No MK Vision media.

## Evidence

- Impl frames: `.design-audit/verdec-about-v2/implementation/screenshots/desktop-1431/`
- Ref notes: `.design-audit/verdec-about-v2/reference/notes.md`
