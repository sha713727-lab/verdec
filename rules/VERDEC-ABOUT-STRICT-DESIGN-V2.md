# VERDEC / ABOUT US — LOCKED SCREENSHOT DESIGN & MOTION CONTRACT V2

**Target:** existing VERDEC About Us route only. Resolve the real route and canonical spelling from the repository (the supplied browser tabs show VORDECH; the user calls it VERDEC). Do not rename the company or routes.  
**Reference:** https://mkvision.studio/over-ons/  
**Visual authority:** the eight user-supplied screenshots in `reference/` (F01–F08).  
**Technical corroboration:** https://mkvision.studio/projecten/mkvision-studio/ — the studio documents GSAP, ScrollTrigger, scroll-responsive image motion and reduced-motion support.  
**Status:** screenshot geometry locked; exact motion timings, hover end states, responsive layout and offscreen sections require live browser comparison.  
**Priority:** P0. This is an implementation contract, not a moodboard.

## 00 — Absolute instructions to Cursor

1. Read every line of this document before writing code. Open all eight screenshots. Inspect the repository's `rules/`, `.cursor/rules/`, local fonts, design tokens, shared navigation, existing routes, asset inventory and animation infrastructure. Reuse the approved VERDEC identity. Do not import the reference's orange/navy theme, fonts, logo, client assets or copy.
2. Preserve reference layout, card topology, heading wrap, hierarchy, negative space, asymmetry, contrast roles, geometry, button construction, image proportions, motion choreography and section transitions. Adapt only brand colors, logo, approved fonts, relevant content and licensed imagery. Do not redesign or improve the layout according to personal taste.
3. This V2 overrides the previous general About design MD for the eight captured states, including any conflicting hero, values grid, benefits grid, social/gallery and work/logo layout rules. Keep existing approved material outside the captured scope. Do not insert a new testimonial, CTA, services grid or profile block inside a locked composition. The complete reference page contains other material not captured here; check section order before changing anything outside the eight states.
4. No generic template, no default shadcn cards, no blanket fade-up, no full-width hero without margins, no pill CTA, no generic equal-width four-service grid, no standard logo strip replacing the geometric slider, no artificial stats, no new fonts, no off-theme stock imagery, no unsolicited gradients in bright colors.
5. Work on actual components. Do not create a screenshot as a background, flatten text into images, implement a mock route, or simulate success with static screenshots. All text, links, buttons, animations and touch interactions must work in the real route.
6. Keep existing Home, Services, How We Work, service details, Contact and global design unchanged unless a shared primitive can be safely extended with an opt-in variant. Never duplicate fixed navigation, progress bars, cursor systems, scroll providers, GSAP contexts or menu overlays. Scope changes to the About route.
7. Match layout at desktop first, then implement responsive behavior. Do not stretch a 1440px image onto mobile. Keep normal document flow; use sticky/pinned effects only where a live capture verifies them. Never lock scrolling to reproduce a screenshot taken during normal scroll.
8. Verify visual and functional acceptance tests at the end. No claim of pixel-perfect results without real screenshots and motion recordings. If reference access fails, use these locked frames, implement proposed motion defaults and report what remains unverified.

### Evidence convention

- **LOCKED:** directly visible in a supplied frame. Coordinates are approximate readings from a screenshot, not computed CSS.
- **CORROBORATED:** public reference content/technical case study confirms it, but no exact layout or timing is inferred from HTML text.
- **DEFAULT:** explicit implementation choice for missing motion/hover/mobile evidence; tune against live recording, not arbitrary taste.
- **MEASURE:** capture actual behavior in a network-enabled browser before claiming parity. No invented exact GSAP ease, duration or trigger position is a reference fact.

## 01 — Reference frame register and coordinate system

All eight originals are 1440 × 900. The browser chrome occupies approximately y=0–88; the Windows taskbar begins at y=860; vertical scrollbar occupies x=1431–1439. **Reference web viewport is approximately 1431 × 771**, not 1440 × 900. Coordinates in the following tables are relative to the web viewport unless explicitly marked screenshot coordinates. Subtract 89 from screenshot Y. Ignore taskbar, browser menus, translation UI and status URL. The source copy in the screenshots appears machine-translated; reproduce composition, not translation errors.

| Frame | File | Locked composition | Scroll progress approximation |
|---|---|---|---|
| F01 | `reference/F01-hero.webp` | Fixed header + inset image hero | 0% |
| F02 | `reference/F02-story.webp` | Hero exit + story split + rings | 6.5% |
| F03 | `reference/F03-values.webp` | Light field, editorial heading and 3 illustrated cards | 16% |
| F04 | `reference/F04-benefits-top.webp` | Dark field, heading, 3 tall technical cards | 40% |
| F05 | `reference/F05-benefits-bottom.webp` | Continued grid: last two cards under columns 2 and 3 | 48% |
| F06 | `reference/F06-social-stats.webp` | Social heading and CTA + clipped stat strip | 56% |
| F07 | `reference/F07-gallery.webp` | Shifted stat strip + mixed-aspect photo rail | 59% |
| F08 | `reference/F08-work.webp` | Light portfolio, CTA and two-row geometric logo slider | 69% |

Progress values are inferred from the visible top line width, not page-section heights. The screenshots are non-contiguous, so do not add their viewport heights to derive page length. F04/F05 are one section; F06/F07 are one composition. Public reference text also confirms six values, a story image and a team block before the five benefits, plus reviews/contact after portfolio. These are not fully captured. If present on VERDEC, preserve their approved layout unless a separate live audit establishes the matching design; do not invent their geometry or delete them just because screenshots skip them.

## 02 — Theme token mapping (VERDEC only)

**Do not set reference orange or navy as literal production colors.** Resolve existing brand tokens by reading actual styles, theme provider, globals and rules. Use aliases scoped to the About route only. Never invent hex values to make the screenshot look closer. Sample color values from the screenshots are reference-only and are intentionally not production tokens.

| Semantic alias | Required role |
|---|---|
| `--about-accent` | Existing VERDEC primary brand action color; fills CTAs, top progress line, badges, selected words, diagram accent strokes, active shape |
| `--about-on-accent` | Existing contrast-safe CTA label/icon color |
| `--about-dark` | Existing darkest approved surface; F01/F02/F04–F07 |
| `--about-dark-raised` | Existing dark raised surface / dark card background |
| `--about-light` | Existing warm/neutral light page surface; F03/F08 |
| `--about-card-light` | Existing near-white elevated surface |
| `--about-ink` | Existing dark primary text on light surface |
| `--about-on-dark` | Existing light primary text on dark surface |
| `--about-muted-light`, `--about-muted-dark` | Approved body text with readable contrast on respective surfaces |
| `--about-line` | Subtle existing neutral/derived border |
| `--about-glow` | Existing accent mixed with transparent, never an unrelated hue |

Use `color-mix()` with fallbacks derived from the same token if needed. Accent text must meet WCAG contrast on light/dark surfaces; if primary accent fails for small text, use the existing accessible accent variant, not a new brand color. Use current local brand sans font for headings/body; preserve weight, tracking and hierarchy described below. Do not use remote Google Fonts. If a font has different metrics, adjust font-size and letter spacing within ±5% to preserve line composition, not substitute the reference font. No uppercase conversion of main headings.

## 03 — Desktop geometry and responsive scale

Base W=1431, H=771. Use fluid values with measured desktop anchors. A CSS pixel at this baseline corresponds to approximately one screenshot pixel.

| Primitive | Desktop anchor | Rule |
|---|---:|---|
| Header side inset | 44px left, 46px right | `clamp(20px, 3.1vw, 64px)` |
| Header top inset | 23px | `clamp(16px, 1.6vw, 28px)` |
| Hero outer inset | 58px | `clamp(20px, 4.05vw, 96px)` |
| Editorial inset | 80px | `clamp(24px, 5.6vw, 112px)` |
| Story inset | 149px | `clamp(24px, 10.4vw, 200px)` |
| Large card radius | 15–16px | Fixed 16px at desktop |
| Photo rail radius | 23–24px | Fixed 24px at desktop |
| CTA radius | 11–13px | 12px; not 999px |
| Values gap | 18px | 18–20px |
| Benefits gap | 20px | 20px |
| Photo rail gap | 40px | 32–40px desktop |

Heading design targets: hero 100–106px, line-height 1.00–1.04, tracking −0.055em, weight 650–750; major section h2 45–48px, line-height 1.06–1.12, tracking −0.045em; secondary h2 32–35px, line-height 1.12, tracking −0.04em; card titles 25–27px, line-height 1.17, tracking −0.035em; body 17–18px, line-height 1.52; values body 15–16px, line-height 1.55; small labels 13–14px, uppercase, bold. Use font-weight nearest supported local face. No excessive bold black body, center-aligned editorial headings or gigantic tracking.

Page spacing is deliberate: keep large empty fields between components. Section wrappers cannot impose a universal max-width or identical 80px vertical spacing; each section defines its own. No card shadows by default. Use border and surface contrast rather than material-design elevation. Dark fields run edge-to-edge, light fields run edge-to-edge, inset hero/photo frames sit above them.

## 04 — Global fixed UI (F01–F08)

### 04.1 Header

LOCKED: logo stays in the upper-left while page content passes under it. Two solid accent controls stay in the upper-right on both dark and light fields. Header has no visible full-width opaque bar, bottom border, glass panel or extra navigation links. Screenshot anchor: logo x=44, y=33, reference artwork about 70×38; preserve VERDEC logo aspect ratio; fit within approximately 90×42 without distorting brand mark. CTA group right edge x=1385, y=23, gap 8px. Use fixed position and a transparent pointer-events-none wrapper; only controls and logo accept pointer events. Keep above all section content, below opened menu overlay if menu requires it. Respect safe areas on mobile.

### 04.2 Exact CTA component — mandatory reuse

LOCKED: rectangular filled button with soft 12px corners; text left, smaller translucent circular icon container right. No outlined pill, no separate floating icon outside rectangle, no two different button families. No shadow except subtle optional depth on the floating top control.

| Instance | Reference anchor width × height | Icon |
|---|---:|---|
| Say Hi | 125 × 56 | NE arrow, 26px circle |
| Menu | 121 × 56 | two horizontal dots, 36px circle |
| Instagram | 162 × 56 | small social glyph, 36px circle |
| View projects | 190 × 57 | small sparkle/arrow glyph, 36px circle |

Use the same `AboutAction` primitive: inline-flex, align center, justify between, gap 16–20px, padding-inline 15px, min-height 56px, radius 12px, text 16px/1 medium, solid accent, contrast-safe label. Circle uses on-accent mixed to 12–18% opacity, not separate brand color. Icon 12–16px. Menu dots each 4px diameter separated by 5px. Do not substitute standard hamburger lines for the two-dot closed state. Use actual anchor for navigation, button for menu, visible keyboard focus; no nested buttons.

DEFAULT hover: over 240–320ms `power2.out`, icon translates 2–3px in its natural direction, circular tint increases modestly; label moves at most 2px; fill shifts only to existing hover token. If live reference has rolling label, mask its duplicate label in place and animate yPercent ±100; do not combine with unrelated bounce or full-button scale. Leave resets smoothly, no jump. Press scale .985 for 100ms if supported. Touch: no sticky hover. Preserve button box dimensions in all states. MEASURE actual CTA hover choreography in live browser.

Routes: Say Hi opens existing contact flow or contact page. Menu uses existing overlay, adapts closed-state trigger only where needed. Instagram links to verified company profile (if none, use actual verified social channel and label, never a dead link). Portfolio button goes to actual work/projects route, or approved existing Services route if no portfolio exists; do not invent a route. Keep width and geometry even if label differs. Use `aria-expanded`, focus restore and Escape for overlay.

### 04.3 Progress line

LOCKED: 2–3px accent line along viewport top, left origin; visibly lengthens in successive frames, no background track visible. Fixed z-index above page, noninteractive. Progress = `clamp(scrollY / (scrollHeight - innerHeight),0,1)`; update with rAF or existing ScrollTrigger. Use transform scaleX, transform-origin left center; do not animate width via layout. On reverse it shrinks, at top zero, bottom full. Respect route transition and scroll restoration. Do not confuse with loader. Reduced motion uses direct position.

### 04.4 Cursor and floating top control

LOCKED: fine outline ring around 27–32px diameter in several desktop frames. In F05 the ring appears tilted/elliptical, F07 shows rotated drag wording and F08 shows a larger dark round drag label about 114px diameter. Implement one shared custom cursor with pointer-events none, no trail, only fine-pointer hover-capable devices. Default ring: 29px, 1px contrast-safe outline, transparent interior, transform anchored at pointer. DEFAULT follow easing with rAF or gsap.quickTo, 0.15–0.22s; optional velocity elongation capped at 1.18 if confirmed. On slider region use drag cue, see Section 10. Keep native pointer on text inputs, links if custom cursor is unavailable, and all touch devices; do not globally hide cursor before initialization. On blur/leave hide.

LOCKED: floating top control near x=1358, y=699 in reference web viewport; circle ~42px, offset right ~32px, bottom ~29px, accent fill, simple white upward arrow, thin outer arc. Not visible in F01/F02, visible from F03 onward. DEFAULT reveal after scrollY > .9 viewport height, fade/translate 8px over 220ms; exact threshold MEASURE. Click scroll to top using existing smooth scroll (or native), respect reduced motion. Outer arc can reflect page progress only if live test confirms; otherwise use static accent outline offset 3px. Accessible label `Back to top`.

## 05 — F01: Inset cinematic hero

LOCKED screenshot geometry: hero x=58, y=124, w=1315, h≈647 (visible bottom aligns with viewport bottom), radius≈15. Header occupies free dark area above. Hero is NOT a full-bleed background and not a split panel. One photo fills the rounded rectangle. Image subject left and central, monitor/workspace on right, editorial photo with people at work. Dark overlay behind text; image remains recognizable in right and upper areas. Bottom-left text anchored inside frame, not outside.

| Element | Anchor relative to viewport | Specification |
|---|---|---|
| Frame | x58 y124 | width calc(100% − 2×58px), desktop height ≈647px |
| Eyebrow | x115 y461 | 14px uppercase, 0.12em tracking, accent, one line |
| H1 | x115 y490–694 | two oversized lines, 100–106px, tight tracking |
| Content inset | 57px left, 70–78px bottom | Use absolute or grid end-aligned content |

Use `min-height: clamp(500px, 84svh, 820px)` as initial desktop rule, adjust at reference viewport; use `aspect-ratio` only when not fighting the intended height. Outer hero top spacing ≈124px relative viewport. Text max width ~1060px. Do not center; no additional CTA inside hero, no feature chips, no scroll indicator inside frame unless live evidence. Emphasize the final phrase with the brand accent. Proposed copy, fit in exactly two lines at baseline: 

- Eyebrow: `FOUR DEPARTMENTS · ONE SHARED DIRECTION`
- H1 line 1: `We bring businesses`
- H1 line 2: `and possibilities together.` (emphasize `together.`)

If local font makes the second line too wide, use `and people together.` or another approved concise line; do not reduce type below reference hierarchy. Copy is editable; composition is locked. Use one semantic H1, explicit desktop line spans and natural mobile wrap.

Media: one real licensed VERDEC team/operations photo, showing people in office with a monitor displaying non-sensitive business work; no unrelated airplane stock hero, no stock handshake, no AI-looking collage. 2400×1350 or larger, WebP/AVIF, object-fit cover, position 50% 50% as starting point. Match camera composition, not the original people. Overlay initial `linear-gradient(90deg, dark 48%, dark 14%)` in opacity terms plus a bottom gradient around 45% fading upward; tune using actual image; don't crush to black. Implement with an absolute overlay separate from typography. No artificial bokeh.

DEFAULT motion: after existing loader/font readiness, hero image mask opens vertically or fades from slight scale (1.045→1) over .9–1.1s, eyebrow y=12/opacity0→0/1 .45s, two heading lines translate yPercent=105→0 inside line masks, .85s, stagger .09s, power3.out. Start text ~.15s after image. Do not replay on every scroll. Scroll image inner layer `yPercent:-3→4` across hero exit with scrub .6; outer frame moves naturally up. F02 proves header stays fixed while hero leaves viewport; it does NOT prove hero pinning. Do not pin by default. Text remains readable throughout exit. MEASURE live entrance, mask and direction; remove defaults not supported by recording.

## 06 — F02: Story split on dark atmosphere

LOCKED: hero lower edge visible at viewport y≈166 in F02. Story starts around y≈318 (152px below hero bottom). Left x149, right x736. Two-column editorial split with extensive blank area below. No visible card, border, image or CTA within this particular viewport. Reference page HTML contains a studio image after the copy; its offscreen position must be audited separately rather than assumed absent.

Left column width ~430, right ~520. Story outer inset ~149. Use grid `minmax(0,1fr) minmax(0,1fr)` with 60–80px gap and right column anchored around 51.4vw. Left small tilted accent capsule around 94×25 (shown without legible text; may be in animation), rotation −3deg, at y≈319. Use actual short label `OUR STORY` in accessible text, visually confirm whether label is revealed/hidden at this scroll phase. Do not add separate big eyebrow above it. H2 x149, y≈371, 33–35px, two tight lines. Right first paragraph y≈325, second y≈373, 18px with 27px line height, readable white/muted. Body max-width 520px. Heading left and paragraphs right, vertically aligned near top. Large bottom clearance, initial padding block 150–170px 180–220px; tune against reference after capturing unbroken scroll.

Copy proposal: `We work personally, clearly and without complexity.` Right: `Travel, logistics, hosting and technology work together under one direction.` Second paragraph: `Our teams focus on practical solutions, direct communication and dependable execution. We connect everyday operations with the digital tools that support them.` No invented years or team size.

Decor: faint concentric thin rings centered roughly x1129, y550 in F02; radius steps ~48px, four to six rings; clip to section bounds, opacity 4–9%, subtle brand-accent line, no opaque fill. Dark field has a faint broad warm/brand glow upper right, not a card gradient. Build SVG rings or CSS background, absolute pointer-events none behind content. DEFAULT parallax 16–30px maximum during scroll, scrub .8. No continuous distracting pulse. Story headline line mask and paragraph group reveal at top 85% viewport, y=20→0, opacity .15→1 over .65s, stagger .08. No pin. Keep left/right layout intact during animation.

## 07 — F03: Values on light field

LOCKED: full-width light background with faint accent haze in upper-right. Content x80 to1351 (width1271). Heading label x80 y≈114, tilted −3deg accent capsule about 211×25. H2 x80 y≈159, three lines, width≈700; selected phrase accent on line two. H2 ends y≈295. Card tops y≈368, about 70px after heading. First three cards width ~412, gap18, height384, radius16. Row is light / dark / light. No icons in a small top-left square: illustrations are large, centered in upper half. Next row starts below screenshot; public text confirms six entries total. Do not truncate to three or fabricate four services as values.

Desktop grid `repeat(3,minmax(0,1fr))`, gap18, cards min-height384, padding32. Card background light/raised-dark/light, second row accent/dark/light role order MEASURE; a thin accent surface is visible at bottom of screenshot, so use accent first card on row two as provisional, verify remaining roles. First row remains fixed. Default image/diagram area height180, width180–190 centered, top38–45px. Text x112/542/971, titles y≈608 for light cards and y≈632 for middle card (24px lower in captured state). Treat middle title offset as a measured frame state, not necessarily permanent; if live stable card alignment differs, align to live geometry. Titles 25–27px, body 15–16px, body max width350. Light body muted ink; dark body muted white. Dark card has restrained localized accent glow near bottom-right. No generic gradients inside every card.

### Exact illustration system

Use custom inline SVG, not emoji, not stock icons, not a giant 3D render. 180×180 viewBox, large pale/translucent circle behind, 1.4–1.8px strokes, clean rounded corners, sparse accent details. F03 left: two overlapping chat outlines with three accent dots and accent checkmark; center: leaf outline with small circuit paths and points, subtle lightning mark; right: simple four rising outlined columns and a rising accent arrow. Next row use matching line-art for quality, attention to detail and enthusiasm (live shapes MEASURE). Keep diagrams visually centered; no separate icon badges. Do not copy reference SVG source.

Proposed heading: `Good service feels simple,` / `works reliably, and puts people` / `first.` Highlight `puts people` or `people` on line two, fit three lines. Badge `WHAT MATTERS TO US`. Values: (1) Work together — Clear communication and shared priorities. (2) Smart and efficient — Practical processes without unnecessary complexity. (3) Keep improving — Refine our systems as needs evolve. (4) Quality matters — Careful work from planning to delivery. (5) Attention to detail — Focus on the small things that make service feel effortless. (6) Pride in our work — A thoughtful approach to every department. Copy should occupy 2–4 lines per card; do not make huge paragraphs.

DEFAULT reveal heading capsule from y=10/scale .95, line-masked h2, cards y=36/opacity0→0/1 .7s stagger .10, trigger top 85%. Diagram strokes draw using dashoffset from actual path lengths, .7–1.1s, dots scale .6→1 with stagger .07s, only once when visible. Diagram hover: repeat short accent line/dot motion, max 4px movement; no flip, zoom card or hover-to-hide body. Values are not links unless actual destinations exist. F03 is near settled state; no proof of precise SVG animation, so verify.

## 08 — F04 & F05: Dark technical benefits grid (critical)

LOCKED: dark field with large diffuse brand-accent light behind the card group, especially center/bottom in F05. Header and progress stay fixed. Left heading x80, y≈126, three lines, width≈660. Tilted accent capsule above, x80, width≈435, about 26px tall; F04 capsule overlaps h2 slightly during capture, likely a motion phase. Do not hard-code unreadable overlap as final resting position. Use capsule with −3deg rotation and 8–12px spacing in settled layout; capture live transform.

Heading proposal: `Move faster,` / `with people who understand` / `your business.` Emphasize `understand` in accent on middle line. Badge `WHY WORK WITH VERDEC?` or approved longer line with comparable visual width. H2 45–48px, same tracking as F03. Gap from h2 bottom to grid ~65–75px.

### Non-negotiable four-track asymmetrical layout

At W1431 the first three cards begin x80,403,726. Each width≈303; gaps20. The rightmost fourth column is EMPTY. F05 confirms second row starts x403 and x726, first and fourth tracks empty. Do not center all five or put the last two on left. Do not expand cards to fill the empty right side. Do not turn it into a 3-column equal full-width grid.

```css
.benefits-grid {
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:20px;
  align-items:stretch;
}
.benefit:nth-child(1){grid-column:1;grid-row:1}
.benefit:nth-child(2){grid-column:2;grid-row:1}
.benefit:nth-child(3){grid-column:3;grid-row:1}
.benefit:nth-child(4){grid-column:2;grid-row:2}
.benefit:nth-child(5){grid-column:3;grid-row:2}
```

Approx dimensions: first row card top viewport y340 in F04; row height not fully visible, use 570px as provisional matching F05 second-row height (570px from y127 to697). Row gap20. Card radius16, padding38. Keep bottom breathing room ~74px in F05 and more as required by continuous section. No horizontal carousel for this grid. DOM order remains 1–5. If copy differs, preserve height, not arbitrary masonry. Tablet switch to 2 columns with fifth card in first column, mobile stack, see Section 12.

### Five card compositions

| # | Position | Surface role | Diagram | Text baseline target |
|---|---|---|---|---|
| 1 | row1 col1 | solid accent, on-accent text | stacked layers icon; horizontal rules; two outlined mini bars; dotted crosshair | title ~220px from top |
| 2 | row1 col2 | light | message icon; rounded overlapping rectangles; accent dashed horizontal line and dot | title ~263px from top |
| 3 | row1 col3 | dark raised, hairline border | location/connection icon; branching rounded rectangles; dashed vertical and horizontal tracks | title ~235px from top |
| 4 | row2 col2 | light | code brackets icon; outlined rounded circuit paths; dashed track and accent dot | title ~220px from top |
| 5 | row2 col3 | dark raised + local accent tint | upward arrow icon; chart zig-zag and horizontals; accent dot | title ~273px from top |

Each icon is inside 46–48px translucent circular disk, 38px from top and left, glyph 18px. Full-card diagram under text, not a separated image box. Thin lines around 1px, some extend edge-to-edge and clip at radius. Dashed rules `stroke-dasharray="3 7"` (default); round rects with 20–25px radii. Keep diagrams opacity ~12–30%, accent dots stronger. Cards' top graphics occupy about first 210–265px but faint lines may continue beneath text; never sacrifice readability. Title 25–27px with tight tracking, body 17–18px/1.5, max width ~226px, left aligned. Use text offsets by card, not align every title at identical height. F05 card 4 body long; card 5 shorter. Preserve 50–80px minimum bottom clearance; tighten copy not type size.

Proposed copy: 1 `Everything under one roof` — Travel booking, dispatch, web hosting and technology come together in one business. 2 `Direct contact` — Speak to the team responsible for your service, with clear updates and practical next steps. 3 `Personal approach` — We take time to understand how your business works and what it needs. 4 `Technically strong` — We combine reliable infrastructure and practical software solutions with careful implementation. 5 `Built for growth` — Services that can adapt as your operations and priorities develop. No unverified availability or performance guarantees.

Atmosphere: dark base continuous, multiple very broad radial glows behind grid centered around 40–60% width/65% vertical section, gradient radius 550–800px, initial max accent mix 40–55% near core, edges fade into dark. F04 glow more visible low in viewport, F05 behind row gap and cards. Use one section-level gradient layer, not an orange overlay per card, no saturated accent across entire viewport. Glows never sit above text. DEFAULT scroll-linked gradient layer transform y=−80→80, opacity .5→.9→.5 across whole section, scrub .8; verify if static field already accounts for observed difference. Do not create expensive animated blur filters.

DEFAULT motion: heading reveal line masks; each row/card enters from y=44/opacity0 with stagger .10; use viewport triggers individually, no pin or forced horizontal movement. Animate diagram path dashoffset and dots only after card enters; optional slow movement of accent dot along track (4–6s, pause offscreen). Hover changes diagram stroke opacity and dot location modestly, no entire-card tilt or scale. F04/F05 show distinct graphics and relative text positions, not proof of timeline. MEASURE actual diagram behavior. Keep cards legible in reverse scroll.

## 09 — F06: Social heading and looping statistics

LOCKED: same edge-to-edge dark atmosphere; social h2 x80, y≈196, size33–35px, left aligned. CTA x1188, y≈202, w162 h56, right aligned; use exact shared CTA geometry. Heading and button on one horizontal row with no surrounding card. At baseline stats start around y≈362, ~105px below social row bottom. There is wide blank dark field below stats before gallery is revealed on further scroll. Rings center x1129, y≈387, radius spacing48, 4–6 faint rings behind track. Broad diffuse glow upper-left, dark rest.

Stats viewport is full-width, not constrained to x80–1351. Track clips edges. F06 visible labels x72,426,773,1068 with numbers x72,426,773,1068; F07 same sequence visibly shifted left. Values are separated by thin short vertical rules, not cards or a single four-column fixed grid. Label is small rotated accent capsule, height23–25, text uppercase 13px white/on-accent, padding 10px 12px, rotate −2.5deg. Numeric type white, 62–66px, line-height1, tight tracking, weight650–750. Label-to-number gap~18px. Item widths depend on label, initial min-width 300–350px; padding-inline60–72px, separator height78–85px; no extra descriptions under numbers.

VERDEC data rule: use verified project facts only. Known four departments is safe. Do not reuse reference 17 projects or 24/7 monitoring unless verified in repo. Proposed stat records: `4 / DEPARTMENTS`, `1 / SHARED BUSINESS GROUP` (verify brand organization), `04 / SERVICE AREAS` (if necessary but avoid duplication), other confirmed metrics from approved data. If only four departments are confirmed, use approved factual text/numeric designations such as `01 / TRAVEL`, `02 / DISPATCH`, `03 / WEB HOSTING`, `04 / TECHNOLOGY` explicitly as department indices, not fabricated metrics. Maintain four items and repeat them visually; do not invent client counts. Content choice recorded in implementation report.

### Loop requirements

F06/F07 confirm shifted order and repeated items at edges; exact autoplay vs scroll-driven vs drag is not established by still frames. Implement seamless horizontal loop as DEFAULT, then compare live. Use two identical groups, `aria-hidden=true` for visual clones, no cloned interactive tab stops. Compute actual group width after fonts load and on resize, animate x in `[−groupWidth,0]` at constant 32–45px/s, ease none. No visible snap when wrapping. Direction left initially; if live direction responds to scroll, update velocity/direction via ScrollTrigger without discontinuity. Pause when offscreen, tab hidden, reduced motion, and during user drag if enabled. No count-up unless live evidence: numerals remain stable while rail moves. Provide accessible pause/resume control where persistent autoplay requires it, minimally styled, or stop within 5s unless user starts it; do not compromise accessibility for parity. On reduced motion display a horizontally scrollable static list. No use of CSS marquee tag.

Social copy: `Follow our latest work` + verified Instagram/social link. Do not introduce fake profiles. Full section stays dark into gallery; no white divider, no border, no separate background card.

## 10 — F07: Full-bleed draggable photo rail

LOCKED: stats remain above and partly shift. Gallery x0 to viewport width, starts y≈289; equal-height image cards ~340px, radius24, gap40. F07 shows x42–297 (255px portrait), x337–791 (454px landscape), x831–1341 (510px landscape) and partial next x1381. Prior edge can also be clipped. Maintain mixed image widths, same height, not a 3-column grid or uniform 16:9 carousel. No visible captions or nav arrows on each image; no gradient overlay unless needed for image quality; no reference watermark. Track floats on dark field with ~140px space beneath in F07. Gallery is part of social/stat area, not standalone light section.

Use actual image types and sequence: portrait (3:4, 255×340), landscape (4:3, 453×340), wider (3:2, 510×340), workspace/environment image (4:3 or 3:2), other mixed media. At baseline `--rail-h:340px`, `width:calc(var(--rail-h) * aspect-ratio)`; each image fills its frame with object-fit cover and per-image object-position. Never distort. Preserve variable aspect and partial-edge peeks at every desktop width. No mandatory white margins. Image motion confined to clipped track.

Asset direction: 7 original/licensed images suggested — monochrome professional portrait, realistic dispatch/logistics operations, second monochrome team portrait, warm office scene, travel planning, infrastructure/server work, engineering workstation. The reference mixes grayscale portrait and vivid action imagery; adapt to all four VERDEC services without portraying stock models as actual employees. Use real company images where available. Output WebP/AVIF 2× actual rendered dimensions or greater; no stretched low-res placeholders.

LOCKED: cursor in F07 shows rotated `DRAG THE SLIDER` cue; exact hover/pointer transition is unobserved. F08 shows large circular drag indicator. Use a single slider cursor variant; F07 compact outline/rotated label and F08 dark 114px disc can be separate contexts or transition phases, verify live. Text `DRAG THE SLIDER` uppercase 10–12px, two lines, rotate ~45deg; center pointer; pointer-events none. On slider enter transition ring to drag cue over .25s; while dragging scale .88, optional rotate based on velocity capped 15deg; leave restore normal ring. Do not display on touch.

DEFAULT behavior: horizontal pointer drag with momentum; use existing GSAP Draggable if licensed/installed, otherwise pointer events + requestAnimationFrame. Lock axis only after threshold 6px and horizontal intent, preserve vertical page scroll via `touch-action:pan-y`. Cursor grab/grabbing. Translate from pointer delta, clamp velocity, decay with ease over .5–.8s, seamless wrap only if live gallery loops; otherwise clamp endpoints. Do not hijack wheel or force document horizontal scrolling. If live gallery auto-moves, implement low-speed loop with pause-on-hover/drag and visibility gating, keep user control. No drag-to-click accidental activation: threshold >6px suppress click. Links remain keyboard accessible, arrow keys scroll rail, focus reveals item, aria label `Explore our work images`. Reduced motion static horizontally scrollable with no inertia.

DEFAULT image motion: internal parallax up to 3% on horizontal movement, hover scale 1.025 inside frame over .5s if live confirms, no card lift or border. MEASURE exact gallery direction, autoplay, drag bounds and cursor style. Do not confuse stat loop with photo loop; independent tracks unless reference live proves synchronized.

## 11 — F08: Light portfolio with geometric two-row slider

LOCKED: hard/clean surface change to light neutral field, slight broad brand tint upper-right. Fixed header stays same accent. At F08 badge x80 y≈54, h2 x80 y≈85, two lines ~34px: first dark, second accent. CTA x1161 y112 w190 h57, same component. Do not center heading or create a giant projects h2. Badge is tilted accent pill. Note header logo overlaps badge in this captured scroll phase because it is fixed; do not place heading permanently under header in document layout. Target top spacing for section ~96–130px (MEASURE entry), then heading/CTA, then logo grid/rail.

Logo field first row centers x184,449,715,981,1246. Second row same centers. Top row center y≈343, second y≈609. Horizontal pitch≈265px, vertical pitch≈265px. Visible top row shapes from x85 to1346. Each shape about 200×200 outer bounding square (diamonds ~212px). Two rows, five visible positions at desktop, ample whitespace. No logos in conventional rounded cards, no all-circle grid, no 5-column sponsor strip. Shapes are independent geometric surfaces, no shadows. The reference shows a drag cursor on a hovered shape; slider region must support real movement, not fake cursor on static grid.

| Slot | Row 1 shape | Row 2 shape |
|---|---|---|
| 1 | circle 200×200 | pentagon ~200×200 |
| 2 | square 178×178 | circle 200×200 |
| 3 | hexagon ~185×207, accent in F08 hover state | square 178×178 |
| 4 | diamond ~212×212 | hexagon ~178×200 |
| 5 | circle 200×200 | diamond ~212×212 |

Use an outer slot 265×265 desktop, centered shape. CSS circle radius50%; square no radius; hexagon polygon `50% 0,100% 22%,100% 78%,50% 100%,0 78%,0 22%`; pentagon `50% 0,100% 35%,81% 95%,19% 95%,0 35%`; diamond `50% 0,100% 50%,50% 100%,0 50%`. Clip only background shape, keep logo readable and unrotated; if using rotated square, counter-rotate contents. Light card surface near white. Logo artwork centered, typically 95–120px width, max-height90px; scale per brand optical size, preserve transparent SVG/PNG. No borders, no drop shadows, no captions unless live shows them.

Hover state visible F08: hexagon is accent fill with contrasting logo; large dark drag-disc cursor overlays. It may be active/hover state; do not permanently set third logo accent unless live proves. DEFAULT shape background transitions light→accent in .28s, logo swaps to approved high-contrast variant without distortion, fallback use intact original on a small transparent/neutral treatment if no approved reversed logo exists. Never recolor client logo arbitrarily. No rotating shapes or morphing between polygons unless measured. Keyboard focus applies same contrast-safe state; touch taps work as normal links. Drag takes precedence over navigation after threshold.

Desktop structure: two rows grouped by columns (so drag preserves exact row topology). Track centered at rest with first center ~184px; implement horizontal scroll/drag using same rail engine as F07 but independent instance. At initial state, visible first five columns with no additional inner wrapper border. If reference loops, clone groups with accessible unique originals. If it snaps, derive snap distance from measured pitch; otherwise free drag. No arbitrary autoplay for this logo rail without live evidence. Responsive: two rows remain two rows, fewer visible columns; maintain shape sequence. Do not convert to a single row. Use real hrefs only when approved work exists; otherwise show valid internal project/service links. All logos must be VERDEC-owned/authorized or real verified client assets. If insufficient logos, use approved internal department/project wordmarks or explicitly labeled department icon tiles (not fabricated clients); maintain 10 visual slots via legitimate repeats with hidden duplicate semantics. Do not invent partner status.

Suggested copy `Work we` / `stand behind`, badge `YOU ARE IN GOOD COMPANY` only if genuine portfolio exists; otherwise `OUR WORK`. CTA `View projects` or approved existing route label. Preserve two-line arrangement and accent second line.

## 12 — Responsive contract (provisional until reference mobile capture)

Only desktop was supplied. These responsive rules preserve the composition rather than claiming unseen reference measurements. Capture 1920×1080, 1431×771 (exact screenshot baseline), 1280×720, 1024×768, 768×1024, 390×844 and 320×740 CSS viewports; browser zoom 100%, DPR1 for comparisons. Test actual mobile touch and dynamic viewport height.

| Element | ≥1200px | 768–1199px | <768px |
|---|---|---|---|
| Fixed header | as F01 | logo + two CTAs, reduce insets | x16–20, top16, logo fits, CTA h44–48; preserve two-dot menu |
| Hero | inset58 at baseline | inset 32–48, h1 clamp 60–90 | inset16–20, top88–100, height 68–78svh, h1 clamp 38–56, bottom inset24 |
| Story | two columns | two columns if copy fits | stacked left-aligned, label/h2 then copy, gap24, block padding70–95 |
| Values | 3 columns | 2 columns | 1 column, card padding24, min-height330, illustrations 150–170 |
| Benefits | 4 tracks, 3+2 | 2 tracks, normal DOM order | 1 track, cards 430–500 high, text starts 175–220 |
| Social | split row | split row if fits | heading above CTA, gap20, left aligned |
| Stats | full-width loop | full-width loop | label 11–12, numeral 48–54, item min-width240 |
| Photo rail | h340, gap40 | h280–320, gap24–32 | h220–250, gap16–20, partial next item visible |
| Work heading | split row | split row if fits | badge, heading, CTA stacked, retain two lines |
| Logo slider | two rows, 265 pitch | two rows, 210 pitch | two rows, 156–175 pitch, shapes 112–136 |

At mobile preserve brand contrast roles, fixed top progress, rounded inset hero, separate icon circle on CTA, tilted capsules, dark/light fields and asymmetry where width permits. Do not shrink desktop screenshots. Prevent overflow at document level but retain actual horizontal scroll containers. Focus visible, links/touch targets at least44px. Reduce graphic complexity on low-power devices, not core composition. No hover-only content. `prefers-reduced-motion` removes auto-moving rail, parallax, line masking and cursor follow; render all content immediately, enable native scrolling/drag alternatives. Do not force landscape on mobile.

## 13 — Animation system and implementation handoff

### 13.1 Timeline ledger (DEFAULT values pending live verification)

| ID | Trigger | Target, initial → final | Time / ease | Reverse policy |
|---|---|---|---|---|
| M01 | route entry, fonts ready | hero media mask or scale1.045→1 | .95s power3.out | once per route |
| M02 | hero entrance | eyebrow y12/opacity0→rest | .45s power2.out | once |
| M03 | hero entrance | heading lines yPercent105→0 | .85s power3.out, stagger .09 | once |
| M04 | hero exit | inner image yPercent−3→4 | scrub .6 | reversible |
| M05 | story top 85% | headline lines and copy y20→0, opacity .15→1 | .65s power3.out | once; no disappearance |
| M06 | story range | ring/glow position ±16–30px | scrub .8 | reversible |
| M07 | values heading top 85% | capsule y10/scale .95, heading masks→rest | .55/.75s | once |
| M08 | each values row top 85% | cards y36/opacity0→rest | .7s power3.out stagger .1 | once |
| M09 | values visible | SVG stroke dashoffset→0, dots .6→1 | .7–1.1s | once / limited hover replay |
| M10 | benefits heading enters | tilted label and line masks→rest | .65–.85s | once |
| M11 | benefits card enters | y44/opacity0→rest | .7s stagger .1 | once |
| M12 | diagram enters | strokes/dots animate | .8–1.1s | once / pause loops offscreen |
| M13 | benefits scroll range | section glow y−80→80 | scrub .8 | reversible |
| M14 | social row enters | headline and CTA y18/opacity0→rest | .55s stagger .08 | once |
| M15 | stat rail visible | x offset continuous group-width loop | 32–45px/s linear | direction measured; pause offscreen |
| M16 | gallery drag | track translation, then inertia | .5–.8s decay | user-controlled |
| M17 | gallery card hover | inner image scale1→1.025 | .5s power2.out | leave resets |
| M18 | work heading enters | capsule and lines reveal | .65s | once |
| M19 | logo hover/focus | shape fill and approved logo variant | .28s power2.out | reversible |
| M20 | logo slider drag | two-row track translates | .5–.8s decay | user-controlled |
| M21 | CTA hover | circle tint and glyph translate | .24–.32s power2.out | reversible |
| M22 | pointer moves | cursor ring follows, drag mode changes | .15–.25s | reversible |
| M23 | document scroll | progress bar scaleX 0→1 | rAF/direct | fully reversible |
| M24 | scroll threshold | top button y8/opacity0→rest | .22s | reversible |
| M25 | section boundary | dark/light field change | natural section flow | reversible |

Avoid animation accumulation. Do not apply all animations simultaneously or stagger whole sections so they remain blank during fast scroll. On page restore/deep-link, render section final state. The dark-to-light transitions are visible as different surfaces, not proof of animated global body colors: implement natural section backgrounds first; only add a global interpolated color change if measured. Native `::selection` should use existing VERDEC accent/on-accent; the screenshots do not show selected text, so no invented animated selection overlay. Keep sitewide selection behavior unchanged unless existing approved rules require it.

### 13.2 Suggested component boundaries (adapt to existing stack)

```text
AboutPage
  ExistingGlobalHeader (About CTA variant if necessary)
  AboutScrollProgress (reuse existing if present)
  AboutHero
  AboutStory
  Existing / audited story-image and other content if applicable
  AboutValues (six ValueCard + inline SVG illustrations)
  Existing / audited team section if applicable
  AboutBenefits (five BenefitCard + SVG blueprint patterns)
  AboutSocialWork
    AboutSocialHeader
    StatsRail
    PhotoDragRail
  AboutPortfolio
    AboutWorkHeader
    GeometricLogoDragRail (two rows)
  Existing / audited subsequent reviews and contact
  ExistingGlobalFooter
  ExistingCursor / AboutCursorVariant
  ExistingBackToTop / AboutBackToTopVariant
```

Shared primitives `AboutAction`, `TiltedLabel`, `LineReveal`, `Atmosphere`, `DragRail`, `ValueIllustration`, `BenefitBlueprint`. Use CSS variables, a shared data array per section, and actual Next.js/React/Vue components appropriate to repo. Don't convert entire app framework or add a second animation library. Use GSAP/ScrollTrigger already installed; if not, install only if dependency approval and project conventions allow. Use `gsap.context()` scoped to the root and `matchMedia()`; register plugins once. `useLayoutEffect` only client side; do not crash SSR. Clean up local timelines, observers, event listeners, resize handlers and rAF on unmount; do not globally kill other routes' triggers. Refresh after fonts and image dimensions settle, not on every scroll. Use passive scroll listeners; `transform` and `opacity` over layout properties. Avoid scroll providers fighting native scroll. Keep z-order documented: atmospheres0, content1, header fixed, progress, top control, cursor (pointer-events none), modal accessible with focus trap and appropriate layering.

## 14 — Asset manifest and rules

No asset generation is implied by this MD. Inventory existing assets first. Use verified company photos or license-compatible images; never reuse MK Vision portraits, portfolio logos or source artwork. Do not copy private customer information visible on monitors. If missing, report asset paths and provide labeled temporary assets from approved existing library; do not ship broken URLs.

| Role | Suggested local path (adapt convention) | Source minimum | Render |
|---|---|---|---|
| Hero | `about/hero-team.webp` | 2400×1350 | 1315×647 crop |
| Gallery portrait 1 | `about/gallery-portrait-01.webp` | 1200×1600 | 255×340 |
| Dispatch operation | `about/gallery-dispatch.webp` | 1600×1200 | 454×340 |
| Gallery portrait 2 | `about/gallery-portrait-02.webp` | 1800×1200 | 510×340 |
| Team workspace | `about/gallery-office.webp` | 1600×1200 | mixed |
| Travel planning | `about/gallery-travel.webp` | 1800×1200 | mixed |
| Infrastructure | `about/gallery-hosting.webp` | 1600×1200 | mixed |
| Technology | `about/gallery-tech.webp` | 1600×1200 | mixed |
| Value icons | inline authored SVG ×6 | viewBox 180×180 | ~180×180 |
| Benefits diagrams | inline authored SVG ×5 | viewBox matching card | full card |
| Logo tiles | authorized SVG/PNG transparent | vector or 512px+ | ~95–120px |

Optimize hero eager/high fetch priority; remaining images lazy load when near viewport; explicit intrinsic widths/heights; avoid layout shift. Responsive srcset/sizes when supported. Do not give all images identical crop. Hero budget target 300–500KB desktop, gallery each 100–250KB if visual quality permits; not a hard compression mandate. Keep screenshots in audit/reference folder, not public production assets. Alt text describes actual image; decorative SVG/rings aria-hidden.

## 15 — Live comparison procedure (mandatory before claiming finished)

1. Open the public reference and current local About route in Chrome/Playwright at CSS viewport1431×771, zoom100%, settled fonts. Compare the eight matching compositions using scroll positions and anchor elements, not raw page progress when copy changes page length. Do not add browser chrome to target capture. Crop source screenshots to `(0,89,1431,860)` for analysis. Preserve originals.
2. Capture page load, full scroll down/up at slow and fast speeds, direction reversal, hover enter/leave on each CTA/card/shape, slider drag in both directions and release, touch swipe, header menu open/back/close, back-to-top, text selection and reduced motion. Record at 60fps if possible. Inspect public computed geometry, transform, clip, backgrounds, scroll position and timing. No need to copy reference source JS. Use reference observations to replace DEFAULT timing values; record exact differences.
3. Match screenshot structural anchors: use bounding boxes from target and compare measured frame geometry (±8px outer margins; ±12px card widths/heights, gaps ±4px; heading line count exact; CTA height ±2px/radius ±2px; photo rail height ±8px). Logo/client artwork and theme colors deliberately differ, so raw pixel percentage is not a valid acceptance metric. Compare mask geometry, neutral/accent roles, spacing and typography separately.
4. Confirm missing reference regions (story image, values second row, team, subsequent reviews/contact) only if modifying them. Do not use this screenshot subset to claim an exhaustive full-page recreation.
5. Store target screenshots and comparison report under `.design-audit/verdec-about/`, local/private. Include per-frame scrollY, viewport, observed state, deviations and corrected values. Run project build, lint and tests. Test normal scroll and touch on at least one mobile browser. Check console for errors and duplicate triggers. Confirm page does not show horizontal document overflow or layout shifts. Check keyboard and reduced-motion behavior.

### Acceptance matrix — every row required

| ID | Check | Pass condition |
|---|---|---|
| A01 | Theme | All production fills and type derive from VERDEC existing tokens/font files; no MK brand colors/assets |
| A02 | Header | Fixed logo and two compact right controls with distinct inner circular glyphs; no opaque nav bar |
| A03 | Progress | Top thin line proportional, reversible, reaches 100%, resets on route/top |
| A04 | Hero | Inset radius frame, correct media crop, two-line heading at desktop, highlighted last phrase, no extra hero CTA |
| A05 | Story | Asymmetric left/right editorial split, correct negative space, faint rings |
| A06 | Values | Six entries, first row light/dark/light, 3 columns, illustrated rather than generic icon cards |
| A07 | Benefits | Exactly 5 tall cards in 4-track pattern: 1/2/3 then empty/4/5/empty; correct colors, diagram layers and title offsets |
| A08 | Atmosphere | Dark field with broad localized accent glow and faint rings; no neon/shadow overload |
| A09 | Social | Heading left, CTA right, same button family and correct icon disc |
| A10 | Stats | Four legitimate items, clipped/repeated rail, separators, rotated labels, large numbers; no fabricated statistics |
| A11 | Gallery | Mixed portrait/landscape aspect ratios, h340 desktop, partial edge peeks, functional drag and touch |
| A12 | Portfolio | Light field, two-line heading, CTA right, two rows of mixed geometric logo shapes, drag and hover functional |
| A13 | Cursor | Fine ring and appropriate drag cue, no overlay blocks events; touch/reduced motion handled |
| A14 | Top control | Round accent button and upward arrow at correct right/bottom position, working scroll-to-top |
| A15 | Motion | No generic blanket animation, no jumping, no accidental pin, reverse scroll stable; live timings measured or marked provisional |
| A16 | Responsive | No page-level horizontal overflow at 320–1920; intentional rails scroll only within regions |
| A17 | Accessibility | Semantic headings, focus, accessible navigation, actual links, motion preferences, no hover-only content |
| A18 | Integration | Actual route, no duplicate header/provider, no regressions other pages, no new unsupported claims |
| A19 | Build | Production build succeeds, zero introduced errors, no leaking ScrollTriggers/listeners |
| A20 | Evidence | Eight matched screenshots, motion/hover recording if possible, explicit blocked items and deviations |

## 16 — Required final developer report

Return actual files changed and real route. State which existing tokens/font names mapped into About aliases; which content/asset decisions were made; which reference motion parameters were measured and which remain defaults; screenshot comparison status F01–F08; build and test results; unresolved blockers. Never use `done`, `exact clone`, or `pixel perfect` when live comparison is missing. If an asset/route is unavailable, report it instead of silently inventing content. Do not change the locked layout to hide failures.

**Final command to implementation agent:** Implement the eight screenshot states from this contract, using existing VERDEC branding. No creative deviation in CTA geometry, section layout, cards, sliders, header, progress bar or visual hierarchy. The screenshots are the visual authority and the live reference is the behavior authority. Existing brand and accessibility constraints are non-negotiable. Preserve the rest of the site. Verify all 20 acceptance checks.
