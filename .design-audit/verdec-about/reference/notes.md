# VERDEC About — reference notes

**Captured:** 2026-12-07T14:56:36Z  
**URL:** https://mkvision.studio/over-ons/  
**Brand lock:** Repo spelling is **VORDECH** (DESIGN.md says VERDEC — discrepancy reported, VORDECH wins).  
**Department lock:** Flight booking, Dispatch, Finance & Accounting, Tech services — MD “Web Hosting” maps to Finance & Accounting.

## Resolved variants (live DOM 2026-12-07)

| Topic | Decision |
| --- | --- |
| Benefits (A05) | `.mk-ttm` **~1579px** tall at 1440 — **Mode A static numbered stack** (no pinned Mode B panels observed) |
| Numbers + social | `.numbers-block` combines Instagram follow + four stats — **adjacent/combined composition** |
| Testimonials | `.mk-rq` duplicates quotes — continuous track; **VORDECH omits invented quotes** |
| Contact | `.mk-need` choose/drag chips — keep InteractiveCta |
| Footer | Compact contact + links — keep SiteFooter |
| Header | Reuse SiteHeader; no MK mega-menu rebuild |
| Loader | Dark navy + large progress counter bottom-right — About-entry only, VORDECH signal color |

## Measured overrides vs DESIGN defaults [M]

| Token / item | DESIGN default | Measured (desktop-1440) | Applied |
| --- | --- | --- | --- |
| Body background | navy `#0f1322` | `rgb(11, 20, 35)` | Keep VORDECH `--depth` / `--about-navy` |
| Hero H1 size | clamp ~168px max | **106.56px** Geist/Aeonik | Use `--about-hero-type` clamp; VORDECH display fonts |
| Hero padding | — | `144px 57.6px 63px` | Hero gutter ~`clamp(16px, 4.05vw, 58px)` + overlay pad |
| Story section pad | — | `100px 0` | Shared section pad clamp |
| Values height | — | ~1282px | Existing values grid |
| `.mk-ttm` height | Mode B pin | **~1579px** static stack | Mode A equation stack |
| Page scrollHeight | — | **10504px** @1440×900 | N/A |
| GSAP on window | claimed | **false** | Keep local GSAP stack |

Screenshots: `reference/screenshots/{desktop-1440,desktop-1280,mobile-390}/`.  
Geometry: `reference/geometry.json`. Interactions: `reference/interactions.json`. Assets: `reference/assets.json`.

## Libraries

`window.gsap` / `ScrollTrigger` not exposed; case study claims GSAP. VORDECH uses GSAP + ScrollTrigger + ScrollSmoother on About only.

## Asset gaps

DESIGN masters (≥2400) not all present. Using existing `public/images/about/` WebPs/JPGs with honest alts. No hotlinks to MK Vision media. No fake staff faces claimed as employees.

## Capture limitations

- Scroll videos (webm) not recorded this pass — scroll PNGs at 0/20/40/60/80/100% substituted.
- Full viewport matrix beyond 1440/1280/390 not captured; primary + mobile done.
- Menu-open frame optional (SiteHeader reuse — no MK menu rebuild).
