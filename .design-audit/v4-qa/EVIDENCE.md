# V4 service detail — acceptance evidence

Date: 2026-12-07 · Server: `localhost:3000` production build · Authority: `rules/VORDECH-SERVICE-DETAIL-V4.md`

## Files touched (summary)

- Content/types/slots: `serviceDetailTypes.ts`, `*Content.ts`, `serviceSlotAssets.ts`, `serviceImageSlotManifest.md`
- UI: `ServiceDetailPage.tsx`, `ServiceImageRail.tsx`, `ServiceDisplayHeading.tsx`, `ServiceFrame.tsx`, `ServiceDetailShell.tsx`, `ServiceCta.tsx`
- CSS (V3 retired): `serviceDetailScoped.css`, `serviceDetailFrames.css`, `serviceDetailEditorial.css`, `serviceDetailCapabilities.css`, `serviceDetailStory.css`
- Motion: `useServiceDetailMotion.ts`
- Rules copy: `rules/VORDECH-SERVICE-DETAIL-V4.md`
- Pruned unreferenced: `public/media/services/animated-v2|v3/flight-booking.svg`

## Geometry (truck-dispatch @ 1440×900, measured)

| Check | Target | Measured |
| --- | --- | --- |
| Editorial shell C | 85.5% W | **85.5%** |
| B01 width | 40% C | **40%** · ratio **0.750** (3:4) |
| B02 width | 50% C | **50%** · ratio **1.333** (4:3) |
| B03 width | 24% C | **24%** · ratio **1.333** (4:3) |
| B02/B03 baseline | ≤4px | **0px** |
| Carousel active | ~73.7% W · 16:9 | **73.7%** · ratio **1.778** |

Screenshots: `.design-audit/v4-qa/*-hero|editorial|capabilities.png` for all three slugs at 1440×900 and 390×844.

## Motion (provisional → local)

| Target | Value | Status |
| --- | --- | --- |
| Reveal | 0.75s · `cubic-bezier(.22,1,.36,1)` · enter ~85% VH | provisional, implemented |
| Carousel | 0.65s · active scale 1 · neighbors 0.75 | provisional, implemented |
| Hover media | inner scale 1.035 / 0.45s (fine pointer) | provisional |
| Hero wordmark | scroll drift up to −10vh | provisional |
| Parallax | ±3–4% frame H on fine desktop | provisional |
| Reduced motion | reveals forced visible; carousel operable | **verified** |

Hotel 6000 live capture at matched viewport not available this pass — timings remain labelled provisional.

## Flight removal

- `frontend/src`: no flight string matches
- Listing cards: only three active services
- Related links: other two only
- HTTP `GET /services/flight-booking` → **404** (Playwright may report soft document 200; raw HTTP is 404)
- Unreferenced flight SVGs pruned; no `public/vordec-services/flight-booking` folder

## QA checklist

- [x] `/services` → three cards → detail pages
- [x] Related services + enquiry CTA destinations
- [x] Carousel next/prev + keyboard region
- [x] Reduced-motion content visible
- [x] `pnpm lint` / `typecheck` / `build` clean
- [x] Console page errors: none in capture run

## Blockers

None for slot coverage — every V4 slot maps to an existing same-service WebP (`b03` ← `c01.webp`). B01 dark desk area mitigated with tighter focal (`48% 28%`); full re-crop optional if still visible after next visual pass.
