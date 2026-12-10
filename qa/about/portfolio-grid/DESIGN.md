# VORDECH — Portfolio / Connected Brands Grid

**Status:** mandatory implementation contract; screenshot geometry locked, runtime motion pending measurement.  
**Scope:** only the About page portfolio grid between the social/gallery strip and reviews. Do not change other sections.  
**Reference:** https://mkvision.studio/over-ons/  
**Reference motion case study:** https://mkvision.studio/projecten/mkvision-studio/  
**Evidence:** two user-supplied 1440 × 900 screenshots, cropped to the 1430 × 768 browser content (browser chrome and taskbar excluded); current reference page text retrieved via web; no interactive browser access in this environment (DNS failure).  
**Brand rule:** VORDECH, not MK Vision. Keep VORDECH's existing accent, typeface and accessible tokens; no new orange theme. Reference orange is only an audit measurement. Preserve authorized original colors within each brand's own logo. No unauthorized client or partner claims.

## 1. Mandatory visual references

Default grid:

![Screenshot 01 — default 13-tile geometry](references/default-grid.webp)

Active hexagon hover:

![Screenshot 02 — hovered third tile](references/active-hover.webp)

| Default tile | Hover tile |
|---|---|
| ![Default hex](references/hex-default.webp) | ![Active hex](references/hex-hover.webp) |

![VORDECH placement blueprint, labels only](references/layout-blueprint.svg)

The two reference images and crops are QA evidence only. Do not ship them or crop source-client logos for production. The blueprint uses temporary text labels and an illustrative accent, not official logo artwork or a final color choice. Keep these pictures alongside DESIGN.md in the extracted archive so Markdown renders them.

## 2. Evidence classification / release gate

- **Measured:** tile silhouettes, grid rhythm, 13 positions, left alignment, desktop typography scale, button bounds, background and hover endpoint of tile 03.
- **Confirmed from live text:** portfolio eyebrow, heading, project CTA; section sits after gallery, before reviews. Studio's own case study describes GSAP/ScrollTrigger. The public text renderer does not expose the grid DOM, CSS or timelines.
- **Not verified:** exact original font, computed CSS, SVG sources, easing, hover duration, animation mechanism, actual pointer tracking, per-tile behavior, entry stagger, mobile breakpoints or routing for every original tile. Two screenshots establish endpoints, not the path/time between them.
- **Provisional:** all temporal values and responsive choices below. Do not claim original timings or frame-perfect animation without obtaining browser evidence. The capture script in qa/ is a starting point and has not run against the live page. Capture and lock actual values before final sign-off.

## 3. Structure and copy

Use a semantic section, with a two-part heading block and an actual link on the right. No separate header, no generic card heading, no description below every logo, no slider. Integrate existing header, scroll progress and back-to-top if present; the screenshots include those global elements but they are outside scope.

Proposed English copy (content can change without changing geometry):

- Eyebrow: OUR CONNECTED BRANDS
- H2 line 1: Work we
- H2 line 2: stand behind (accent)
- CTA: Explore brands (link to existing brand index; if no index exists use an approved destination, do not invent a route).

13-slot reference layout. Production uses only approved brand/project identities and valid URLs. Do not imply that a client project is an owned brand. When including projects alongside group brands, use "Our brands & projects" as eyebrow and record the relationship type. If only six entries are approved, render six (5 + 1 on desktop) until the remaining seven are approved. Preserve the thirteen-slot design in QA fixture only; do not fabricate or duplicate brands just to fill it.

## 4. Desktop geometry — 1430px content viewport

Original screenshot is 1440 wide including ~10px scrollbar. Coordinate origin is the page content, not Chrome. Scroll states differ; compare relative coordinates, never absolute page positions from the two screenshots.

| Element | Locked target | Tolerance |
|---|---|---|
| Content width | 1430 | viewport-specific |
| Horizontal content margin | 80px | ±2px |
| Grid track width | 1270px from x80 to x1350 | ±3px |
| Column center x coordinates | 184.5 / 449.5 / 715.5 / 980.5 / 1246.5 | ±2px |
| Column center pitch | 265–266px | ±2px |
| Row center pitch | 265px | ±3px |
| Artboard | 212 × 212px | ±2px |
| Circle | 199 × 199px | ±2px |
| Square | 177 × 177px | ±2px |
| Hexagon | 177 × 199px | ±2px |
| Diamond | 212 × 212px | ±2px |
| Pentagon | 199 × 188px | ±2px |
| Button | 186 × 56px | ±3px |
| Eyebrow | 13px uppercase bold approx. | ±1px |
| H2 | 32–34px; ~38px line height | verify font metrics |
| Background | #F4F0ED screenshot sampled | exact in reference mode |
| Tile background | #FFFFFF | exact in reference mode |
| Original hover accent | #FF5401 screenshot sampled | substitute brand accent |

Screenshot 02: eyebrow starts near x80 y239 (whole screenshot coordinates); heading starts near x80 y276 and second line y315; CTA x1165 y290, bottom y346. First row center y522, top visible circle y422. Hence eyebrow-to-heading top ~37px, heading bottom to first row top ~81px, CTA bottom to circle top ~76px. Set heading block natural height; grid artboard top about 68–76px after CTA bottom at this viewport, then tune against actual crop. No need to reproduce the scroll position.

Use `grid-template-columns: repeat(5,minmax(0,1fr))`, `column-gap: 57px`, `row-gap: 53px`, 80px inset; 1270px / 5 minus gap arithmetic yields ~208.4px tracks, 265.4px pitch. Artboard 212px may extend ~2px beyond its grid track symmetrically. Grid aligns center within each track. Last row starts at column 1; no flex justify-center. For narrow layouts do not overflow the viewport. Section vertical padding outside visible crop requires browser measurement; provisional 120px before heading and 100px after last row. Do not set fixed section height.

## 5. Shape order and SVG geometry

Keep shape order identical:

| Row | Col 1 | Col 2 | Col 3 | Col 4 | Col 5 |
|---|---|---|---|---|---|
| 1 | circle | square | hexagon | diamond | circle |
| 2 | pentagon | circle | square | hexagon | diamond |
| 3 | circle | square | hexagon | — | — |

Files: `svg/circle.svg`, `square.svg`, `hexagon.svg`, `diamond.svg`, `pentagon.svg`. All use 212 × 212 viewBox and `currentColor`. They are clean geometry reconstructions, not the site's original SVG files. Inline as SVG or React elements; do not use `<img>` if CSS must control currentColor inside the SVG. Keep edges crisp, no outline, radius, shadow, border or decorative frame. Diamond must be a diamond shape, not a rotated logo. All logos remain upright. No shape morph on hover unless actual recording proves it. Separate the silhouette and logo into independent layers so the silhouette can scale and recolor without moving its center. SVG geometry in the included files is the source of truth for the first implementation.

## 6. Brand images / exact asset mapping

The following are VORDECH project-scope candidates, not independently verified group ownership. The listed destination pages are the sources for the official marks; actual logo binaries are not included because they were not available in the supplied files and direct download was blocked. A library search returned a JZ asset presentation but no complete verified set of original logo files. Do not use fabricated wordmarks, third-party brand images, or the reference's customers as your portfolio.

| Slot | Brand | Department | Source to obtain official artwork | Required local artwork |
|---|---|---|---|---|
| 01 | Quantara Financial | Finance & Accounting | https://quantarafinancial.info/ | `quantara.svg`, `quantara-mono.svg` |
| 02 | Jump If Zero / JZ Enterprises | Technology | https://jumpifzero.com/ | `jump-if-zero.svg`, `jump-if-zero-mono.svg` |
| 03 | FlightBugs | Travel | https://flightbugs.com/en | `flightbugs.svg`, `flightbugs-mono.svg` |
| 04 | AvioSupportDesk | Travel | https://aviosupportdesk.com/ | `aviosupportdesk.svg`, `aviosupportdesk-mono.svg` |
| 05 | Pressure Pathway | Dispatch | https://pressurepathwayinc.com/ | `pressure-pathway.svg`, `pressure-pathway-mono.svg` |
| 06 | RunRacks | Hosting | https://run-racks-ho8d.vercel.app/ (preview; confirm production URL) | `runracks.svg`, `runracks-mono.svg` |
| 07–13 | Additional approved brands or projects | To be confirmed | Approved production URLs | Unique approved local assets |

Quantara, FlightBugs, AvioSupportDesk and Pressure Pathway public pages were accessible via web text. Jump If Zero timed out; RunRacks preview was inaccessible via the web tool. This is not verification of official logo files. Obtain from each project repository `public/`, existing SVG React brand component or owner-supplied brand kit. If extracting in a browser, inspect the visible header logo, resolve src/currentSrc or export the exact inline SVG, and compare against brand kit. Never select favicon automatically: many are cropped or different. Save originals with viewBox and transparent background, no enclosing white artboard. Prefer SVG; alternatively transparent PNG/WebP at least 2x actual displayed size. Preserve aspect ratio, optical center, proper whitespace. White hover variant must be genuine monochrome mark or vector silhouette with transparent negative spaces. `brightness(0) invert(1)` is acceptable only after inspecting transparency; it must not turn a solid rectangular artboard white. Keep multicolor mark in default state. Record normal and mono paths in `brands.manifest.json` (all entries initially disabled pending assets/approval). Replace local file paths if PNG is used. No fabricated artwork. Use a QA-only label if necessary; fail production build if enabled assets are missing.

Production layout paths (after assets obtained):

```text
public/images/brands/{slug}.svg
public/images/brands/{slug}-mono.svg
src/components/about/ConnectedBrands.tsx
src/components/about/ConnectedBrands.module.css
src/data/brands.ts
```

Logo scale: image art within the shape usually spans 80–115px horizontally in the sample; symbol-heavy marks may be ~96–113px high. Set a default artwork box 114×114px on desktop, `object-fit:contain`; allow approved per-logo size override (e.g. 112×38 for a horizontal mark). Inspect perceived size rather than making every wordmark fill the shape. No label underneath. Accessible link name is the brand name, not a fake visible logo.

## 7. Hover — strict endpoint and interpolation rules

Observed for slot 03: default white hex with colored logo; active hex appears in orange accent and the mark is white. Measured normal shape ~177 × 199px; active ~184 × 207px (ratio ~1.04). Center remains stable to screenshot tolerance. The browser status bar shows an actual project URL during hover. A large orange circular pointer indicator is visible in the second screenshot (~48px); a smaller marker appears in default (~16px). The screenshots do not establish whether pointer growth was caused by the tile, CTA or a preceding action. Reproduce only after measuring. Do not attach arbitrary large cursor to every tile based solely on screenshot.

Implementation endpoint in VORDECH theme: normal shape white; hover shape existing VORDECH accent; default logo color fades to approved white mark; silhouette scale 1 → 1.04, logo remains upright and centered. No rotation, flip, shadow, captions, spring bounce or translation unless runtime capture proves those. Keep hit area stable (212px artboard, or measured shape if reference uses clipped hit testing). Keep SVG currentColor under CSS state. Use pointerenter/pointerleave or CSS hover, with focus-visible equivalent. Animate only transform, color and opacity. Provisional duration 300ms, `cubic-bezier(.22,1,.36,1)`; mono fade 220ms with no delay; reverse continuously from current value. This is a starting approximation, not reference timing. No separate enter/leave tweens competing on same property. Use `(hover:hover) and (pointer:fine)` for pointer enhancements. On touch, one tap navigates, no stuck hover or forced second tap. Focus always visible, including in normal and active state. Use native links, no JS-only navigation.

## 8. Scroll entry and CTA

Screenshots do not demonstrate scroll entry behavior; section may already be fully revealed at the captured states. Capture first entry with page scroll starting above section. If original has no entry tween, use none. If observed, reproduce trigger, start/end, stagger direction, per-tile delay, initial opacity/transform, and whether reverses. Provisional implementation for a recorded reveal only: GSAP from opacity 0, y 20px, duration .55s, stagger .045s, ease power3.out, start `top 88%`, once true; never pin this static grid unless verified. No random rotation or endless floating animation. Use GSAP context scoped to section with cleanup. Refresh after fonts ready. No animation on SSR initial paint that hides content when JS fails.

CTA reference shape: accent rectangle ~186×56, 14–16px corner radius; text ~16px, right-side translucent round icon disk ~36px with small sparkle/arrow. Copy the layout, not reference brand colors. Use existing button if it matches. Capture hover of CTA independently: text movement, icon transform, background, opacity, easing, pointer. Provisional .20s color and transform, icon scale 1→1.08, no added text animation until verified. Test keyboard focus and click. Do not modify global nav or fixed scroll bar.

## 9. Responsive adaptation (provisional until captured)

| Width | Columns | Artboard | Row gap | Side padding |
|---|---|---|---|---|
| 1280+ | 5 | 212 max | 53 | clamp(48px,5.6vw,80px) |
| 1024–1279 | 5 | min(100%, 212px) | 44 | 48 |
| 768–1023 | 3 | 190 max | 38 | 32 |
| 480–767 | 2 | 184 max | 24 | 24 |
| 320–479 | 2 | min(100%, 155px) | 20 | 16 |

Adapt shape proportions through uniform viewBox scaling. Use fluid column gaps that fit all artboards. Keep source order and last row left-aligned. Heading and CTA remain in row if space permits; stack on mobile, heading before CTA. Do not add carousel, swipe gestures, sticky tiles or horizontal overflow. All targets meet 44×44; respect reduced motion by disabling transition and entry transforms while retaining endpoint color. Verify zoom 200%, text resizing, touch, landscape, keyboard and no JS. Reference mobile layout is unknown; capture before locking these values.

## 10. Baseline code (geometry-first; replace provisional values after capture)

```tsx
// Existing Next/React project. Import actual approved brand data and SVG component.
<section aria-labelledby="connected-brands-title" className={s.section} data-portfolio-grid>
  <div className={s.container}>
    <div className={s.heading}>
      <div><p className={s.eyebrow}>OUR CONNECTED BRANDS</p>
        <h2 id="connected-brands-title">Work we<br/><span>stand behind</span></h2></div>
      <a href={approvedIndexHref} className={s.cta}>Explore brands <span aria-hidden="true">✦</span></a>
    </div>
    <ul className={s.grid}>
      {approvedBrands.map(b => <li key={b.slug} className={s.cell}>
        <a href={b.href} aria-label={b.name} className={s.tile} data-shape={b.shape}>
          <Shape kind={b.shape} className={s.shape} aria-hidden="true" />
          <img src={b.logo} alt="" className={s.logo} width={114} height={114} loading="lazy" decoding="async" />
          <img src={b.hoverLogo} alt="" className={`${s.logo} ${s.mono}`} width={114} height={114} loading="lazy" decoding="async" />
        </a></li>)}
    </ul>
  </div>
</section>
```

`Shape` renders the corresponding inline SVG path from `svg/` using `fill=currentColor`; no network dependency. `approvedBrands` filters explicitly approved entries with existing artwork. Prefer approved internal routes, otherwise verified brand destination. External new tab only when consistent with existing site and `rel="noopener noreferrer"`. Avoid double clickable layers.

```css
.section { background: var(--portfolio-bg, #f4f0ed); color: var(--site-ink); padding-block: 120px 100px; }
.container { margin-inline: auto; width: calc(100% - 2 * clamp(48px,5.6vw,80px)); max-width: 1600px; }
.heading { display:flex; align-items:flex-end; justify-content:space-between; gap:24px; }
.eyebrow { color:var(--brand-accent); font-size:13px; font-weight:700; margin:0 0 18px; }
.heading h2 { font-size:34px; line-height:1.12; letter-spacing:-.045em; margin:0; }
.heading h2 span { color:var(--brand-accent); }
.cta { min-height:56px; min-width:186px; display:inline-flex; align-items:center; justify-content:space-between; gap:16px; padding:10px 15px; border-radius:15px; background:var(--brand-accent); color:var(--on-brand-accent); text-decoration:none; }
.cta span { width:36px; height:36px; display:grid; place-items:center; background:rgb(255 255 255 / .13); border-radius:50%; }
.grid { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); column-gap:57px; row-gap:53px; margin:68px 0 0; padding:0; list-style:none; }
.cell { display:grid; place-items:center; min-width:0; }
.tile { display:grid; place-items:center; position:relative; width:212px; aspect-ratio:1; isolation:isolate; }
.shape { position:absolute; inset:0; width:100%; height:100%; color:white; transition:color 300ms cubic-bezier(.22,1,.36,1),transform 300ms cubic-bezier(.22,1,.36,1); }
.logo { position:absolute; width:54%; height:54%; object-fit:contain; opacity:1; transition:opacity 220ms ease; }
.mono { opacity:0; }
.tile:focus-visible { outline:2px solid var(--site-ink); outline-offset:5px; }
.tile:focus-visible .shape { color:var(--brand-accent); transform:scale(1.04); }
.tile:focus-visible .logo { opacity:0; } .tile:focus-visible .mono { opacity:1; }
@media (hover:hover) and (pointer:fine) {
 .tile:hover .shape { color:var(--brand-accent); transform:scale(1.04); }
 .tile:hover .logo { opacity:0; } .tile:hover .mono { opacity:1; }
}
@media (max-width:1279px) { .grid {column-gap:clamp(16px,3vw,42px);row-gap:44px;} .tile {width:min(100%,212px);} }
@media (max-width:1023px) { .container {width:calc(100% - 64px);} .grid {grid-template-columns:repeat(3,minmax(0,1fr));row-gap:38px;} .tile {width:min(100%,190px);} }
@media (max-width:767px) { .container {width:calc(100% - 48px);} .grid {grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:42px;} .tile {width:min(100%,184px);} .heading {align-items:flex-start;flex-direction:column;} .section {padding-block:72px;} }
@media (max-width:479px) { .container {width:calc(100% - 32px);} .grid {gap:20px;} .tile {width:min(100%,155px);} }
@media(prefers-reduced-motion:reduce) { .shape,.logo,.cta {transition:none!important;} .tile:hover .shape,.tile:focus-visible .shape {transform:none;} }
```

Map CSS tokens to actual existing VORDECH theme. Do not add a second theme. The background default is for reference matching and can be mapped to an existing equivalent. Ensure foreground contrast. The reference uses original orange; no orange UI for VORDECH. Retain each approved logo's authentic brand colors.

## 11. Required browser audit before sign-off

Run from a network-enabled developer environment, not production site. `npm install -D playwright` then `npx playwright install chromium`. Use `node qa/capture.mjs` and follow prompts in script errors. Script saves runtime DOM geometry, computed CSS, Web Animations data, screenshots and continuous requestAnimationFrame hover traces for enter and leave (approximately one second each). It attempts to locate heading by Dutch/English copy; select actual grid tile links after inspecting `candidates.json` (set TILE_SELECTOR). Do not run automated downloads of unrelated assets. Preserve evidence JSON and recordings; verify each shape, CTA, pointer and first scroll entry. CSS/WAAPI may not expose GSAP durations: sample transforms frame-by-frame or use DevTools/GSAP `getTweensOf` when exposed. Record entry and exit separately with actual performance timestamps (screenshot capture has overhead). Match observed behavior, not the provisional table. Repeat at 1440, 1280, 1024, 768, 390 and 320 widths. Capture same effective content viewport and device scale; browser chrome excluded. For exact comparison use a QA-only reference color mode, original logo crop only for private visual checks, not production. Compare geometric masks separately from intentionally different logo/content/colors.

## 12. Acceptance matrix

| ID | Check | Pass condition |
|---|---|---|
| V01 | Desktop grid | Five columns; 13-slot fixture shows 5/5/3, left aligned |
| V02 | Artboards | Measured center/size tolerances in §4 |
| V03 | Shape order | Exact sequence in §5 |
| V04 | Logo orientation | Upright, crisp, optically centered, never stretched |
| V05 | Hover endpoint | Accent silhouette, white mark, measured scale, no shift |
| V06 | Hover timeline | Match captured duration to ±1 frame or ±30ms; compare transform/color/opacity trajectory |
| V07 | Rapid hover | 10 rapid enter/leave cycles, no stuck color or jumps |
| V08 | Neighbor tiles | No reflow; hover on one never moves others |
| V09 | CTA | Match geometry and measured hover; valid link |
| V10 | Scroll entry | Compare actual first-entry and reverse behavior; no invented effect |
| V11 | Mobile | Match measured reference layout; no overflow or stuck hover |
| V12 | Accessibility | Focus order, labels, contrast, reduced motion, keyboard activation |
| V13 | Assets | Every enabled brand approved, originals present, mono variants correct, no MK logos |
| V14 | Navigation | Correct project/brand link, no 404, no unexpected page scroll |
| V15 | Performance | No layout shift from images; no long tasks on hover; target smooth 60fps on desktop |
| V16 | Isolation | No global header/footer/other section changes |
| V17 | Evidence | Screenshot pairs and timing traces saved; no unsupported exactness claim |

For screenshot QA use masked silhouette comparison (target IoU ≥0.98 for each tile shape after alignment, excluding logos and color substitution); measure edges rather than global pixel scores. Logo pixel comparison must use actual approved brand artwork, not original reference marks. Use capture report to lock actual motion before setting status PASS. Any unmeasured motion remains NOT VERIFIED. Any missing approved brand imagery remains BLOCKED. No placeholder logo text may appear in production. Report all intentional deviations (branding, content, available project count, accessibility).

## 13. Delivery checklist

Deliver source component, CSS, five SVG shapes, approved brand manifest with actual images, reference and implementation screenshots, hover timeline comparison, responsive matrix, link test and performance trace. All geometry claims are screenshot-level. Exact original hover effect and scroll animation are release gates, not already verified. Do not claim exact same copy until the evidence is complete. Use the reference's interaction pattern and independently implemented code; do not ship the reference site's source, logos or photos.
