# Insights editorial — implementation evidence

Brief: `qa/insights/editorial/DESIGN.md`  
Route family: `/insights`, `/insights/[slug]` × 7  
Scroll: native document scroll (no ScrollSmoother / pin)

## Font / token adaptations

| DESIGN | Implemented |
| --- | --- |
| Fraunces 560 | `--font-display` (Astonpoliz) + §4 size multipliers |
| System body | `--vi-body` system-ui stack |
| IBM Plex Mono | `--font-mono` (Big Noodle Titling) |
| Page lime/olive/depth | Exact `--vi-*` from DESIGN §3 |

## Pattern checklist (P01–P27)

| ID | Status | Notes |
| --- | --- | --- |
| P01 | Code verified | Flat InsightsHeader 90/76; sticky ≥480px height; mobile Escape menu |
| P02 | Code verified | IDEAS / WORTH / SHARING; middle indented |
| P03 | Code verified | Middle-line offset 200ms + 660ms morph ease |
| P04–P06 | Code verified | Hero tail, ornaments, four-part strip |
| P07 | Code verified | SectionCaption + scroll `scaleX` rule when view timelines supported |
| P08–P09 | Code verified | Featured split, 14% edge mask, hover glitch |
| P10–P15 | Code verified | Index heading glitch; 7/5 spans + offsets; plates; hover |
| P16 | Code verified | Square InsightsButtonLink + arrow shift |
| P17 | Code verified | Once-per-load image opacity via `data-vi-pending` |
| P18–P21 | Code verified | Statement + lime band cover/plus timelines |
| P22 | Code verified | InsightsFooter editorial; no Privacy/Terms (routes absent) |
| P23–P24 | Code verified | 851/621 breakpoints; single primary card links |
| P25 | Code verified | Reduced-motion settles; SSR content visible |
| P26 | Code verified | Native scroll; `scroll-margin-top` on targets |
| P27 | Code verified | Seven local JPEGs + seven article bodies/routes |

## Commands

- `pnpm typecheck` — pass
- `pnpm lint` — pass

## Unverified / limitations

- Live Safari/iOS and physical touch QA not run in this pass
- CSS `animation-timeline` support varies; `@supports` gates scroll-linked effects
- Screenshot parity vs reference not captured (automation window hidden)
- Homepage `SiteHeader` / About left unchanged; Insights discoverability via footer COMPANY only
