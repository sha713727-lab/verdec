# About parity comparison — VORDECH vs MK Vision over-ons

**Date:** 2026-12-07  
**Reference:** https://mkvision.studio/over-ons/  
**Implementation:** `/about` (VORDECH)

## Brand / content locks

| Item | Outcome |
| --- | --- |
| Spelling | DESIGN says VERDEC; repo brand **VORDECH** used everywhere |
| Departments | Flight booking, Dispatch, Finance & Accounting, Tech services |
| Hosting → Finance | Story/metrics/CTA hosting language removed; Finance lock applied |
| Fonts / colors | VORDECH tokens (`--paper`, `--ink`, `--signal`, `--depth`) + local fonts — not Geist/Aeonik/orange |
| Header / footer | SiteHeader + SiteFooter reused (no MK mega-menu / “Zeg gerust hi.” clone) |

## Topology decisions from capture

| Topic | Reference | Implementation |
| --- | --- | --- |
| Benefits | `.mk-ttm` ~1579px static stack | Mode A numbered stack (`AboutEquation`) — pin Mode B **not** used |
| Numbers + social | Combined `.numbers-block` | `data-about-numbers-block` wraps Social + Metrics |
| Reviews | Duplicated marquee tracks | Empty/parity exception — no invented quotes |
| Contact | `.mk-need` chips | Existing InteractiveCta → `/contact?service=` |
| Loader | Navy + large counter BR | `AboutEntryLoader` About-only; fail-open ≤2.5s; skip reduced-motion / warm nav |

## Measured overrides applied

See `reference/notes.md`. Hero type scale uses DESIGN clamp adapted to VORDECH display; reference H1 measured **106.56px** at 1440 (not copied as Geist). Body navy kept as VORDECH `#0f1322` vs reference `rgb(11,20,35)`.

## Asset gaps

- No ≥2400px masters for all DESIGN-named slots; using owned `public/images/about/` WebP/JPG with honest alts.
- People cards are role placeholders, not named employee claims.
- Social href `null` — no fake Instagram URL.
- Work CTA → `/services`.

## Motion register (About-scoped)

| ID | Status |
| --- | --- |
| G0 loader | Implemented About-entry only |
| M01–M02 hero | Line mask + eyebrow/meta |
| M03–M04 reveals | Section `[data-about-reveal]` |
| M05–M06 | Story image clip + parallax |
| Mode A terms | Staggered entrance (no M09 pin) |
| M10 counters | Metrics once |
| Gallery track | Continuous marquee + pause |
| Reviews marquee | Omitted (empty state) |

## Evidence paths

- Reference screenshots: `.design-audit/verdec-about/reference/screenshots/`
- Reference geometry/interactions/assets/notes: `.design-audit/verdec-about/reference/`
- Implementation screenshots: `.design-audit/verdec-about/implementation/screenshots/`
- Design contract: `rules/VERDEC-ABOUT-DESIGN.md`

## Acceptance

- `pnpm typecheck` — pass  
- `pnpm lint` — pass  
- `pnpm build` — pass (`/about` static)  
- Reduced-motion: loader skipped; readable static stack  
- Reviews honesty: empty note, no fake marquee  
- Scope: About (+ shared pieces About needs); Home/Services/Insights not redesigned  

## Remaining blockers / non-claims

- Scroll webm motion videos not recorded (PNG scroll series only).
- Full 8-viewport matrix not fully captured (1440 / 1280 / 390 primary).
- Pixel-perfect typography parity with Geist/Aeonik intentionally not claimed — VORDECH fonts win.
- Approved client testimonials still required before review tracks ship.
