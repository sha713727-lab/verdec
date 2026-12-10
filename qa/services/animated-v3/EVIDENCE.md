# Services Premium SVG V3 — implementation evidence

Route: `/services`  
Kit: `VORDEC-Services-Premium-SVG-V3.zip` → `qa/services/animated-v3/`  
Prior locks retained: **1A** dedicated `/services`; **2B** Finance replaces Web hosting; VORDECH tokens/fonts only; contact deep-links only.

## V3 deltas applied

| Item | V2 | V3 (live) |
| --- | --- | --- |
| Art viewBox | 208 | **256** |
| Art size | clamp(165–228) | **clamp(185px, 16.4vw, 258px)**; tablet 215; mobile 174 |
| Art opacity | .16 → .27 | **.30 → .55** |
| Illustration family | Outline glyphs | Dimensional panel/shade/detail SVGs |
| Motion | ~640ms groups | **680ms** primary; signals **1800ms** while active |
| Card 3 | Finance (custom) | Finance (V3 visual language; kit hosting archived only) |

## Token / font map (unchanged authority)

| `--svc-*` | Live |
| --- | --- |
| page | `--paper` |
| surface / `--v3-paper` rest | `--surface-sunken` |
| `--v3-paper` hover | `--signal` |
| ink / hover-ink | `--ink` |
| heading / art ink | `--depth` |
| hover | `--signal` |
| display | `--font-display` |
| body | `--font-body` |

Preview Fraunces / system-ui not imported.

## Destinations

| Card | href |
| --- | --- |
| Flight booking | `/contact?service=travel` |
| Dispatch | `/contact?service=dispatch` |
| Finance & Accounting | `/contact?service=finance` |
| Tech services | `/contact?service=technology` |

`web-hosting.svg` kept under `qa/.../assets/icons/` and `public/media/services/animated-v3/` for archive only — **not** wired in UI.

## Files

- Kit extract: `qa/services/animated-v3/`
- Inline sources: `frontend/src/features/services/ui/icons/*V3Svg.ts` + `SvgArt`/`prepareSvcSvg`
- Arts: Flight / Dispatch / Tech from kit; Finance authored V3-style
- CSS: art size/opacity + `--v3-paper` on cards for `color-mix` fills
- Homepage `DepartmentCards` untouched; nav still `/services`

## Checks

- `pnpm typecheck` + `pnpm lint` clean (2026-12-05)
- Manual: `/services` hover each card for internal V3 group motion; focus-visible; reduced-motion; 4/2/1 columns
