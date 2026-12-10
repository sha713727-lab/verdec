# Services Animated SVG V2 — implementation evidence

Route: `/services`  
Verified: 2026-12-05  
Decisions: **1A** new `/services` page; **2B** Finance & Accounting replaces Web hosting

## Token / font map

| Kit `--svc-*` | Live token |
| --- | --- |
| page | `--paper` |
| surface | `--surface-sunken` |
| ink / hover-ink | `--ink` |
| heading-ink / art-ink | `--depth` |
| hover | `--signal` |
| focus | `--depth` |
| display | `--font-display` (Astonpoliz/Utendo) |
| body | `--font-body` (Panton) |

Preview Fraunces / system-ui / hard-coded preview hex were **not** imported.

## Card destinations (verified against route tree)

| Card | href |
| --- | --- |
| Flight booking | `/contact?service=travel` |
| Dispatch | `/contact?service=dispatch` |
| Finance & Accounting | `/contact?service=finance` |
| Tech services | `/contact?service=technology` |

No `/travel`, `/dispatch`, `/hosting`, or `/technology` routes. Hosting not restored.

## Finance SVG

- New art: `frontend/src/features/services/ui/icons/FinanceAccountingArt.tsx`
- Archive copy: `qa/services/animated-v2/assets/icons/finance-accounting.svg`
- Kit `web-hosting.svg` remains in `qa/.../assets/icons/` only — **not** used on the page
- Motion: sheet back/front translate, bars scaleY, LED opacity, 1250ms pauseable loop; activation via `[data-svc-card]:hover` / `:focus-visible`

## Files

### Added

- `frontend/src/app/services/page.tsx`
- `frontend/src/features/services/**` (page, section, CSS, reveal hook, icons, copy)
- `frontend/public/media/services/animated-v2/` (flight, dispatch, tech, finance, arrow reference files)
- `qa/services/animated-v2/` (full kit extract + EVIDENCE)

### Updated

- `frontend/src/features/home/model/vordechContent.ts` — nav Services → `/services`
- `frontend/src/app/contact/ContactForm.tsx` — restore WaveReveal submit (lint unused import)

### Untouched

- Homepage `DepartmentCards` (`#services`) structure/copy
- About / Insights / How-we-work / ProcessScene
- No Hosting reintroduced in footer/FAQ/About tiles

## Motion

- One-shot IntersectionObserver reveal (`useServicesPickerReveal`) — kit `services.js` port
- No GSAP/Lenis/ScrollTrigger on this section
- Internal SVG CSS only; reduced-motion disables transforms/loops

## Checks

- `pnpm typecheck` + `pnpm lint` (post-fix)
- Manual: open `/services`, hover each card for internal SVG motion, Tab focus order, 1023/599 breakpoints, `prefers-reduced-motion`
