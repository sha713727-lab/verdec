# VORDEC — Services page | strict animated SVG contract (V3)

**V3 supersedes V2:** Preserve the locked page geometry. Replace every V2 service illustration with its new self-contained animated SVG. Whole-icon scaling or translation is no longer an acceptable substitute for internal animation.

**Scope:** `/services` main content only. One section, one headline, exactly four service cards. Preserve the existing global header, navigation, footer, layout shell, route conventions, smooth scrolling and theme modes. No extra hero, CTA band, FAQ, intro copy, breadcrumbs, filters, carousel, section numbering or decorative graphics. This is a replacement of the Services content, not a redesign of the site.

## 0. Mandatory repository preflight (blocking)

Read `rules/`, `.cursor/rules/` and applicable project instructions, global CSS, font declarations, theme tokens, header/footer, existing route tree, link component, smooth-scroll provider, and existing GSAP/ScrollTrigger setup. Record exact resolved font family names, token mappings and four destination routes before touching code. The previously established Vordec direction is Fraunces variable 560 for display, IBM Plex Mono 400/600 for existing mono roles, and the existing system sans for body; navy/lime/cream direction includes #27346B, #B4DE2C, #F8F6F0, #0F1322. These are prior design targets, not verified repository tokens. The repository is authoritative. Do not download fonts, invent theme tokens, substitute a font, hard-code preview colors over live theme tokens, create routes without checking them, or change global styling. If a required font/token/route cannot be resolved, report the exact blocker instead of silently substituting. The standalone preview uses provisional values and browser font approximations solely to demonstrate geometry and motion. Production must use the installed font assets and existing role mappings; no fallback-based design acceptance.

## 1. Reference audit and evidence boundary

Source: https://www.ikramzafar.io/services/ — live text structure verified: a four-item linked service selector inside a larger page. The attached 1440×900 screenshot is the geometry authority for the requested section. `reference/original-screenshot.webp` includes browser chrome; `reference/section-crop.webp` removes chrome and global navigation. The source screenshot is at an unknown scroll position, so its header-to-title gap does not prove initial route padding. The live source's CSS, JS, original hover sequence and timings were not accessible for interactive inspection. The hover and entrance choreography in §5 is an explicit new Vordec implementation, not a claim of recovered reference animation values. Do not imitate the source site's brand, font, personal logo, navigation or surrounding sections.

### Measured desktop baseline

Coordinates in the original screenshot (approximate; edges anti-aliased): effective page width 1426 px excluding scrollbar; section left 49 px; right edge 1377 px; heading top 171 px, heading ink bottom 252 px; card top 322 px, bottom 732 px. Card left edges 49, 384, 719, 1054; widths 323, 323, 323, 323; gaps 12 px; corner radius ~28 px; card height 410 px; inner left 28–29 px; title top 352 px; description bottom margin ~29 px; icon footprint approximately 195–208 px at the lower right and clipped by card radius. Sampled reference pixel colors: page #FFFFFF, card #F5F5F5, icon #D9D9D9. These are **reference** colors, not Vordec colors. The reference is editorial, intentionally empty in the middle, flat (no shadows or borders), with 4 equal vertical cards.

## 2. Geometry contract (CSS px)

Use a single max-width 1920 container centered in existing page shell. At 1426 CSS px viewport: padding-inline 48 px, 12 px grid gap, 323×410 px cards (±2 px), 28 px corner radius (±1 px). Grid `repeat(4,minmax(0,1fr))`. Headline `clamp(68px,7.714vw,128px)`, line-height 1.025, letter-spacing -0.055em, weight 560 (Fraunces variable where existing rules confirm); bottom margin `clamp(36px,3.225vw,54px)` (46px at 1426). Expected card top approximately 159px below heading box start. Do not add padding above the headline inside the section: section begins at the existing header content boundary; reuse existing route shell's header offset, never overlap a fixed header. If existing shell sets horizontal gutters, avoid double-padding; match effective measured gutters. Section bottom padding 96px desktop, 72px tablet, 48px mobile. Existing footer follows normally; no forced full-height vertical centering. At desktop keep heading on one line; no letter splitting or line wraps unless viewport genuinely too narrow.

Card height `clamp(330px,28.75vw,460px)`. Title 28px top and left; font size `clamp(21px,1.75vw,28px)`; line height 1.08; weight 600; letter spacing -0.035em. Existing body sans, not a new imported family. Bottom row absolute 28px left/right/bottom; description 14px / 1.45, regular, max available width; 12px gap; arrow 16×16px, never shrinks. Use flex alignment center, description may naturally wrap to two lines. No ellipsis. Middle area must remain empty. SVG art `clamp(185px,16.4vw,258px)` width, square viewBox 256×256, right -10px, bottom -3px, 3-unit primary round line stroke; secondary 1.8 and 1.1-unit details; flat tinted faces. Crop art naturally via card overflow hidden. Z-index art 0, text and arrow 2; isolation:isolate. No art masking by opaque text boxes, no drop shadows, glow, photo, gradient, border or decorative top-right icon. Arrow is bare line icon, not circular button.

### Responsive locks

| Viewport | Grid | Height | Horizontal gutter | Radius | Card inset | Icon |
|---|---|---|---|---|---|---|
| >=1024 | 4 columns | clamp(330px,28.75vw,460px) | clamp(20px,3.366vw,64px) | 28 | 28 | clamp(185px,16.4vw,258px) |
| 600–1023 | 2 columns | 360 | same clamp | 28 | 28 | 215 |
| <=599 | 1 column | 268 | 20 | 24 | 22 | 174 |

Tablet heading `clamp(60px,9vw,92px)`; mobile `clamp(44px,10.8vw,64px)`, 1.04 line-height, 28px heading-to-grid gap. Mobile card art right -6px, bottom -5px; title 23px. 12px grid gap at every size. Keep document order. 320px must have no horizontal scroll. No carousel or masonry, no forced 4 cards on narrow screens. Mobile title can wrap naturally where necessary; touch interactions must not require hover.

## 3. Content and route contract

| Order | Card title | Bottom copy | SVG | Provisional route (verify locally) |
|---|---|---|---|---|
| 1 | Flight booking | Flight reservation services | flight-booking.svg | /travel |
| 2 | Dispatch | Logistics & coordination | dispatch.svg | /dispatch |
| 3 | Web hosting | Hosting & infrastructure | web-hosting.svg | /hosting |
| 4 | Tech services | Digital & software solutions | tech-services.svg | /technology |

Heading exactly `Pick a service.`. No other content. Use existing internal link component and established destination routes, with full-card link hit targets. Do not link to reference website; do not use `#`, empty links, modals or invented destinations. Route candidates are from earlier Vordec planning and must be verified against the actual route tree. `services.json` is the supplied content map, not route authority.

## 4. Theme and SVG contract

Resolve scoped aliases `--svc-page`, `--svc-surface`, `--svc-ink`, `--svc-heading-ink`, `--svc-art-ink`, `--svc-hover`, `--svc-hover-ink`, `--svc-focus`, `--svc-display`, `--svc-body` from existing project tokens. In the supplied preview: warm cream #F8F6F0 page, neutral #EDECE7 card (derived for preview), #0F1322 primary ink, #27346B navy heading and art, #B4DE2C lime hover. SVG opacity 0.30 at rest and 0.55 hovered. Art color on hover uses hover ink. Match existing site dark theme where one exists by mapping semantic roles; do not invent or force dark theme. Check contrast >=4.5:1 for body and >=3:1 for large headings/focus indicator. IBM Plex Mono remains in existing roles; no added labels in this section. Existing brand takes precedence over illustrative preview palette. Use provided SVGs inline (or an existing SVG component) to inherit currentColor; not raster images, not `<img>` if dynamic stroke color is required, no icon font. All four animated illustrations and arrow are included; preserve their embedded `<style>` blocks, group classes, and `viewBox`. Do not flatten, rasterize, strip styles with an SVG optimizer or import as `<img>` (parent-card hover cannot cross an image boundary). If JSX transformation is required, preserve embedded CSS as a string and convert SVG attribute names correctly. The same assets open independently as SVG documents and react to direct pointer hover. arrow decorative, SVG art aria-hidden and pointer-events:none. Do not replace with emoji or stock images.

## 5. Motion contract — exact implementation values

**No idle continuous motion.** Single entrance sequence, reversible internal SVG transitions, and short repeated signal loops per active illustration. Loops are paused at rest and on pointer exit; only hovered or keyboard-focused cards can show signals. No animation runs continuously on inactive cards. Preserve existing scroll engine, no second Lenis instance, no second GSAP ticker, no new global smooth-scroll listener. CSS animation and local IntersectionObserver in the supplied preview are the canonical section-specific behavior; if the repository mandates GSAP, implement equivalent timings on the same wrapper nodes and remove the corresponding CSS/observer motion so no element has two animation owners. Do not scrub, pin, hijack scrolling or animate layout properties.

| Target | Rest/start | End | Duration | Delay | Ease |
|---|---|---|---|---|---|
| H1 reveal | opacity 0, y 18px | opacity 1, y 0 | 620ms | 0 | cubic-bezier(.22,1,.36,1) |
| Card wrapper reveal | opacity 0, y 18px | opacity 1, y 0 | 650ms | 110 + index×65ms | same |
| Hover surface | surface token | lime/active token | 320ms | 0 | same |
| Text color | ink | hover ink | 260ms | 0 | ease |
| Art root | fixed lower-right position | same fixed position | none | 0 | none |
| Art opacity | .30 | .55 | 320ms | 0 | same |
| Arrow | x0 | x5px | 360ms | 0 | same |

H1 + grid entrance starts on initial mount if already visible, otherwise once section intersects viewport with rootMargin bottom -48px, threshold 0. Reveal all four wrappers in row order; last animation ends at 955ms after trigger. Section is visible by default when JavaScript is absent. Never hide content until hydration for an already-visible route; attach the reveal animation directly when mounted. Use no artificial loading screen. `focusin` triggers reveal if armed; disconnect after trigger; cleanup on unmount/route exit. No replay when reverse scrolling; no opacity reset when leaving viewport. Hover starts immediately on fine pointer entering any part of card. Text stays anchored; card edges never move, scale or lift; neighboring cards never animate. On leave all properties return to rest with the same durations, naturally reversing from current interpolated state; rapid pointer changes must not queue animations, create timelines, or snap. Only targeted CSS transitions and the embedded SVG signal animations; no transition:all. Internal group transitions reverse from their current interpolated state, within at most 680ms on exit; secondary signal fades out within 280ms while its loop pauses. Focus-visible shows lime surface and art emphasis plus 2px outline offset 4px. Touch active gives immediate semantic color state, not a sticky simulated hover. Reduced-motion disables all internal SVG loops, transforms/entrance transitions and keeps readable focus/hover colors; content always visible. No decorative cursor tracking. No per-frame React state updates, layout reads on pointermove, blur/filter, backdrop-filter, infinite RAF, unnecessary will-change, scroll-trigger duplication or setTimeout loops.

### 5.1 Mandatory V3 internal SVG choreography

The V3 artwork is a bespoke family of dimensional, monochromatic vector illustrations rather than basic outline glyphs. The four compositions use flat tint fills, fine construction details and depth through overlapping geometry. Do not add gradients, filters, raster images or shadows. Maintain a consistent visual weight; the diagnostic motion lab intentionally renders at full contrast, but the production card artwork uses opacity .30 at rest and .55 on hover. Preserve text readability and existing card geometry. The larger lower-right artwork (185–258px desktop) is an intentional V3 change.

| Service | Artwork | Independent movement on activation |
|---|---|---|
| Flight booking | Aircraft, ticket with perforation and barcode, orbital construction lines | Aircraft +7/-12 units, rotate -5°; ticket -5/+7, rotate -3°; route dash offset -22; flowing route signal |
| Dispatch | Axonometric truck, folded route map, pin | Truck +10/-6; map -3/+5; pin -10y; wheels rotate 140°; route dash offset -28; traveling speed marks |
| Web hosting | Three detailed axonometric server trays, rack vents, status indicators, base grid | Upper tray -13y; middle +5x; lower +9y; data dash offset -22; pulsing LEDs |
| Tech services | Overlapping editor windows, brackets, processor module and circuit traces | Back window +9/-8; front -4/+2; brackets -6/+6x; slash rotates 8°; chip +6/+7; trace dash offset -24; blinking cursor |

All primary transitions: 680ms, cubic-bezier(.22,1,.36,1); signal opacity 280ms; signal keyframes 1800ms linear infinite while active only. Root stays fixed. Embed exact SVGs inline, retain embedded scoped CSS and nested groups. No idle loops running, no additional animation engine. Keyboard focus triggers same choreography, reduced motion disables internal movement. See exact SVG source for every endpoint.

## 6. DOM and integration contract

`main (existing route shell) > section[aria-labelledby] > h1 + ul[role=list] > li.service-item ×4 > a.service-card > h2 + svg.art + span.bottom(description + svg.arrow)`.

Use single H1 on page; preserve existing landmark structure without duplicate main. Full card focusable with native anchor; natural keyboard order; no nested interactive controls. Copy geometry from `preview/services.css`, scoped to section; do not import preview `:root`, body, universal selector into app. If using CSS modules, adjust selector names consistently. Copy only section markup, not standalone html/head/body. Adapt `preview/services.js` to framework lifecycle with cleanup if using native observer; avoid global document query if component ref available. Inline SVG code supplied and separate assets. Keep V3 internal CSS; do not replace it with a generic icon component or apply an additional transform to the SVG root. Do not globally alter resets, type scales, route layout or other pages. Avoid network assets. Use the project's existing internal link and prefetch policies. Validate current routes and content before release. Never implement a second header/footer or include the reference screenshot as a rendered background.

## 7. Acceptance gates — no approximation-based signoff

- Desktop 1426px screenshot: heading/card top distance ~159px (±4px), four equal cards, margins 48px ±2px, gap 12px ±1px, height 410px ±2px, radius 28px ±1px. Compare overlay against reference for geometry, not reference brand typography or color. Check 1440, 1280 and 1024 desktop too.
- 1023/768/600px two columns and 599/390/320px one column; no clipped text or page overflow. All card descriptions stay in bottom row with visible arrow. Test 200% browser zoom.
- Test hover every card individually: measured color/transform endpoints, no moving card box, no sibling movement, no lag on rapid alternating pointer enter/leave; after 680ms all primary internal group properties match original state; accents are invisible and loops paused. Check art clipping on all cards. Scroll down/up and verify no replay or layout jump.
- Verify each independent SVG group changes mid-hover and returns to its original transform or dash offset on exit. Verify the signal phase advances only on the active card and pauses on exit; verify isolated SVG hover and reduced-motion behavior. Run `qa/check_v3.py`.
- Keyboard Tab/Shift+Tab moves through four links in order, focus visibly distinguishable, Enter opens verified destination. Touch taps navigate on first tap. Reduced-motion all content visible, no transforms or entrance. JavaScript disabled still renders all links. No dead routes, no hydration errors, no console warnings, no duplicated scroll engine, no remote font downloads.
- Run existing lint/typecheck/build and responsive browser tests. Capture desktop and mobile screenshots with actual repository fonts/colors and attach them to implementation report. Profile on real target device: aim for 60fps, no recurring long tasks >50ms during hover; cannot claim universal frame rate without profiling. Do not mark integration complete if route/font/theme mapping remains unresolved.

## 8. Explicit non-goals

Do not redesign the rest of Vordec. Do not add cards, small icon chips, central illustrations, extra descriptions, section labels, taglines, border effects, gradients, animations beyond the above or a service-details accordion. Do not change geometry to fit a different design. The standalone preview is a reference implementation, not an audited live Vordec deployment; no repository was supplied.
