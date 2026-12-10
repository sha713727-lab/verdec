# Portfolio grid QA notes

**Date:** 2026-12-01  
**Scope:** About A10 connected brands grid only.

## Assets

| Brand | Enabled | Artwork | Notes |
|---|---|---|---|
| Quantara Financial | yes | official navy + cream PNGs from quantarafinancial.info/brand/ | OK |
| Jump If Zero | no | missing | Site timed out; left disabled (no fabricated mark) |
| FlightBugs | yes | homeLogo.png + generated mono | OK |
| AvioSupportDesk | yes | avion-logo.png + mono | OK |
| Pressure Pathway | yes | official Astro logo webp + mono | OK |
| RunRacks | yes | official light/dark SVG pair | OK |

## Motion / capture

- Hover endpoint uses DESIGN provisional timings (300ms silhouette, 220ms logo fade) with VORDECH lime accent (not orange).
- Scroll entry: GSAP provisional `y:20 / opacity:0 / stagger .045 / top 88% / once`.
- Custom cursor not implemented (DESIGN: not verified).
- Reference capture (Playwright) against mkvision.studio/over-ons saved under `evidence/evidence-1440/` (`candidates.json` = 14 tile links, `heading.png`). Full TILE_SELECTOR hover traces remain optional follow-up; timings stay NOT VERIFIED vs original until frame traces are locked.

## Acceptance (implementation self-check)

- V01–V05, V08–V09, V11–V16: addressed in code geometry/a11y/isolation.
- V06–V07, V10: provisional motion only (NOT VERIFIED to original).
- V13: Jump If Zero blocked/disabled (no official logo obtained).
- V17: partial evidence saved (`candidates.json`, `heading.png`).
