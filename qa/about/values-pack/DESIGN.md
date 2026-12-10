# VORDECH — Values section / SVG & motion specification

**Status:** locked implementation target · **Scope:** six values cards only · **Reference viewport:** 1432 × 699 px.

## 0. Source and verification boundary

- Live structural reference: https://mkvision.studio/over-ons/ — the six values are collaboration, efficiency, continuous improvement, quality, attention to detail and pride in work. The studio identifies GSAP and ScrollTrigger as its motion stack at https://mkvision.studio/projecten/mkvision-studio/.
- The supplied VORDECH screenshot is the controlling visual reference, NOT the Dutch copy or the original site's colors. The screenshot depicts the section's resting state. Its base colors and positions were sampled/estimated directly from the 1432 × 699 image; the illustration accent colors are intentionally revised to the green-only palette below.
- The live site's raw SVG paths, computed styles, hover keyframes and scroll timing were not accessible in this audit. All six supplied SVGs are newly constructed vectors based on the screenshot. The animation timings in this document are prescribed reconstruction targets, not extracted original values. Exact live-motion parity remains subject to a browser recording comparison. No claim of original SVG extraction or pixel-perfect verification is made.

## 1. Non-negotiable Cursor implementation instructions

Implement the supplied section, not a new interpretation. Preserve surrounding About page, heading, footer, navigation, fonts and layout. Use existing VORDECH heading/body font tokens; do not import a competing font. Do not add extra cards, buttons, labels, shadows, illustrations, gradients to light cards, emojis, generic icon libraries, Lottie or raster images. Keep exactly the six supplied custom SVGs, inline in the DOM, with their `data-part` attributes intact. Do not use `<img>` or `next/image` for interactive illustrations. No animation may change the card's width, height, radius, text position or grid gap. Do not introduce global CSS or a second scrolling engine. No hover-dependent content. No permanent looping.

## 2. Geometry lock — desktop

Screenshot coordinates are approximate, measured in CSS pixels at the reference image's scale. The grid visible bounds are x=222–1203, y=24–560. The viewport may include a scrollbar; center against the page content, not the scrollbar. Use the shared 980px maximum width, 12px gaps, three equal columns and 262px card minimum height. At 1432px viewport the nominal width is (980−24)/3 = 318.7px. The first and second card row y origins are 24 and 298. Use 12px corners, border 1px (transparent for non-outlined cards), 22px horizontal inset and 23px bottom inset. All title/description blocks align across rows. The section has 24px top inset and 81px bottom inset relative to the isolated grid view; if an existing section heading is present, preserve it and treat these insets as grid-wrapper spacing only. Do not add a second heading.

| Card | x/y in screenshot (approx.) | Surface |
|---|---|---|
| 01 | 222 / 24 | Light with thin lime outline |
| 02 | 554 / 25 | Dark with subtle bottom-right olive wash |
| 03 | 884 / 25 | Transparent / page neutral |
| 04 | 222 / 298 | Solid lime |
| 05 | 553 / 298 | Light with very soft outline |
| 06 | 884 / 298 | Dark with subtle bottom-right olive wash |

## 3. Theme lock

| Role | Color |
|---|---|
| Section canvas | `#EFEEE7` |
| Light card | `#F0EFE9` |
| Dark card / dark linework | `#0F1322` |
| Light card illustration disc | `#E5E3DD` |
| Dark card illustration disc | `#1E2331` |
| Lime card | `#9CC51C` |
| Lime card illustration disc | `#BBD764` |
| Accent on dark cards | `#9CC51C` (existing brand lime) |
| Accent on light cards | `#597700` (deep olive for contrast) |
| Light linework and dark card text | `#F5F4EF` |
| Lens / white sparkles | `#FFFFFF` |
| Thin lime outline | `#C6D77B` (approx.) |
| Subtle outline | `#E2E3C9` (approx.) |
| Dark bottom-right wash | `#263023` (approx.) |

Colors are based on screenshot samples or visual estimates, not original brand token extraction. The revised palette overrides the screenshot accent: use only lime on dark cards and deep olive on light cards. Preserve the dark card gradient as a subtle wash, not a bright glow. Accent details are decorative only. Text uses dark ink on neutral/lime and off-white on dark; test actual contrast after integration.

## 4. SVG system — mandatory

Each file in `svg/` is a complete editable vector with common `viewBox="0 0 160 140"`. Render at 160×140 CSS px on desktop. The backing disc center is (80,70) with radius 54; hence diameter 108. SVG holder is horizontally centered, top inset 26px, disc center approximately 96px below card top. The disc is opaque; outer SVG area remains transparent. Primary line width 1.05 units; emphasized check/arrow/smile 1.35–1.7 units; secondary hairlines 0.7–0.9 units. Round joins and caps. No strokes thicker than 1.7 units. Do not stretch, crop or replace the illustrations. Preserve asymmetry and fine linework. Keep art separate from the text. All illustrations are decorative and `aria-hidden`.

| File | Locked geometry and composition | Motion targets |
|---|---|---|
| `01-work-together.svg` | Two overlapping thin-stroke chat bubbles. Upper-left bubble with three deep olive dots; lower-right bubble with deep olive tick. | `primary`, `secondary`, `dots`, `check` |
| `02-smart-efficient.svg` | Thin light leaf outline, diagonal stem, lime circuit branches and nodes, lightning bolt at right. | `leaf`, `circuit`, `bolt`, individual dots |
| `03-keep-improving.svg` | Thin L-shaped axes, four ascending rounded outlined bars, deep olive rising arrow. | `axes`, `bars`, individual bars, `arrow` |
| `04-quality-counts.svg` | Shield centered on lime disc, dark tick, three white four-point sparkles outside shield. | `shield`, `check`, individual sparkles |
| `05-sharp-details.svg` | Small outlined square grid behind a white circular lens; dark diagonal handle; deep olive target and crosshair. | `grid`, `lens`, `target`, individual cells |
| `06-pride-in-work.svg` | Light circular face outline, two curved eyes, lime smile, lime sparkles and short orbit rays. | `face`, `eyes`, `smile`, `sparkles`, `rays` |

SVGs are source assets, not interchangeable placeholders. To use in React, convert SVG attribute names to JSX equivalents where necessary or import with the project's SVG component loader. Preserve the `data-*` hooks. Do not inject untrusted remote SVG content. All provided files are self-contained and require no external fonts, filters or network calls.

## 5. Copy / typography

Use the text visible in the supplied VORDECH screenshot. Do not translate or rewrite it. At reference scale: title 16px, 700 weight, line height 1.18, tracking −0.035em; description 11px, line height 1.45, tracking −0.015em, max width 205px; 9px title/body gap. Preserve existing font family. Copy block is anchored to bottom, description has 32px minimum height. If real font metrics differ, compare the screenshot before adjusting the font or container. Permit wrapping and growth at 200% zoom, never clip text.

| Title | Description |
|---|---|
| Work together | Direct communication, clear decisions and shared responsibilities. |
| Smart and efficient | Practical systems built around the needs of the work. |
| Keep improving | We review our processes and improve where it adds value. |
| Quality counts | Accuracy and reliability matter at every stage of delivery. |
| Sharp on details | From records to digital interfaces, small decisions matter. |
| Pride in our work | We care about the results and the people we work with. |

## 6. Motion lock — prescribed GSAP implementation

Use GSAP 3 with ScrollTrigger. `values-motion.js` is the executable reference module; it defines the precise target values, offsets, easing, event cleanup and reduced-motion handling. Import existing GSAP dependencies rather than loading another copy. Mount only after DOM is ready (React: useLayoutEffect/useGSAP with cleanup). All illustrations must be fully visible when JS fails or is disabled. The base SVG geometry is the resting pose. Animate local SVG transforms/opacity only. Do not use CSS transitions on the same animated SVG properties.

### Scroll entry

- Trigger: grid top reaches 85% viewport height. `once: true`; no pin, no scrub, no scroll hijack. Card order is row-major 01–06.
- From: y=22px, opacity=0. To: y=0, opacity=1. Duration 580ms each, stagger 75ms, ease `power2.out`; total 955ms. Last card begins 375ms after first. Clear temporary transform/opacity on completion. Icons stay in resting pose during card entrance. No text split or independent bounce.
- With reduced motion: skip the whole sequence, render all cards and icons immediately.

### Hover choreography (relative to pointer enter)

| Card | 0–150ms | 150–400ms | 400–700ms |
|---|---|---|---|
| All | Disc begins scale 1→1.055 around (80,70) | Disc settles by 380ms | Hold until leave |
| 01 | First bubble (-3,-4), second (+3,+3), dot wave starts at 100ms | Dot bounce stagger 55ms; check scale 1.10 starts 220ms | Dots return by 650ms |
| 02 | Leaf and circuit rotate −5° about same origin | Nodes scale 1.35; bolt nudge right 3px and dim starts 240ms | Bolt returns by 600ms |
| 03 | Bars scale vertically from their bases to 1.08, stagger 65ms from 60ms | Arrow starts at 250ms, moves (2,-3) | Final bar settles 555ms; arrow 570ms |
| 04 | Shield scales 1.035; tick begins at 140ms | Tick reaches 1.11; sparkles scale 1.23, stagger 70ms from 220ms | Last sparkle settles 640ms |
| 05 | Lens group moves (4,-4) from 40ms; grid cells dim progressively from 100ms | Target scale 1.12 starts 230ms | Lens settles 460ms; target 480ms; grid settles near 544ms |
| 06 | Face scale 1.035, eyes y=-1.5px, smile starts 120ms | Smile scales 1.12; sparkles scale 1.25, rays brighten | Final sparkle settles 680ms |

The exact implementation values in JS override rounded descriptions in the table. Ease `power2.out`. On pointer leave reverse the current timeline at 1.7× speed from the current progress; on re-entry resume forward at normal speed. Do not recreate timelines on repeated hover. Final state must return exactly to the SVG baseline. No overall card scale, tilt, shadow, color inversion, cursor follower or continuous loop. Noninteractive cards must not become keyboard tab stops. Fine-pointer hover only; mobile displays the complete static icons and scroll entry. No simulated hover on touch.

## 7. Responsive and accessibility contract

- ≥768px: three columns; 980px maximum grid width; 12px gap. On smaller desktop/tablet the grid shrinks fluidly.
- 480–767px: two equal columns, 12px gap, 20px section horizontal padding, 18px card horizontal padding. Preserve icon sizes and order.
- ≤479px: one column, max width 360px, centered; min-height 250px; 22px icon top inset. No horizontal scrolling. Mobile layout is a proposed adaptation because only desktop evidence was provided.
- At 320px and 200% zoom: allow cards to grow; maintain line wrapping, no overlaps. No inaccessible interactive affordance. Use semantic list with six list items, heading h3 and paragraph. SVGs `aria-hidden="true"` and `focusable="false"`. Scope motion with `prefers-reduced-motion`. Avoid CLS and maintain fixed artwork dimensions. No network dependency for vectors.

## 8. Implementation files and integration

- `values.css`: scoped CSS and breakpoints; integrate into existing About stylesheet without overwriting global styles.
- `values-motion.js`: ES module exporting `initVordechValues(root, gsap, ScrollTrigger)`; invoke with DOM root and imported GSAP/ScrollTrigger. Returns cleanup. Example:

```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initVordechValues } from './values-motion.js';
// On mount, with rootRef.current set:
const cleanup = initVordechValues(rootRef.current, gsap, ScrollTrigger);
// On unmount: cleanup();
```

- `preview.html`: isolated visual comparison fixture with all six SVGs already inline. Uses a system font fallback unless VORDECH font tokens are supplied. Loads GSAP via CDN only for standalone preview; production should use the host app's installed dependencies. If CDN unavailable, resting state remains visible. Serve through a local HTTP server, not file://, for module loading. This fixture is not a substitute for integrating the components into the existing website.
- `svg/`: canonical editable vectors. Use same files inline; do not replace them with library icons.

## 9. QA gate — do not mark complete until passed

- Capture desktop at 1432×699, scroll grid top to 24px; compare to provided screenshot at 100% browser zoom. Grid edges within ±4px, card width/height within ±3px, gaps within ±1px, radius within ±1px, disc center within ±3px, disc diameter within ±2px. These tolerances are targets, not measured implementation results.
- Verify card order, six exact titles and descriptions, no extra elements. Flat-color sampling should be within RGB ±4 of screenshot-derived tokens; inspect gradient wash visually. Compare outline geometry and stroke weights at 1× and 2× DPR.
- Capture each icon in rest, 150ms, 350ms, 700ms and after pointer leave. No overflow, baseline drift or card movement. Rapid enter/leave ten times; no cumulative transform, duplicate listener or stuck state. Scroll entry occurs once; revisit does not replay. Test touch and reduced motion.
- Compare desktop and mobile at 320, 390, 480, 768, 1024, 1440 and 1920 CSS pixels. Check 200% zoom, keyboard, text contrast, no overflow and no console errors. Test route unmount/remount. No card text shifts while hovering. Run performance profiling and confirm no per-frame layout reads/writes.
- For original-site motion parity, record reference and implementation at the same viewport and 60fps and compare keyframes. If reference evidence differs from the proposed timeline, revise only motion values, preserve visual layout and assets. The supplied screenshot alone cannot validate original hover/scroll timings.

**Final instruction to Cursor:** Do not refactor neighboring sections. First render the six resting SVGs exactly as supplied, compare against screenshot, then activate the supplied motion module. Report any deviations rather than improvising. Final approval requires visual review in the actual VORDECH application.
