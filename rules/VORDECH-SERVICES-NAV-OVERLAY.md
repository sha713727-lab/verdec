# VORDEC — Services Navigation / Full-Screen Overlay

**Status:** Strict implementation specification · 08 December 2026  
**Scope:** Existing global `SiteHeader` and Services navigation only.  
**Reference:** https://landonorris.com/ — open its navigation menu; compare with the supplied screenshot (`image(4).webp`).  
**Priority:** Match the reference's composition and motion; preserve Vordec's existing brand system and site content.

## 01 — Non-negotiable instructions

Implement a cinematic, edge-to-edge Services navigation overlay, not a conventional dropdown, side drawer, modal card or standard mega menu. Reproduce the reference's visual hierarchy, staggered left-side media, large right-side typography, hover text roll, desaturated-to-color image treatment, route-specific curved strike-through, close control and subtle background contours. Do not redesign the rest of the website.

The following are the only four entries, in this exact order:

1. TRUCK DISPATCH
2. OAK & REIN
3. JZ
4. QUANTARA FINANCIALS

Use `OAK & REIN` as the display spelling of the existing brand; use `JZ` exactly as requested, not a longer label. Keep `QUANTARA FINANCIALS` as the requested menu label. No extra row, no generic Technology Services or Finance & Accounting row, no Flight Booking, no nested service list. Existing unrelated routes must remain intact; this change does not authorize deleting them.

Reuse the existing Vordec wordmark, existing fonts, approved navy/lime design tokens, site-wide CTA, approved images and route architecture. Do not copy Lando Norris photographs, marks, racing icons, or third-party branding. Do not generate new images if suitable approved assets already exist. Do not import an unrelated design system.

## 02 — Audit evidence and verification boundary

The supplied screenshot (1920 × 1080 including browser chrome) shows an approximately 1920 × 950 website viewport. The overlay fills it. There is no visible underlying page or translucent modal scrim. Four rectangular photographs form a staggered two-column gallery on the left. The right has four dense, centered uppercase menu labels, an active lime line crossing the second label, bottom utility links (the reference’s secondary brand element must be omitted in Vordec). The logo and upper-right controls remain accessible.

The live site markup confirms a four-link menu and associated imagery. A public CSS analysis documents a clipped, duplicated navigation label and a hover recolor. A separate technical breakdown describes staggered per-character vertical transforms for the site's text effects. A motion collection describes hover-linked media tiles. Sources are listed in section 16.

**Important:** Live JavaScript pointer interaction, animation frame capture, computed CSS and original menu timings could not be directly measured in this audit environment. The dimensions below are screenshot-derived estimates; timings, easing, SVG path, hover trigger behavior and mobile rules are explicit implementation targets, not claims of measured original values. Before committing, the implementing developer MUST open the actual reference in a browser, record its menu opening, all four hover states and close animation at 60 fps where possible, and tune these targets against that recording. The screenshot and visible behavior take priority over arbitrary numerical estimates. Do not claim exact motion parity without that comparison.

## 03 — Global header and trigger behavior

- Integrate with the existing `SiteHeader` used across public routes, including About and Contact. One shared overlay instance, not one per page. Keep every existing non-Services header control unchanged.
- The existing Services label becomes a genuine button (`aria-expanded`, `aria-controls`, `aria-haspopup="dialog"`). Do not navigate when this trigger is activated.
- Fine pointer desktop: pointer-enter on Services opens the overlay after 90 ms intent delay; pointer-leave before that cancels the delay. Click opens immediately. Once open, it remains open when the pointer moves from the trigger into the overlay or any other region. Do not close merely because the trigger was left.
- Keyboard: Enter/Space opens. Keyboard focus on the closed trigger alone does not open the full-screen overlay. Touch/tablet: tap opens; do not simulate sticky hover. No hover opener on coarse pointers.
- Logo sits top-left inside overlay, at existing brand scale, aligned to reference edge. Top-right: existing `Start a Project` lime CTA, then a compact cream close button with navy X. The reference Store button is NOT copied. Preserve the existing project wizard behavior. Closing the overlay before opening the wizard must not unlock/relock page scroll incorrectly.
- Close by X, Escape, Services toggle if still exposed, or committed route selection. The full-screen empty area is not an accidental dismiss target. No auto-close on pointer exit.
- Prevent double-open, duplicate event listeners, layout shift due to scrollbar removal, or scrolling the underlying page. Restore scroll position and smooth-scroll controller on close; route navigation uses the existing route-scroll behavior.

## 04 — Desktop composition (reference proportions)

Use actual viewport size, not the screenshot's browser chrome. Desktop reference design baseline: 1920 × 950 CSS-equivalent visual area; scale fluidly down to 1440 × 800 and 1280 × 720.

| Region | Target geometry |
|---|---|
| Overlay | `position: fixed; inset: 0; width: 100%; height: 100dvh;` above header/page content |
| Background | Solid existing dark navy, opaque, no visible page beneath |
| Logo | left 1.1–1.5vw, top 2.2vh, above image grid |
| Top controls | right 1.1–1.5vw, top 2.2vh, horizontal 12–14px gap |
| Left gallery | x 3.2vw to 49.4vw, y 0 to bottom; independent overflow clipping |
| Column A | x 3.2vw, width 21.3vw; first tile begins around y -4vh |
| Column B | x 28vw, width 21.3vw; first tile begins around y 4.3vh |
| Tile height | approximately 46.5vh, or 1.08–1.15 × tile width at reference ratio |
| Vertical gap | approximately 7vh (fluid clamp 30–68px) |
| Column stagger | approximately 8vh; preserve even when viewport resizes |
| Right content | x 53vw to 98vw; text center around x 79vw |
| Menu block | centered horizontally within right column, starts near y 23%, ends near y 58% |
| Secondary brand element | center around x 79vw, y 68–73% |
| Bottom utility links | right panel centered, around y 91–97%, within safe-area |

Gallery tiles are rectangular with square corners, no shadows, no rounded cards, no borders, no captions floating on top. Deliberately clip upper/lower tile edges at the viewport. No separate gallery scrollbar. Gallery must not intrude into the right typography. Preserve the negative space between the halves.

The longer Vordec labels require responsive type adjustment: do not copy the screenshot's short-word font size blindly. Use a single consistent size for the four labels, constrained by the longest label. Never overlap imagery, wrap one label on desktop, truncate, or squeeze letters with `scaleX`.

### Typography

- Existing approved Vordec headline font, heavy/bold (target 700–800), uppercase, tight leading `0.94–1.02`, tracking `-0.045em` to `-0.025em` depending on actual font.
- Desktop starting size `clamp(36px, 4.25vw, 86px)`; measure actual longest line against available width after fonts load. If needed reduce all four uniformly, not just Quantara.
- Link stack gap `0–4px`; visually dense, no dividers, bullets, arrows, pills or boxes.
- Keep text centered within right panel. Stroke width must follow the actual text, not the full clickable row.
- Preserve sufficient contrast in default, muted and focus states. No generic blue links.

## 05 — Brand colors and background details

Read the current repository's approved Vordec navy/lime variables; bind to them rather than adding hard-coded conflicting hex values. The original site's olive background is a reference for value and visual weight only, not a replacement for Vordec navy.

| Local semantic token | Required mapping |
|---|---|
| `--svc-bg` | Existing darkest Vordec navy |
| `--svc-fg` | Existing off-white/cream heading on dark |
| `--svc-muted` | Slightly reduced off-white, visually around 70–78% foreground blend; maintain contrast |
| `--svc-accent` | Existing Vordec vivid lime |
| `--svc-hover` | Existing lime hover token if accessible; otherwise lime blended slightly toward off-white/dark as contrast allows |
| `--svc-contour` | Foreground or accent at 4–8% opacity on dark navy |

Background: create an original, local, full-screen SVG of thin organic contour lines, winding asymmetrically across the canvas. Line weight 0.7–1.1px at baseline. The pattern remains subdued behind the images and nav; no bright gradient, glowing noise, repeated obvious pattern, or expensive moving background. If an existing approved Vordec contour asset exists, use it. `pointer-events: none; aria-hidden: true`.

## 06 — Left image grid: mandatory service mapping

Interpretation of reference: four permanent slots, each tied to one menu entry; hovering an entry reveals/emphasizes its matching image, not a slideshow or four unrelated stock photos. Preserve slot positions when hover changes. This recreates the visual behavior without requiring an arbitrary full-gallery swap.

| Slot | Menu entry | Approved image direction | Crop |
|---|---|---|---|
| A1 — top-left | Truck Dispatch | American semi-truck on freight route, or existing dispatch truck photograph | Strong truck subject, portrait crop, centered |
| B1 — upper middle | Oak & Rein | Premium equestrian horse/rider/tack imagery from Oak & Rein assets | Horse/tack detail, natural editorial light |
| A2 — bottom-left | JZ | Existing software studio/team/technology work photograph | Real workspace, people or screens, not abstract AI graphics |
| B2 — lower middle | Quantara Financials | Existing finance team/accounting workspace, realistic financial documents | Accountant or genuine desk scene, no readable client data |

First audit the repository for approved assets. Use existing originals and create only optimized derivatives if required. Suggested aliases are `truck-dispatch.webp`, `oak-rein.webp`, `jz.webp`, `quantara-financials.webp` under the existing navigation asset directory; these are naming recommendations, not asserted existing paths. Do not introduce broken placeholder URLs or remote hotlinks. Source images should support portrait crops, preferably at least 1000 × 1200; output WebP/AVIF responsive variants (480, 800, 1200px width where source permits). Set intrinsic sizes and `object-fit: cover`.

### Image states

- Default (no current service, no hover): all four low-saturation, dark navy-toned images; preserve subject readability.
- Current route, no hover: current service image appears full color/stronger contrast; other three stay muted.
- Hover/focus any service: that service's image smoothly becomes full color with slightly higher contrast; all other tiles return to muted. This is a preview only; current route does not change.
- Pointer/focus exits link region: revert to current route image, or all muted if there is no active route. Do not reset while moving between adjacent menu items except through the normal immediate transition to the new one.
- Prefer two precisely aligned layers of the same image: pregraded monochrome base + color image above with opacity animation. This keeps transitions clean and avoids animating expensive full-screen filters. If using a filter, limit it to the actual tile and profile performance.
- Target muted grade: grayscale 0.85–1, brightness 0.60–0.78, subtle navy tint; active grade: natural color, brightness 0.95–1.0. Image reveal is an eased opacity crossfade, 320–420ms, with optional tiny internal scale from 1.02 to 1.00 only if it matches live comparison. No image-frame motion on hover; no spin, tilt or giant zoom.

## 07 — Text hover animation (critical)

A simple CSS color hover is unacceptable. Each row must exhibit a clipped, rolling text replacement and color change. Use per-character vertical motion with duplicates; test exact motion against the reference recording before finalizing.

### Required row structure

```tsx
<a href={item.href} aria-label={item.label}
   aria-current={isCurrent ? 'page' : undefined}
   data-current={isCurrent} data-preview={isPreview}>
  <span className="service-label-ink" aria-hidden="true">
    <span className="service-label-clip">
      {graphemes.map((char, i) => (
        <span className="service-glyph-clip" key={i}>
          <span className="service-glyph-roll" style={{'--i': i} as React.CSSProperties}>
            <span className="glyph-original">{char}</span>
            <span className="glyph-hover">{char}</span>
          </span>
        </span>
      ))}
    </span>
    {isCurrent && <ServiceRouteStrike />}
  </span>
</a>
```

Use actual spaces (or nonbreaking visual spaces) and preserve kerning as closely as practical. Segment graphemes with `Intl.Segmenter` or an equivalent safe fallback. The anchor has one accessible name. Duplicate glyphs are decorative only. Use the measured font metrics to avoid clipping ascenders/descenders and to preserve one line.

```css
.service-label-ink { position: relative; display: inline-block; }
.service-label-clip { display: inline-flex; overflow: clip; white-space: nowrap; }
.service-glyph-clip { display: inline-block; height: 1em; overflow: hidden; }
.service-glyph-roll { display: flex; flex-direction: column; height: 100%;
  transform: translateY(0); transition: transform 360ms cubic-bezier(.22,1,.36,1);
  transition-delay: calc(var(--i) * 12ms); }
.service-glyph-roll > span { flex: 0 0 100%; line-height: 1; }
.glyph-hover { color: var(--svc-hover); }
a[data-preview="true"] .service-glyph-roll { transform: translateY(-100%); }
```

Illustrative CSS contract: adapt markup and height to the existing font/layout. The original glyph goes upward behind the mask while the colored glyph enters from below. Do not animate `font-size`, width, padding, or row position. Text must remain legible and anchored while animating. Preserve character spacing; if per-character layout damages typography, use a shared word-width overlay with independently masked glyphs and compare visually.

Hover-in: start text roll immediately, first character to last, 10–14ms stagger, 300–380ms per glyph. Keep total under ~600ms for longest label. Hover-out: unwind without snapping, with short stagger or a same-direction wrap only if confirmed by live comparison. Cancel/retarget previous animation immediately when crossing multiple rows. Do not queue entrance/exit animations. Focus-visible gets equivalent preview motion and an accessible indicator; coarse pointer devices do not retain hover after navigation.

Color hierarchy: inactive label cream; hovered label lime/approved lime-hover; current label subdued cream when not hovered. Current route strike stays in bright lime, even while hovering another row. Do not dim all other links so much they become unreadable.

## 08 — Current service strike-through (signature interaction)

This is NOT CSS `text-decoration: line-through`, a straight horizontal bar, or an underline. Reference line is a single narrow bright-lime path that crosses the center of the selected label, runs horizontally, curves downward to a low plateau, rises back, then dips again near the right end. It resembles a simplified track-shaped stroke. Recreate that visual with an original inline SVG. The stroke is positioned on top of the letter layers and must not roll with them.

```tsx
<svg className="service-route-strike" viewBox="0 0 440 40"
     preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path pathLength="1"
    d="M2 9 H77 C92 9 96 31 115 31 H200 C220 31 221 9 241 9 H322 C342 9 345 31 363 31 H438"
    fill="none" stroke="currentColor" strokeWidth="3"
    strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
</svg>
```

```css
.service-route-strike {
  position: absolute; z-index: 2; pointer-events: none;
  width: 100%; height: .46em; left: 0; top: 50%;
  transform: translateY(-50%); overflow: visible; color: var(--svc-accent);
}
.service-route-strike path { stroke-dasharray: 1; stroke-dashoffset: 0; }
```

The sample is a geometry approximation derived from screenshot, not copied production SVG. Align its center to the actual visual cap-height midpoint, and target 2.5–3.5 CSS px stroke on desktop, 2–2.5px mobile. Stroke begins at the first visible glyph and ends at the last; scale to each label's natural width. It crosses the middle of the text (roughly 40–65% cap height), never the baseline. Draw from left to right using `stroke-dashoffset: 1 → 0` over 440–560ms with `power2.inOut`, on initial overlay open when the service route is current. Draw once, then keep it visible, not continuously pulsing.

**Persistent active state is route-based, not hover-based.** Hover on Oak & Rein while Truck Dispatch is current: Truck Dispatch keeps its lime stroke, Oak & Rein performs text roll/recolor, Oak & Rein image previews. Pointer exits: Truck Dispatch image resumes emphasis and its stroke never disappears. Clicking Oak & Rein navigates; reopening on that route shows its strike only. Never show two persistent strikes or a strike on a page unrelated to these four services. If the actual reference draws a transient hover stroke as well, verify visually first; keep it distinct from the persistent current-route marker and do not invent this extra behavior by default.

## 09 — Overlay entrance and exit choreography

Use existing GSAP setup if installed; CSS/WAAPI for glyphs is acceptable. Do not add multiple animation libraries, heavy 3D/WebGL, or ScrollTrigger for this fixed overlay. All timestamps below are implementation targets pending live measurement.

| Time from open | Layer / action | Motion |
|---|---|---|
| 0ms | overlay mount, page scroll lock | immediately establish dialog and opaque navy layer; controls available |
| 0–420ms | overlay backdrop | directional reveal from top using `clip-path: inset(0 0 100% 0) → inset(0)` or equivalent mask; no generic opacity-only modal |
| 70–500ms | two gallery columns | rise from below (+10–14vh) to fixed staggered positions; second column delayed 60ms; overflow clipped |
| 120–470ms | menu rows | clipped upward reveal from +100% Y to 0, stagger 55–65ms, ease out |
| 210–500ms | contour background | subtle opacity reveal, no bouncing |
| 250–650ms | current route stroke | left-to-right draw, may overlap link entrance |
| 250–560ms | bottom utilities | small +10px Y to 0 and opacity 0 → 1 |

Use `power3.out`/`cubic-bezier(.22,1,.36,1)` for entrances and `power2.inOut` for masks. Main interaction should settle within ~650ms, but never block early clicks or X. If live recording shows a different direction or reveal sequence, replace these proposed values with the measured sequence, retaining the required composition.

Close: reverse the choreography in 300–420ms with compressed stagger, then unmount/release inert and restore scroll. X responds immediately. If user closes during entrance, reverse from current progress, not from the completed state. For route selection, use the current site router and existing page transition; do not hard reload or implement a new loader for this task. Keep old overlay until navigation is initiated safely; release on navigation success/error, with an error path that leaves usable controls. Avoid overlay flash when switching routes.

## 10 — Route mapping and state architecture

The four display entries are locked. The actual hrefs must come from the existing app route table and approved brand destinations; do not blindly create `/oak-and-rein`, `/jz`, or `/quantara-financials` or delete old routes. Existing `/truck-dispatch`, `/technology-services`, and `/finance-accounting` are possible mappings for Truck Dispatch, JZ and Quantara respectively **only if present and semantically approved**. Oak & Rein destination must be resolved from the existing brand configuration. If it is external, use the approved URL and correct external-anchor behavior. If no destination exists, flag it explicitly as an integration blocker before declaring completion. Never use `href="#"` or silently invent links.

```ts
type ServiceId = 'truck-dispatch' | 'oak-rein' | 'jz' | 'quantara-financials';
type ServiceNavItem = {
  id: ServiceId;
  label: string;
  href: string;
  external?: boolean;
  matchRoute?: (pathname: string) => boolean;
  imageSrc: string;
  imageAlt: string;
};
// Single source of truth used by gallery, link rows, and route matching.
// Resolve currentId from actual router state; never store it as a hover state.
// previewId = hoveredId ?? keyboardFocusedId ?? currentId ?? null
```

State: `phase: closed | opening | open | closing`; `currentId`, `hoveredId`, `keyboardFocusedId`, `previewId` derived; focus-origin ref and scroll-lock ownership. Use boundary-aware route matching for nested internal pages (do not match unrelated prefix paths). External destinations cannot be marked current on Vordec unless an approved corresponding internal page is active. Back/forward, deep links and reload must compute current marker correctly. On close reset transient preview and animation handles, not route state.

## 11 — Secondary elements / bottom utility links

**LOCKED OVERRIDE — NO SECONDARY LOGO OR MONOGRAM.** Completely omit the decorative identity mark beneath the four main service links. Do not render `V.`, a Vordec monogram, secondary wordmark, emblem, badge, icon, tagline, or replacement ornament in this area on any viewport. Remove its component, reserved container and animation timeline entries; retain the open negative space naturally between navigation links and bottom utilities. Keep only the existing official top-left header logo. This rule overrides any reference-site secondary mark and earlier visual mockup.

Use existing Contact / Business Enquiries link centered near bottom and existing approved social links below in a compact horizontal row. Use the site's actual labels and destinations. No fabricated social accounts; omit absent links. Preserve existing footer and legal pages. Utilities must not compete with the four primary entries.

## 12 — Responsive behavior

- `>= 1100px` with enough height: full 2-column editorial layout described above. For wide but short windows, reduce font/vertical gaps and allow internal dialog scrolling if content cannot fit; never cover close control or utility links.
- `768–1099px`: preserve two halves where longest label fits; use 44/56 split, smaller typography and gallery proportions. If the font would become too small, stack instead. Use content-fit testing, not arbitrary device names.
- `<768px`: touch-first full-screen overlay. Existing logo and close button at top; CTA retained if it fits, otherwise placed within utility area. Four large uppercase labels shown first, no horizontal overflow, no forced device rotation. Center text; use `clamp(24px, 7vw, 46px)` as starting point and fit longest label. Current strike scales with text. Beneath links, show the four service tiles in a compact staggered 2×2 grid, crop rather than distort, preserving mapping. Tap link navigates immediately (no two-tap hover trap). Current route image remains emphasized. On mobile where no hover exists, all images stay muted except current route. Support vertical scrolling within overlay to see all content; close remains visible, safe area respected.
- `prefers-reduced-motion: reduce`: instant or <=120ms opacity transition, no stagger, glyph roll, clip reveal, image zoom or stroke draw. Retain correct colors, active path, service selection and all controls.
- Use `100dvh` with fallback, `env(safe-area-inset-*)`, and test iOS Safari dynamic toolbar. All interactive controls at least 44×44px. No horizontal scrollbar at 320px.

## 13 — Accessibility and performance

Use a dialog with proper modal semantics (native `<dialog>` or existing accessible modal implementation), labeled Services navigation, with a real `<nav>` inside. Focus enters on keyboard/click opening, is trapped within modal; on hover opening ensure focus is not unexpectedly stolen until interaction enters, while still providing modal focus management (if modal opens while keyboard focus is in background, move it to the close or first item). Restore focus to Services on close unless navigating to new route. Mark background inert and handle Escape. Visual duplicate glyphs, decorative SVGs and duplicate image layers are hidden from assistive tech; expose each meaningful image at most once, or mark all purely decorative if links provide equivalent meaning.

Use pointer media query `(hover: hover) and (pointer: fine)`. Focus-visible is separate from pointer hover and must work without mouse. No inaccessible `div` pretending to be link. No hover-only navigation. Keep adequate contrast (4.5:1 normal text, 3:1 large text/essential non-text UI as applicable). Never depend solely on hue to communicate current page; stroke and `aria-current` supplement it.

Use transform/opacity whenever practical. Preload/decode small nav images on idle or Services intent using the existing image optimization pipeline, not at the cost of home hero LCP. Use stable image dimensions and no giant duplicate downloads; color and muted copies share URL if same asset. Mount animations on open and kill/revert on close/unmount; remove listeners, timers and scroll locks. Avoid DOM-measurement on every hover; calculate typography on resize/font readiness. Target 60fps where device permits, no unnecessary looping animations. Ensure site still operates when animations fail.

## 14 — Integration contract for Cursor

1. Inspect repository before edits: `SiteHeader`, nav config, existing motion utilities, smooth-scroll provider, CSS tokens, service routes, brand assets, contact/project wizard, and portal stacking order. Record the resolved paths/tokens/links in implementation summary.
2. Build a single reusable `ServicesOverlay` with `ServiceNavLink`, `ServiceRouteStrike`, and `ServiceImageGrid` components (adapt names to project conventions). Use existing React/Next/TypeScript setup if present. Do not migrate frameworks.
3. Wire shared `SiteHeader` trigger. Keep other menu links and header behavior unchanged. Resolve true current route from router.
4. Implement desktop layout and image grading first; compare screenshot at equivalent viewport. Then implement glyph rolls, active SVG, preview state, opening/closing choreography and responsive rules.
5. Reuse current asset library; report missing assets and route destinations, not silent placeholders. Keep the scope strictly limited to navigation and any essential supporting files.
6. Use existing GSAP/CSS animation conventions, teardown, and accessibility primitives. Do not add ScrollTrigger for menu hover. Respect the existing Lenis/smooth scroll integration if used.
7. Run TypeScript, lint and production build using project commands; run browser interaction tests and record visual comparison. Do not state tests passed unless actually executed.

## 15 — Acceptance tests (all required)

- [ ] Services hover and click open the identical full-screen overlay on desktop; touch tap and keyboard activation work.
- [ ] Overlay opens from every public route, with existing header, logo, project CTA and close button in proper position.
- [ ] No `V.` or secondary brand mark, badge, emblem, tagline, or replacement decoration beneath service links on desktop or mobile; only the top-left official logo remains.
- [ ] Exactly four rows, correct order and labels, no flight-booking entry.
- [ ] Four staggered rectangular media slots on left; dense centered text stack on right; contour lines and utility positions reflect screenshot.
- [ ] Images are service-specific, existing approved assets where available; correct image highlights for every row.
- [ ] Hovering each row produces visible clipped per-glyph rolling text and color transition; not merely a fade or CSS underline.
- [ ] Current-route curved lime SVG crosses the actual text, remains visible while a different row is hovered, and persists after preview exits.
- [ ] Current route marker follows actual navigation, nested routes and back/forward; no marker on unrelated pages.
- [ ] Every href is correct; no dead links, empty anchors or invented brand route. External links behave as approved.
- [ ] Rapid sweeps across four rows, repeated opening/closing, close during entrance, and navigation during hover do not queue animations, flash, or leave a scroll lock.
- [ ] Correct focus trap, Escape, focus restoration, semantic navigation and reduced-motion support.
- [ ] Test 1920×950, 1440×900, 1280×720, 1024×768, 768×1024, 390×844 and 320×568, including short landscape viewport; no clipping of text, horizontal overflow or inaccessible close control.
- [ ] Existing website pages, legal links, footer and Start a Project wizard remain unchanged outside requested navigation.
- [ ] Provide before/after open screenshots and a desktop interaction recording: open, hover each of four links, exit hover, close, and reopen on a current service route. Compare original live menu side by side; adjust exact timing and reveal direction. Provide mobile recording separately.
- [ ] Report actual build/lint/typecheck results, route mapping, asset reuse, and any unresolved discrepancy. Do not mark implementation complete if reference-motion verification, link resolution or required asset checks fail.

## 16 — Reference sources

- Primary site and navigation markup: https://landonorris.com/
- Primary visual evidence: user-supplied screenshot `image(4).webp`.
- Full-screen navbar reference: https://navbar.design/navbars/lando-norris
- Technical analysis (clipped doubled labels and hover recolor): https://github.com/coroboros/research/blob/main/articles/award-winning-websites-2025-2030/archetypes/immersive-cinematic.md
- Technical explanation of text motion: https://syntax.fm/videos/this-website-is-insane-stack-explained/transcript (text effects chapter) and https://syntax.fm/videos/can-we-recreate-this-lando-norris-text-effect/transcript (general site text effect).
- Motion collection / linked gallery behavior: https://www.ripplix.com/apps/lando-norris-ui-animations

**Final instruction:** Do not deliver a generic mega menu that merely resembles the reference. The visual benchmark is a full-viewport, two-sided editorial menu, staggered service photographs, large clipped rolling text with lime hover recolor, and a route-persistent curved strike-through. Retain Vordec's brand and existing website architecture. Implement, compare, tune, and report rather than claiming unverified pixel-perfect parity.
