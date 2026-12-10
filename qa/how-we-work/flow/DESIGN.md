# VORDECH — HOW WE WORK / SECTION 01
## STRICT IMPLEMENTATION CONTRACT — CONNECTED WORKFLOW + SCROLL-DRIVEN PROCESS

**Status:** mandatory implementation specification, not a moodboard or loose prompt.
**Target:** the FIRST content section on the existing VORDECH How We Work page, immediately after the existing site header.
**Reference:** https://www.fruitful.com/ — the four connected feature cards and the immediately following sticky four-step process, not the remainder of the homepage.
**Evidence:** five supplied 1440 × 900 screenshots (`image(4).webp` through `image(8).webp`), plus the public page's section hierarchy verified on 2026-12-04.

### Audit confidence and boundaries

The desktop geometry, visible layer order, branch/merge design, four-card arrangement, marker alignment and sticky behavior are based on the supplied screenshots. Coordinates below are measured/estimated from those screenshots; browser content begins at screen y≈89 and ends at y≈860, so the actual reference viewport is approximately 1440 × 771 CSS px if browser zoom is 100%. Use viewport coordinates, not screenshot chrome, in tests. The public HTML text confirms the reference's four feature cards followed by four steps. The live page's computed styles, JavaScript, exact easing, hover states, and real-time motion could not be inspected in a running browser here; direct source retrieval was unavailable. Motion rules below are a precise reconstruction to implement and verify, not a claim to have extracted Fruitful's original animation code. Mobile geometry is an explicitly designed adaptation, not a verified reference mobile audit. The VORDECH repository and its rules folder were not supplied; resolve its actual fonts, tokens and routes locally before implementation. Do not claim pixel-identical or motion-identical until screenshot and playback tests pass.

---

## 00 — Non-negotiable instructions for Cursor / implementation agent

1. Read the repository's `rules/` folder, `.cursor/rules/` if present, project instructions, global styles, theme token definitions, font declarations, existing layout and How We Work route BEFORE editing code. Existing project rules determine fonts, theme and code conventions. This document controls section-specific geometry and behavior. Record the actual files and semantic tokens resolved. Do not invent a typeface, brand color, contact route or alternate brand identity.
2. Implement the entire sequence as one first section (`HowWeWorkFlowSection` or project-equivalent): heading → start node → symmetric split → four feature cards → symmetric merge → central progress rail → four process cards + sticky CTA → natural release.
3. Replace/move only the existing first-section placement as required. Preserve other approved sections, site navigation, footer, global theme and routes. If the previously approved interactive tile section exists, keep it below this new opening section; never merge its cursor-disappearing tile interaction into this component.
4. Do not add a separate hero, eyebrow, breadcrumb, badge, stats bar, giant headline, section background blob, or another intro before this sequence. The centered opening heading IS the hero of this page.
5. Use original VORDECH artwork and copy. Do not import Fruitful logos, financial screenshots, brand colors or proprietary illustrations. Match the composition and behavior, not the reference company's identity.
6. No placeholder rectangles, stock icon grids, random gradients, broken image fallbacks, static ribbon substituted for the scroll rail, fake connector dashes, full-page screenshot as background, or desktop-only implementation. Do not ship an unfinished card or animation.
7. The ribbon is an actual precisely aligned SVG/DOM path. The process is native scrolling with a sticky left column; do not turn it into a slideshow, accordion, carousel, scroll hijack or full-screen pinned animation.
8. Prefer native sticky and one motion controller. If GSAP/ScrollTrigger is already used, integrate with the existing setup; do not introduce a second smooth-scrolling library. If the project does not use GSAP, the requestAnimationFrame algorithm in this document is the canonical implementation. Do not run both controllers.
9. Do not create a new global design system or hardcode reference green. If a required asset or theme mapping is unresolved, report it and finish the actual asset/token mapping before signoff. Never silently substitute a generic design.
10. Implement, run locally, verify the screenshot checkpoints, record motion, fix deviations, then report. Do not stop after describing what you intend to build.

## 01 — Reference audit: exact visual hierarchy

All horizontal positions are approximate screenshot coordinates at width 1440. Y values in this table are raw screenshot screen coordinates unless noted; subtract 89 to get reference viewport coordinates.

| Screenshot | Visible evidence | Implementation lock |
|---|---|---|
| 04 | Centered 2-line heading at x≈548–892, y≈194–269; start dot at (720,317); split horizontal at y≈366; two cards x≈199–709 and 733–1241; card top y≈424 | Heading centered; symmetric split; card centers x≈454 and 987; 24px column gutter. |
| 05 | Upper cards end y≈217; lower cards top y≈241 and bottom y≈720; lower art inset to x≈208–700 and 741–1233 | 2×2 equal-width card grid; 24px row gutter; vertical ribbon exposed in the gutter. Upper and lower cards stay fixed in normal layout. |
| 06 | Lower cards end y≈209; merge curves at y≈288; center line ends y≈396; first process card top y≈437; left heading top y≈442; first marker at (720,594) | Merge funnels back to center; 80px from grid bottom to merge horizontal; then 108px center stem; 41px gap to process start; no independent divider. |
| 07 | Left title at y≈175; CTA y≈337; process cards scroll on right; first marker y≈186 and second y≈546; progress line ends y≈400 | Native sticky left block at ~86px viewport offset; markers stay attached to card centers; rail draws with scroll; not a moving dot alone. |
| 08 | Left heading and CTA unchanged in viewport; right step 03 and 04 visible; marker 03 y≈294, marker 04 y≈641; line ends y≈407 | Sticky block remains stationary as right cards pass. Future numbered markers are visible even before rail reaches them. Rail end remains near 40–41% of viewport height while progressing. |

Important: The reference has no dark/gray full-length inactive timeline track visible in these screenshots. The visible line is the active ribbon, with rounded cap. Do not add a permanently visible background rail. The marker discs are already present farther down the timeline. The active line stops between markers while scrolling and joins the next marker naturally.

## 02 — Desktop spatial system (1440 × 771 viewport baseline)

Use a centered content wrapper, width `min(1040px, calc(100% - 2 * var(--section-gutter)))`. At 1440, actual outer width ≈1040, left 200, right 1240, midpoint 720. Section gutter is 48px desktop minimum, 24px tablet and 20px mobile. Do not use a wider 1200–1320px card container on this viewport.

| Element | Locked desktop target |
|---|---:|
| Content width | 1040px |
| Intro heading max width | 460px |
| Intro heading font size / line height | 40px / 44px (project heading family and nearest equivalent weight 500–600) |
| Opening heading top | ~104px viewport y at 1440 × 771 with reference-like header; integrate actual VORDECH header without double spacing |
| Heading bottom → dot center | 47–48px |
| Start node diameter | 20px |
| Dot center → feature card top | 107px |
| Feature card columns | 508px + 24px + 508px |
| Feature card row gap | 24px |
| Feature card min height | 480px at baseline; two rows same height |
| Feature card radius | 32px |
| Art inset | 8px top/left/right |
| Art size | ~492 × 324px including lower fade |
| Feature card title | 28px / 34px |
| Feature body | 16px / 22px; centered, readable |
| Feature card text padding | 30–32px horizontal; 32–36px bottom |
| Grid bottom → merge horizontal | 78–80px |
| Merge horizontal → end of stem | 106–108px |
| Stem end → process cards top | 40–42px |
| Process grid | left 454px / middle 132px / right 454px |
| Process column x | left 200; rail 720; right 786 |
| Process card gap | 32px |
| Process card radius | 20px |
| Process card padding | 32px |
| Process art size | 244 × 120px max, left aligned |
| Process title/body | 24px / 29px; 18px / 25px |
| Process card min height | 314px (auto grows for copy; second may be ~338px) |
| Rail stroke | 6px, round cap and join |
| Marker diameter | 34px |
| Marker label | 14px / 1, medium, tabular numerals |
| Sticky heading | 40px / 44–45px |
| Sticky CTA | ~188 × 50px; radius 20px or matching VORDECH CTA token; spacing 34–36px |
| Sticky top | 86px relative to viewport at reference; adjust only to clear actual site header |
| Section bottom breathing room | 96–120px |

Feature cards must align exactly at top and bottom of each row. Let content grow equally by grid row if a locked font requires it; never clip text. The text/CTA block on the left and first process card start on the same horizontal top line, within 5px.

### 02.1 — Required layout diagram (not artwork)

```text
                         HOW WE WORK HEADLINE
                                  ●
                                  │
                    ╭─────────────┴─────────────╮
                    │                           │
         ╭────────────────────╮     ╭────────────────────╮
         │  FEATURE ART 01    │     │  FEATURE ART 02    │
         │  title / body      │     │  title / body      │
         ╰────────────────────╯     ╰────────────────────╯
                    │                           │
         ╭────────────────────╮     ╭────────────────────╮
         │  FEATURE ART 03    │     │  FEATURE ART 04    │
         │  title / body      │     │  title / body      │
         ╰────────────────────╯     ╰────────────────────╯
                    │                           │
                    ╰─────────────┬─────────────╯
                                  │
                                  │
       STICKY TEXT                │      ╭──────────────────╮
       Primary heading           01      │ Discover         │
       Muted supporting text      │      ╰──────────────────╯
       [ CTA ]                   │      ╭──────────────────╮
                                 02      │ Plan             │
                                  │      ╰──────────────────╯
                                  │      ╭──────────────────╮
                                 03      │ Execute          │
                                  │      ╰──────────────────╯
                                  │      ╭──────────────────╮
                                 04      │ Optimize         │
                                         ╰──────────────────╯
```

## 03 — Theme and typography contract

The section must visually belong to VORDECH, including any supported dark mode. The geometry remains fixed even if theme colors differ from Fruitful.

Create local semantic aliases mapped to EXISTING project values (names below are local aliases, not assumed global token names):

```css
/* Map every alias to the actual existing theme token in the repo. */
/* --ww-bg: page background; --ww-surface: elevated card surface;
   --ww-text: primary text; --ww-muted: secondary readable text;
   --ww-accent: brand connector/accent; --ww-on-accent: contrasting text;
   --ww-border: subtle existing border; --ww-shadow: existing soft shadow;
   --ww-art-bg: theme-derived tinted illustration background;
   --ww-art-secondary / --ww-art-tertiary: existing companion accents;
   --ww-heading-font / --ww-body-font: actual locked local font families. */
```

- Use the existing font files from the rules/design system. Do not load Inter, Arial, Google Fonts, or a new family just because the reference resembles it. Preserve global font loading strategy. If the heading font is wider, adjust max-width by at most 40px or size by at most 2px to maintain two lines before changing copy breaks.
- Background is the existing page canvas, cards slightly elevated against it. Use a single consistent subtle shadow: visual target on a light theme is comparable to `0 10px 24px rgba(0,0,0,.055), 0 2px 6px rgba(0,0,0,.035)`; adapt using existing shadow tokens in dark themes. No thick outlines or exaggerated glow.
- The ribbon, start node and numbered discs use the same accent. Use sufficient contrast on markers and CTA; apply a theme-approved on-accent color, not necessarily white.
- Art can use 2–3 coordinated theme tints. No rainbow palette unrelated to brand. Blend each artwork's bottom into the card surface using a locally scoped gradient. Never fade the heading/body text.
- No additional decorative background textures, global backdrop blur, moving gradient canvas, or gradient on body copy.

## 04 — Locked VORDECH content and artwork direction

Use project-approved equivalent copy if already present. Otherwise use this original sample copy. It is proposed marketing copy, not a claim about verified metrics, SLAs, licenses or guaranteed outcomes. Avoid invented client logos, performance numbers, testimonials or certifications.

**Opening H1** (unless an existing visible H1 is required by the page structure, in which case use the appropriate semantic heading without duplicating the hero):

```text
Built around your business.
Designed to work together.
```

Maintain exactly two lines at desktop baseline. Do not add a subtitle above the start node.

### 04.1 Feature card grid

| Position | Title | Body |
|---|---|---|
| Top left | Built around you | We understand your requirements first, then shape the right services around your business and goals. |
| Top right | Connected expertise | Travel, dispatch, hosting and technology services work within one coordinated delivery approach. |
| Bottom left | Seamless execution | Clear responsibilities and organized workflows keep every stage moving, from planning to delivery. |
| Bottom right | Focused on progress | We review outcomes, refine the approach and support your next step as your needs evolve. |

### 04.2 Required bespoke feature artwork (not generic stock imagery)

All four art panels use an editorial product-interface aesthetic, with layered rounded UI objects, soft theme-colored surfaces and believable content. Build with original SVG and/or HTML/CSS for crisp UI elements; if a human portrait is used, use a licensed project asset or an original generated portrait. Do not use a whole flat image when a vector UI composition is more appropriate. Create local assets with explicit dimensions and no external hotlinks. The required art is part of the deliverable; do not leave TODOs.

| Asset / scene | Required art direction |
|---|---|
| `ww-feature-discovery` | Recreate the reference's two overlapping objects: tilted question panel (about 45%–50% width, rotate -9deg) at left, tilted portrait/consultation panel (about 32% width, rotate +7deg) overlapping lower right. Use sample prompt “What does your business need?” with three neat options: Travel & operations, Digital infrastructure, Technology solutions. The central selected radio should be visible. Portrait should look natural, not a generic avatar icon. Use soft shadow and bottom surface fade. |
| `ww-feature-connected` | Center a clean orchestration dashboard in the art panel: top VORDECH brand symbol in an accent tile, concentric faint rings, four curved branches into four labeled mini tiles: Travel, Dispatch, Hosting, Technology. Four tiles may be compact but legible. Composition should be airy, centered, and similar in scale to the reference diagram. No giant icon. |
| `ww-feature-execution` | A slightly rotated, cropped operations board spanning the panel. Include small grouped cards labeled Request received, Planning, Assignment, In progress, Review, Delivery. Connect a few cards using fine accent lines. Crop naturally at top/side, fade at bottom. Use 2–3 restrained tinted groups and small authentic UI detail. |
| `ww-feature-progress` | Center a slim white/theme-surface progress dashboard, approximately 45% art width and 86% art height. Show a simple upward path with four milestone nodes and a compact checklist below: Brief confirmed, Plan approved, Delivery, Review. No fabricated metrics or numbers. Bottom fades to card surface. |

Art panel at baseline: roughly 492 × 324. Original raster layers: target ≥2× rendered dimensions (e.g. 1000 × 660 for full artwork or 600 × 750 for portrait). Use optimized WebP/AVIF for photos; SVG for diagram shapes. Reserve dimensions via aspect-ratio, use local assets, and keep an opaque surface behind cards so the ribbon never shows through. Fade approximately the bottom 24–28% with a single gradient. Reference art is layered and soft, not a heavy screenshot of a dashboard or a decorative photo dominating the copy.

### 04.3 Process column (original content)

Sticky left block:

```text
We make it work for you.
From the first conversation,
to the final outcome.
```

First line primary text; remaining two lines muted text. CTA: `Get Started` (use the site's actual contact/conversion destination, not an invented route or `#`). No second CTA in the desktop timeline. The same single CTA stays visible during the sticky journey.

| Marker | Title | Body | Required miniature artwork |
|---|---|---|---|
| 01 | Discover | Tell us what you need. We review your requirements, understand your priorities and identify the right solution for your business. | One top rounded tile connected by three curved strokes to three small rounded tiles. |
| 02 | Plan | We define the approach, confirm the scope and coordinate the details with you before moving into delivery. | Two overlapping conversation bubbles with short light text strokes. |
| 03 | Execute | Our team puts the agreed plan into action, coordinating the people, tools and workflows needed for delivery. | A large enabled toggle branching into three stacked rounded squares. |
| 04 | Optimize | We review the results, improve where needed and keep supporting the next stage of your business. | Three ascending rounded bars, a smooth rising curve and a small endpoint circle. |

Process art must be bespoke, simple vector compositions (not Lucide icons or emojis). Use viewBox `0 0 244 120`; card visual starts at x≈32, y≈32; use theme colors. Draw the first art tile at roughly (56,0), 74×38, branches to three 36×38 tiles around x=0,74,148; second art uses two ~145×47 and ~150×47 bubbles offset by ~85px horizontally and ~56px vertically; third art toggle ~86×48 branches to 37px squares around x=207; fourth art three rounded bars of ~37px width with varying heights and a curve ending above tallest bar. These are design-coordinate targets, not extracted reference SVGs. Keep art bottom to card title gap 16–20px; title to body gap 8px.

## 05 — DOM contract and layer order

```tsx
<section className="ww-flow" aria-labelledby="ww-title">
  <div className="ww-wrap" ref={wrapRef}>
    <header className="ww-intro"><h1 id="ww-title">…</h1></header>
    <div className="ww-branch-space" aria-hidden="true" />
    <div className="ww-feature-grid" ref={gridRef}>
      {/* Four feature cards: DOM order TL, TR, BL, BR */}
    </div>
    <div className="ww-merge-space" aria-hidden="true" />
    <div className="ww-process" ref={processRef}>
      <aside className="ww-sticky"><h2>…</h2><a href="…">Get Started</a></aside>
      <ol className="ww-step-list">
        {/* Four li wrappers. Each contains a number badge and a process card. */}
      </ol>
    </div>
    <svg className="ww-ribbon" aria-hidden="true" focusable="false">
      {/* Start node, twin branch paths, continuous through-card legs,
          merge paths, center tail, progress rail. */}
    </svg>
  </div>
</section>
```

- Wrapper `position: relative; isolation: isolate; overflow: visible`. Ribbon is absolute, top-left aligned with wrapper, spans the required measured height, `pointer-events: none`, z-index 0. Intro/sticky copy/cards z-index 1; marker discs z-index 2. Global navigation remains higher using the existing header layer.
- SVG behind cards; visible only in negative spaces. Cards have opaque surfaces and their own clipped artwork; only artwork subcontainer uses `overflow:hidden`. Do not apply overflow hidden/auto/scroll, transform, filter, or containment that establishes an unwanted scroll container to the sticky ancestors. Do not animate whole section or wrap with transforms.
- Feature card artwork is decorative if same info is in copy; portrait meaningful alt only if appropriate. Number badges are decorative alongside semantic ordered-list position to avoid duplicate announcement.
- No nested scroll regions. Standard browser page scrolling, keyboard, touch and browser scrollbar must all work.

## 06 — Exact ribbon geometry: one visual circuit

The reference is a rounded solid line, not a floating fabric ribbon. It splits once, passes behind the first and second card rows, merges once, and proceeds down the center. Use smooth 90° turns and symmetrical cubic shoulders at the central junction. No sharp T joints, pointy elbows, arrowheads, dashed lines, detached connector segments, or decorative particles.

At baseline wrapper-local x: center `C=520`; left card center `L=254`; right `R=786`. Compute actual values from measured layout, not fixed screen x. Let `T` = top edge of row 1; `B` = bottom edge of row 2. Set `D=T-107` (dot center y), `S=T-58` (upper horizontal), `M=B+79` (merge horizontal), `E=B+187` (center tail end). Use outer radius `r=24`, center shoulder radius `j=22`. Keep horizontal sections exactly level.

### 06.1 Desktop path construction

Use real SVG paths with local pixel coordinates. Render one common stem, one left and right branch, one left and right merge, one common tail and one straight rail. Branches may be combined into a continuous path per side, but center shared stems must not double-stroke. The following formulas define the full shape (interpolate actual numeric values):

```text
Start dot: circle(cx=C, cy=D, r=10)
Shared stem: M C D L C (S-j)

Left branch (includes vertical behind both card rows):
M C (S-j)
C C (S-6), (C-6) S, (C-j) S
H (L+r)
Q L S, L (S+r)
V B

Right branch:
M C (S-j)
C C (S-6), (C+6) S, (C+j) S
H (R-r)
Q R S, R (S+r)
V B

Left merge:
M L B
V (M-r)
Q L M, (L+r) M
H (C-j)
C (C-6) M, C (M+6), C (M+j)

Right merge:
M R B
V (M-r)
Q R M, (R-r) M
H (C+j)
C (C+6) M, C (M+6), C (M+j)

Common tail: M C (M+j) V E
Process rail: from (C,E) to (C,lastMarkerCenterY)
```

All path joins/caps round; stroke width 6 CSS px, no fill. Use `vector-effect="non-scaling-stroke"` when relevant. Draw in measured wrapper CSS pixel coordinates (`viewBox="0 0 measuredWidth measuredHeight"` with identical CSS width/height). If overlapping junction produces a visible seam or thick spot, use butt caps on internal joined ends with a small same-color overlap (<1px), retaining round caps on exposed ends. Ensure all curves tangent to adjoining segments; no pixel gap where tail joins rail.

Ribbon vertical legs are occluded by cards and appear in the 24px row gutter precisely at both card centers. The lower branches do not end on cards' sides. Merge begins at bottom card center x and converges in the middle. Never draw connector across artwork/text at the front.

### 06.2 Bridge and process timeline

The tail occupies 187px of space after B. Process starts at `B+228` (~41px after E). The animated process rail starts at exactly E, bridging that gap as scrolling progresses, and extends through marker centers in order. No visible join, no separate color or offset. Process markers are positioned inside their respective list item using `top:50%; transform:translateY(-50%)`, with center x=C. They must remain attached to their own card even when font or card height changes. End line exactly under the center of marker 04 (badge hides its cap); do not run the ribbon indefinitely below the process.

For responsive widths, derive coordinates from actual card rects relative to wrapper; on desktop `C=wrap.width/2`. Measure the process marker center positions via `getBoundingClientRect()` during a refresh only. Do not use percentages for vertical marker placement across different card heights.

## 07 — Scroll choreography (required, precisely timed)

### 07.1 Behavior distinction

The screenshots show fully visible branching lines between cards and an active vertical rail whose end moves with scrolling. The exact original reveal timing cannot be confirmed from still frames. This specification locks a coherent reconstructed motion: an initial short reveal of the upper split, scroll-linked legs/merge, and a viewport-anchored growing rail. Once built, verify against live playback of the reference if available. The goal is visual continuity, not additional spectacle.

### 07.2 Phase A — opening appearance

- At initial page load, layout already occupies final geometry. Do not gate the section behind a full-screen loader, wait for every image, or leave the H1 invisible if an observer fails.
- H1: one entrance from opacity .0 to 1, y=12px→0, 420ms, ease `power2.out` or CSS `cubic-bezier(.22,.61,.36,1)`; start immediately after mount/route enter. Keep H1 immediately visible if JS is disabled. No letter-by-letter split, rotating words or blur.
- Dot scales .75→1 and fades 0→1 over 180ms, beginning 100ms after heading entrance. Shared stem draws over 180ms; twin branches start together after stem completes, 420ms with smooth deceleration. This draw is one-shot and must finish or catch up immediately on restored/deep scroll; not a barrier to scroll progress.
- At normal resting top viewport, both upper curves should already be visible by ~750ms total. Feature row 1 shells remain visible and stationary; optional interior-art entrance only: y=10px→0, opacity .88→1, 320ms; no outer card motion (connector alignment).

### 07.3 Phase B — feature grid traversal and merge

- Both vertical legs advance symmetrically according to document scroll. Visible inter-row connectors reveal together. Do not trigger unrelated card sequences with different scroll delays. Use a single progress value for left and right legs, with actual path lengths as measured.
- Row 2 stays in normal document flow. Art may enter with restrained y=10px and opacity .88→1, 320ms once as the row crosses 85% viewport height; no translation of card shell, text, or marker. No scale-in of entire cards.
- Use reveal front at 72% viewport height for the feature legs, merge and tail. The front is the max of that scroll-relative y and the upper branch completion position (after the one-shot entrance). Use arc-length-aware progress or cached sampled y-to-length lookup; do not multiply a y ratio by arbitrary total path length for a curved path. Ensure both legs finish before the merge starts. Merge draws both sides concurrently (left and right), finishing at C, then the tail draws down. Both sides always synchronized.
- Scrub follows real scroll both ways: scrolling back retracts the scroll-linked ribbon segments cleanly. Initial upper split remains drawn after its entrance. No restart, replay flash, or loss of path measurement.
- The merge must be complete and tail visible at the equivalent of screenshot 06; use a bounded early-completion rule: when the process top crosses 50% viewport height, force feature front to at least E, smoothly through the scrub. This avoids an incomplete tail when sticky begins.

### 07.4 Phase C — central timeline reveal (most important)

The reference screenshots 07 and 08 show the line front near screen y=400 and y=407 respectively. Subtract browser chrome (~89) and divide by viewport height (~771): approximately 40–41%. Use anchor `0.405 * viewportHeight` as the exact implementation target.

```text
railStartY = wrapper-document-top + E
railEndY = wrapper-document-top + lastMarkerCenterY
rawFrontDocY = currentScrollY + viewportHeight * 0.405
railVisibleLength = clamp(rawFrontDocY - railStartY, 0, railEndY - railStartY)
```

- Rail begins at zero visible length, becomes visible only when the scroll front reaches its start, and grows continuously in document order. Start at E (same point as tail), not at marker 01. Keep the rail inactive/hidden while the upstream tail is incomplete; the early-completion rule ensures the handoff is seamless. When rail is drawn, upstream ribbon stays complete.
- Use a single SVG vertical path with stroke dasharray = full measured length, dashoffset = length minus visible length. At zero, hide the path to avoid round-cap speck. No inactive track. Do not use `height` animation or repaint layout on each frame.
- End of rail stays close to the viewport anchor while it travels through the timeline, unless clamped at start/end. Reverse scrolling retracts the rail in the same order. On resize and restored scroll recalculate immediately. At ordinary scrolling speed the front should track within ~30px of anchor after settling. No long lag behind the wheel.
- Number discs 01–04 exist at all times, even before line reaches them. Keep accent-colored fill and readable labels in inactive and active states; avoid gray future discs. Optional active feedback: very subtle 1→1.04→1 scale, 180ms, on actual crossing only; default OFF for reference fidelity. No changing card height, jumping numbers or large bounce.
- Right-side cards naturally move up with the document. Do NOT animate them horizontally, snap them into place, pin each card, or fade the entire inactive card. Art can have a restrained one-time entrance as specified; the central draw and sticky contrast are the main motion.
- Left sticky text stays still at `top: max(86px, header-clearance)` once reached. The sticky container releases naturally at end of the process parent; no jump, manual pin spacer or extra blank scroll distance. First screenshot with sticky active should show the same left text alignment as the next screenshot.
- When step 04 is reached, the rail finishes at marker 04 and the entire section scrolls away normally. No looping progress, scroll trap or forced pause.

### 07.5 Hover and micro-interactions

The supplied screenshots do not establish reference hover behavior. For this implementation keep it restrained and consistent with the VORDECH theme. Do not import the separate tile-disappearing hover animation from another section.

| Element | Required behavior |
|---|---|
| Feature / process card (non-interactive) | No pointer cursor, no click affordance, no translation, no scale of shell. Optional artwork-only 1→1.012 scale on fine-pointer hover, 240ms ease-out, within clipped art area. Keep text and ribbon anchors stationary. |
| CTA | Existing VORDECH hover/focus style; smooth 180–220ms color/opacity, no layout shift, no unrelated magnetic effect. Preserve visible focus outline. |
| Ribbon and numbered markers | Pointer-events none; never chase cursor, disappear, change path or trigger hover animations. |
| Touch | No sticky hover state; native scrolling. |

No perpetual motion, floating cards, animated shadow blur, page-level parallax, cursor spotlight, moving background, or gratuitous transition. The visible section's primary animation is the drawing connector. Any extra movement must pass the screenshot checkpoints and not interfere with reading.

## 08 — Sticky layout and CSS implementation reference

Adapt these scoped rules to the existing stack. Token aliases must be resolved before this code ships. Use existing spacing utilities only if resulting dimensions are equivalent.

```css
.ww-flow { background:var(--ww-bg); color:var(--ww-text); padding-block:var(--ww-opening-space) 112px; }
.ww-wrap { position:relative; isolation:isolate; width:min(1040px, calc(100% - 2 * var(--ww-gutter))); margin-inline:auto; overflow:visible; }
.ww-intro { position:relative; z-index:1; text-align:center; max-width:460px; margin-inline:auto; }
.ww-intro h1 { font-family:var(--ww-heading-font); font-size:40px; line-height:1.1; letter-spacing:-.035em; margin:0; }
.ww-branch-space { height:154px; } /* 47px from heading bottom to dot + 107px to cards */
.ww-feature-grid { position:relative; z-index:1; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24px; grid-auto-rows:1fr; }
.ww-feature-card { min-height:480px; display:flex; flex-direction:column; background:var(--ww-surface); border-radius:32px; padding:8px 8px 32px; box-shadow:var(--ww-shadow); }
.ww-feature-art { position:relative; overflow:hidden; border-radius:24px 24px 0 0; aspect-ratio:492 / 324; background:var(--ww-art-bg); }
.ww-feature-art::after { content:""; position:absolute; inset:72% 0 0; background:linear-gradient(to bottom,transparent,var(--ww-surface)); pointer-events:none; }
.ww-feature-copy { padding:32px 24px 0; text-align:center; }
.ww-feature-copy h3 { font-family:var(--ww-heading-font); font-size:28px; line-height:34px; letter-spacing:-.025em; margin:0 0 4px; }
.ww-feature-copy p { margin:0; font-family:var(--ww-body-font); font-size:16px; line-height:22px; color:var(--ww-muted); }
.ww-merge-space { height:228px; }
.ww-process { position:relative; display:grid; grid-template-columns:minmax(0,1fr) 132px minmax(0,1fr); align-items:start; }
.ww-sticky { grid-column:1; grid-row:1; position:sticky; top:var(--ww-sticky-top); align-self:start; z-index:1; }
.ww-sticky h2 { font-family:var(--ww-heading-font); font-size:40px; line-height:1.12; letter-spacing:-.035em; margin:0 0 34px; }
.ww-sticky h2 span { color:var(--ww-muted); display:block; }
.ww-step-list { grid-column:3; grid-row:1; display:grid; gap:32px; margin:0; padding:0; list-style:none; min-width:0; }
.ww-step { position:relative; min-width:0; }
.ww-step-card { position:relative; z-index:1; background:var(--ww-surface); border:1px solid var(--ww-border); border-radius:20px; min-height:314px; padding:32px; box-shadow:var(--ww-shadow); }
.ww-step-art { width:244px; max-width:100%; aspect-ratio:244 / 120; display:block; margin:0 0 16px; }
.ww-step-card h3 { font-family:var(--ww-heading-font); font-size:24px; line-height:29px; margin:0 0 8px; }
.ww-step-card p { font-family:var(--ww-body-font); color:var(--ww-muted); font-size:18px; line-height:25px; margin:0; }
.ww-marker { position:absolute; z-index:2; left:-66px; top:50%; transform:translate(-50%,-50%); width:34px; height:34px; display:grid; place-items:center; border-radius:50%; font-size:14px; line-height:1; font-variant-numeric:tabular-nums; background:var(--ww-accent); color:var(--ww-on-accent); pointer-events:none; }
.ww-ribbon { position:absolute; inset:0 auto auto 0; z-index:0; pointer-events:none; overflow:visible; }
.ww-ribbon path { fill:none; stroke:var(--ww-accent); stroke-width:6; stroke-linejoin:round; stroke-linecap:round; }
.ww-ribbon circle { fill:var(--ww-accent); }
```

At baseline `--ww-gutter:48px`. Set `--ww-opening-space` so the actual intro heading begins around viewport y=104px after accounting for existing header layout (e.g. after a 88px in-flow header, opening padding≈16px; with an overlay header, reserve its height plus the extra gap). Do not add both header height and the already reserved in-flow height. Set `--ww-sticky-top: max(86px, var(--actual-header-clearance))`, using the actual effective header occlusion; if global header is overlay/pill-style, compare reference clearance and avoid covering text. Do not change global header animation to match Fruitful's header; it is out of scope.

Note: CSS `grid-auto-rows:1fr` equalizes both feature rows. Widths include card padding using the project's border-box reset. In `.ww-process`, `.ww-step-list` determines grid height, allowing native sticky to remain until process ends. Do not give `.ww-sticky` `height:100%`, `position:fixed`, or make its parent too short. No `100vh` process wrapper.

## 09 — Animation engineering: no lag, no duplicated scroll engines

### 09.1 Measurement and controller lifecycle

At mount (after DOM), on ResizeObserver of wrapper/cards, after relevant font readiness, and on route/layout changes:

1. Schedule one batched refresh in rAF; read wrapper rect, card rects, intro bottom, process marker centers, viewport height, and document offset. Convert to local coordinates. Do not read DOM geometry in per-scroll update. Reserve art dimensions before load.
2. Write SVG viewBox/size and path `d` from geometry; measure each path length once using `getTotalLength()`. If using y-to-arc lookup, compute once per refresh using `getPointAtLength()` samples (e.g. every 4–8px length plus exact curve junctions), then cache. Use monotonic lookup for vertical progression and a separate synchronized normalized length for horizontal branch/merge portions. Do not measure on every frame.
3. Set `stroke-dasharray` once per path, then current dash offset. Recompute scroll target using current page scroll immediately after refresh, not an initial zero state. Do not visibly flash completed paths during refresh.
4. Use native scroll event passive listener only to store latest `scrollY` and request a frame. If using existing GSAP/Lenis, use its already established scroll coordinates/ticker integration instead; no second loop reading scroll.
5. Render one frame using cached geometry. Write only SVG dashoffset / small art transforms / opacity; avoid React state updates per frame, style reads, `offsetTop`, `getBoundingClientRect`, or width/height/top mutations during scroll. Skip writes when value change <0.25px.
6. On unmount cancel rAF, disconnect observers, remove listeners and kill only this section's animation contexts. Keep global scroll triggers untouched. Ensure React Strict Mode double effect does not duplicate controllers.

### 09.2 Canonical pseudocode (native controller)

```ts
const anchor = .405;
let geom: Geometry; // immutable snapshot between refreshes
let scrollY = window.scrollY;
let currentRail = 0;
let targetRail = 0;
let raf = 0;
let prevTime = 0;
let lastWritten = -1;

const clamp = (n:number, lo:number, hi:number) => Math.max(lo, Math.min(hi,n));
function onScroll() {
  scrollY = window.scrollY;
  requestTick(); // schedules only if no frame pending
}
function requestTick() {
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick(now:number) {
  raf = 0;
  const dt = prevTime ? Math.min(now-prevTime, 50) : 16.67;
  prevTime = now;
  const localFeatureFront = scrollY + geom.vh*.72 - geom.docTop;
  const earlyComplete = scrollY + geom.vh*.50 >= geom.processTopDoc;
  const featureTarget = earlyComplete ? Math.max(localFeatureFront,geom.tailEndY) : localFeatureFront;
  // Cached path segment lookup. Both legs and both merge paths share progress.
  // Advance tail only once merge finished; apply same lightly damped clock.
  const upstreamDone = updateFeaturePaths(featureTarget, dt);
  const localRailFront = scrollY + geom.vh*anchor - geom.docTop;
  targetRail = upstreamDone ? clamp(localRailFront-geom.tailEndY,0,geom.railLength) : 0;
  // Time-corrected light smoothing, not a large delayed timeline.
  currentRail += (targetRail-currentRail)*(1-Math.exp(-dt/42));
  if (Math.abs(targetRail-currentRail)<.25) currentRail=targetRail;
  if (Math.abs(currentRail-lastWritten)>=.25 || currentRail===targetRail && currentRail!==lastWritten) {
    rail.style.strokeDashoffset = String(geom.railLength-currentRail);
    rail.style.visibility = currentRail>.25 ? 'visible' : 'hidden';
    lastWritten=currentRail;
  }
  if (Math.abs(targetRail-currentRail)>.25 || featureIsSettling()) requestTick();
  else prevTime=0;
}
```

`updateFeaturePaths` is a required implementation, not a placeholder to ship: use path lengths and cached monotonic reveal mapping. Shared stem + upper curved portions are controlled by the one-shot phase; keep the upper split drawn. For the continuous branches, cache the arc length at upper curve end, then calculate leg length from front y clamped to B. For merge, use shared normalized progress `clamp((featureFront-B)/(M+j-B),0,1)` applied to each merge's measured length (horizontal portion is deliberately traversed over the ~101px vertical scroll span). For common tail, calculate `clamp(featureFront-(M+j),0,E-(M+j))`. Enforce chronological dependencies: no merge until legs finish, no tail until merge finishes, no active rail unless tail finished. On reverse, retract rail first while keeping upstream complete until rail target/current reaches zero; then allow upstream to retract. This avoids a disconnected line during fast upward scrolling. If user scrolls far ahead or restores scroll, snap directly to the correct geometry/progress; never replay the opening timeline in the middle of the page. `featureIsSettling` should be true only during an actual transition. Use equivalent one-shot setup for dot/heading if CSS animations are used. On reduced motion or when animations are disabled explicitly, draw all paths and show final card artwork immediately.

If existing GSAP is selected, use ONE ScrollTrigger driver with a cached geometry-based onUpdate and `scrub:true` or a very short scrub (~0.08–0.12s). Do not apply smoothing twice. Do not create a ScrollTrigger per pixel, per tile or per card marker. Avoid `DrawSVGPlugin` dependency if not already available; ordinary SVG dash offset works. Keep sticky CSS-native, not GSAP pin. Integrate with existing scroller only if the site's actual scroll container is non-window; in that case use its scroll coordinates and visible viewport consistently. Do not add Lenis or change wheel sensitivity.

### 09.3 Performance hard gates

- 60Hz target: ~16.7ms frame budget, with animation-controller JS typically <2ms/frame on a mainstream desktop during a recorded scroll. Test on actual hardware; not a guaranteed measured result. No section-caused >50ms long task during normal scroll.
- Avoid SVG filters, huge blurred raster layers, `backdrop-filter` in scrolling art, animated drop shadows, and permanent `will-change` on all cards. Use `will-change` temporarily only where measured beneficial; remove after entrance. SVG dash updates affect a narrow stroke only. If profiling shows SVG rail painting is expensive, use an equivalent same-color DOM scaleY line for the straight rail only, with a rounded end, origin top and exact identical geometry; keep the branch/merge SVG and identical scroll semantics. This is a performance-equivalent implementation, not an alternate visual design.
- No continuous rAF when idle. Stop animation writes when section is offscreen; refresh to correct progress when it re-enters. Do not turn off scroll position synchronization during keyboard/page jumps.
- Optimize art assets locally. Target <150KB per raster layer where visual quality permits; avoid heavyweight videos. Reserve all aspect ratios. Lazy load lower artwork with sufficient lead time, not the initially visible art. Fonts follow existing preload strategy. No cumulative layout shift from section after its fonts/assets are ready (target CLS contribution <0.01).
- No passive-listener warnings, duplicate animation IDs, runaway observers, scroll position jumps, horizontal overflow, or console errors. Run 10 repeated route entries/exits and ensure no accumulating listeners or triggers.

## 10 — Responsive contract (designed adaptation; desktop is the primary lock)

### Width ≥ 1024px

Use original 2×2 layout, centered heading, branch/merge and sticky left + center rail + right stack. At widths 1024–1199, process middle gutter may compress to 96px, card padding to 24px, feature min-height to 420px; marker offset must become half actual center gutter. Use CSS custom property `--ww-rail-gap` in process columns and marker positioning (`left:calc(var(--ww-rail-gap) / -2)`). Keep outer branch anchors computed. Keep process art within card. No overflow.

### Width 768–1023px

Keep 2×2 feature cards (16px gap, 24px radius, equal rows, art aspect ~1.52); intro 36/40, feature title 24/30, body 15/21. Process may preserve split at ≥900px only if left/right each ≥300px and header clearance leaves adequate sticky viewport height; otherwise use the mobile process layout below. Keep grid connector symmetry and merge tail; shrink bridge height proportionally (target ~168px after grid). Do not squeeze long paragraphs into a 200px card.

### Width ≤767px

- Gutters 20px (16px below 360). Heading centered, 30–32px / 34–36px; retain intentional two-line composition when possible without clipping. Top spacing follows actual mobile nav.
- Four feature cards stack in original reading order. One single centerline passes behind each; start dot above first, line between cards. Do not attempt desktop fork connecting nonexistent columns. Use 20px vertical gaps, radius 24px, art inset 6–8px, same aspect and bottom fade; min-height auto. Body 15/21, title 24/29. Keep artwork readable. This is an intentional mobile topology, not a hidden ribbon fallback.
- After card 04, curve the centerline to the left-side process rail (marker center at wrapper x=17px), using a smooth two-corner horizontal transition inside a 96–120px bridge. Use a 4px stroke and 16px turn radius; preserve path continuity. The process intro is above steps, not sticky; place it inside the content column to the right of the rail to avoid line intersecting text. CTA visible once, before first step.
- Process timeline: marker lane 34px wide, 14px gap, content width remainder. Card padding 20px, radius 18px, art max 210×103px, title 22/27, body 16/23, card gaps 20px, markers 30px. Rail passes under marker centers, ends at marker 04, native scroll with same .405 viewport progress anchor. Markers remain center aligned to each card. No horizontal scroll, no clipping, no compressed two-column sticky layout.
- Mobile path formulas: use actual local card center x, top and bottom edges; start stem runs from dot to bottom of card 04 behind cards. Then descend 24px, round toward x=17 and descend into process lane. Rail starts at that final tail point and runs behind markers. Keep intro in content lane; draw only in empty space. On switching layout mode, rebuild paths from current DOM and scroll rather than scaling desktop SVG.

### Accessibility / short viewports

For `prefers-reduced-motion: reduce`, render final ribbon fully visible, final art and no entrance or hover scaling; preserve all content, numbering, layout and CTA. Disable sticky only when actual sticky content plus header cannot fit in available viewport (short landscape / zoomed text); then let it flow naturally without losing the timeline. This is required accessibility behavior, not a normal-motion substitute. Keyboard, focus, zoom 200%, screen reader list order and contrast must remain usable. Never use scroll animation to conceal text essential to comprehension.

## 11 — Screenshot and motion acceptance tests (mandatory)

Run at 1440×771 CSS viewport, deviceScaleFactor 1, with actual VORDECH fonts loaded. Capture page content only; no browser chrome. At other sizes, geometry adapts as above. Use reference screenshots as visual target, not image backgrounds. Compare section bounds after normalizing brand colors/content. Do not require literal RGB matching of different branding.

| Checkpoint | How to capture | Acceptance |
|---|---|---|
| A: opening | At first-section top, after entrance settled | H1 x≈center, y≈104; dot x=720, y≈228; horizontal split y≈277; card top y≈335; wrapper edges 200/1240; card widths ~508, gap24. Both branches symmetric. Cards art/text layer visible. |
| B: row transition | Scroll until upper feature cards bottom at viewport y≈128 | Lower cards begin y≈152, bottom≈631; both vertical connectors visible in gutter, no misalignment; art fades seamlessly into card. |
| C: merge | Scroll until row 2 bottom y≈120 | Merge horizontal y≈199, tail end≈307, process starts y≈348; left top copy and right card align. Number 01 at card midpoint (~505 viewport y). No extra band or divider. |
| D: sticky middle | Scroll until card 02 center y≈457 | Left block stays near y≈86 if header permits. Marker centers match own cards. Rail front near 312px viewport y (40.5%). Future markers visible without inactive rail. Right cards scroll normally. |
| E: sticky late | Scroll until step 03 center y≈205, step 04 center y≈552 (approximate, content may alter heights) | Left block same top as D (±2px), rail front near 312px, line continuous under marker 03. Next badge remains below line. |
| F: exit | Scroll until rail reaches 04 and past section | Rail caps inside last marker, sticky left releases without jump, next approved section begins normally. No fixed leftover text. |
| G: reverse | Scroll continuously upward from F to A | Rail retracts in correct order; no disconnected segments, flicker or repeated entrance. Markers remain aligned. |

Geometry tolerance at baseline: ±4px horizontal edges/gutters/centers; ±8px vertical spacing for feature/bridge elements; ±12px estimated heights where VORDECH font/copy differs. Sticky and marker center alignment tolerance ≤2px. Rail front steady-state tolerance ≤12px after scroll settles; during moderate motion target ≤30px. If actual header requires a different sticky top, document the measured clearance and preserve constant position at D and E.

Additional required viewport tests: 1920×1080, 1280×800, 1024×768, 768×1024, 390×844, 360×800, short landscape, 200% zoom. Test real wheel, trackpad, touch, PgDown/PgUp, scroll restoration, resize mid-section, rapid reverse and deep-link navigation. Test reduced-motion mode separately. Confirm links and existing header work, no content clipped, no extra horizontal scroll. Test light/dark modes only if existing site supports them.

Use browser Performance recording with a 5–10 second scroll through the whole section, then reverse. Capture FPS/frame timings, long tasks, layout shifts, scroll-controller calls. Record a short screen capture for visual review if the tooling permits. Compare actual motion against live reference if it can be accessed. If tools cannot record, report that limitation; never say smoothness or exact motion was verified without evidence.

## 12 — Definition of done / delivery report

- [ ] First content section on How We Work, existing nav and all remaining sections preserved.
- [ ] Existing VORDECH theme and actual rule-specified font files resolved; no new font family or invented palette.
- [ ] Four original high-quality feature compositions and four custom vector process illustrations present, local, optimized, responsive.
- [ ] Four-card layout matches the reference proportions; no generic icon grid or redesign.
- [ ] Start dot → symmetric split → visible card-gap connectors → symmetric merge → tail → active vertical rail form one circuit.
- [ ] Sticky left text and CTA stationary during right-side scroll; native release.
- [ ] Four numbered discs correctly centered on cards; rail draws at 40.5% viewport anchor; no inactive track.
- [ ] Scroll reverse, fast scroll, resize, navigation and reduced motion validated.
- [ ] No missing artwork, unfinished path code, placeholder hrefs, console errors, duplicate listeners or unexpected layout changes.
- [ ] Screenshot checkpoints A–G produced and reviewed; motion/profile evidence attached if tooling supports it.

Final implementation report must include: route and files modified; actual fonts and token mappings; art filenames and dimensions; actual motion controller chosen; measured checkpoint deviations; test browsers/viewports; any failed or unverified checks. Fix failures before declaring complete. A static render is NOT completion. A close-looking design with disconnected or lagging ribbon is NOT completion.

**Final instruction:** implement this contract literally. Preserve the reference's calm geometry, continuous rounded connector, tightly synchronized scrolling and natural sticky process. Only adapt brand identity, approved business content and responsive behavior as specified. Do not redesign the section or replace its central interaction with a simpler effect.
