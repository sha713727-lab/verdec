# Individual service pages v2 — EVIDENCE

## Extract

Package `Vordec-Individual-Service-Pages-v2.zip` extracted to `qa/services/individual-v2/` (flattened from nested `Vordec-Individual-Service-Pages/`).

## Site mapping (Rules win)

| Package | Live site |
| --- | --- |
| Fonts | Panton / Utendo / Astonpoliz via existing `next/font` — **not** preview Arial |
| Colors | `--paper` / `--ink` / `--signal` / `--depth` / `--line` — **not** `preview-theme.css` |
| `/services/web-hosting` | Remapped to **`/services/finance-accounting`** (prior lock: no Hosting) |
| Layout for finance | Hosting composition (`vd-hero-full` + host-intro/story) with honest finance copy |
| Assets | Copied to `frontend/public/vordec-services/{slug}/` — finance uses hosting WebPs under finance path |
| Selection | Already installed once via `globals.css` + `--site-selection-*` |

## Four independent compositions

| Slug | Component | Hero type |
| --- | --- | --- |
| flight-booking | `FlightBookingDetail` | full-bleed overlay |
| truck-dispatch | `TruckDispatchDetail` | 40/60 split |
| finance-accounting | `FinanceAccountingDetail` | full-bleed (hosting geometry) |
| technology-services | `TechnologyServicesDetail` | framed max 760px, copy above |

Router: exhaustive `switch` + `notFound()` — **no** default to flight-booking, no query-string fallback.

## QA (production build, localhost:3010)

- All four routes: correct `data-service`, H1, image slots under `/vordec-services/{slug}/`, `naturalWidth > 0`, CTAs, no overflow, no console errors
- Tech has hero + story only (no overview image) per design lock
- `/services/web-hosting` → notFound UI (does not render another service)
- Picker links → four detail slugs
- Home + Contact form still OK
- `pnpm typecheck` / `lint` / `build` pass

## Non-goals preserved

Homepage, About, Insights, How-we-work, services listing chrome unchanged except existing selection styling.
