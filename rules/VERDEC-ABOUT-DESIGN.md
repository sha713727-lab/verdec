# VERDEC — ABOUT US / STRICT DESIGN & MOTION CONTRACT

**Reference:** https://mkvision.studio/over-ons/  
**Technical reference:** https://mkvision.studio/projecten/mkvision-studio/  
**Audit date:** 2026-12-07  
**Target:** existing VERDEC About Us route (resolve actual route from repository; default `/about` only if absent).  
**Audience:** Cursor / implementation engineer.  
**Priority:** P0, reference-led implementation; no generic redesign.  
**Status:** content and media audit complete; browser-measured geometry and motion parity pending mandatory local capture.

---

## 0. Read this before writing any code

Implement the VERDEC About Us page with the editorial structure, compositional rhythm, interaction hierarchy and motion quality of the supplied reference. Adapt the content to VERDEC's four departments: Flight Booking, Dispatch, Web Hosting and Technology Services. This is not a request to imitate MK Vision's business, use its logo, reuse its people, or copy its website source. Rebuild independently with VERDEC assets and content.

**Mandatory rules:**

1. Do not turn the page into a generic hero + four cards + CTA template. Preserve the reference's actual sequence, relative proportions, image-led storytelling, typography emphasis, negative space, and transitions.
2. Inspect the existing repo, root rules, `.cursor/rules`, any `rules/` directory, design tokens, local fonts, shared header/footer, animation providers, asset library and package manifest before altering files. Existing approved VERDEC brand rules win on brand-specific colors, fonts, logos and names. Use `VERDEC` as requested here; if the repo uses another approved spelling, report the discrepancy instead of silently renaming the entire project.
3. Only change About Us and narrowly scoped shared components that must support it. Do not redesign the Home, Services, service details or other routes. Do not add duplicate global headers, footers, smooth-scroll providers or loaders.
4. Live reference capture in Section 2 is a hard gate. The accessible page extraction did not expose computed CSS, rendered layout, source JS or actual hover/scroll timing. The proposed numeric specifications below are **implementation defaults, not claimed measurements**. Replace them with measured values where the reference differs; document each override.
5. Do not use arbitrary fade-up on every element. Every motion must have a named trigger, target, initial state, final state, ease, duration, behavior on reverse scroll, touch fallback and reduced-motion behavior.
6. Do not add effects just because they look fashionable. No gratuitous blur, cursor trails, scroll-jacking, glassmorphism, gradient overlays, 3D cards, particle effects, fake loading delays or noisy animations. Only implement a reference-observed effect or an explicitly approved design adaptation defined here.
7. No remote reference asset hotlinks, copied third-party portraits, client logos, quotes, portfolio counts or unsubstantiated claims. All shipped media must be owned/licensed for VERDEC. No fake client reviews, invented employees, guaranteed uptime, misleading travel affiliations or operational promises.
8. Do not mark the task complete until the acceptance matrix in Section 14 is passed and evidence is saved. If the reference cannot load, implement only the documented provisional version and mark the reference-dependent tasks blocked. Never claim pixel-perfect parity without screenshots and motion comparison.

### Evidence labels

- **[V] Verified** — present in the retrieved reference page, directly retrieved reference imagery, or the studio's own published technical case study.
- **[D] Design decision** — explicit VERDEC adaptation or initial implementation parameter. Not a measurement of the reference.
- **[M] Measure** — requires a live interactive browser on the implementation machine. The measurement supersedes a proposed default except for VERDEC brand, content, accessibility and safety requirements.

## 1. Audit findings and section map

The accessible reference has an unusually editorial page order. It uses an animated introductory interface, a menu with service/project subnavigation, a headline-led opening and studio photo, a story block, six values, two individual profiles and a partner profile, a five-part explanation of its working model, an Instagram callout, four statistics, a multi-image gallery, work/portfolio heading, testimonial collection, contact/qualification interface and footer. [V]

The reference's case study explicitly names GSAP, ScrollTrigger, responsive image behavior tied to scroll direction, staged text entrances, page color configuration and `prefers-reduced-motion`. [V] The exact JS timelines, easing curves, animation splits, pin distances, cursor behavior, CSS colors, font files and breakpoint layout are not available from the extracted document. [M]

There is a version discrepancy across available snapshots: an older indexed copy describes a scroll-led benefits section, whereas more recent page extraction exposes five benefit entries, numbered 01–05 in one snapshot, with connective operators and no scroll instruction in another. The footer also appears in two variants: service selection with choose/drag interaction followed by a compact contact/footer, or a contact panel plus service chips and grouped footer links. **Use a single live capture as the source of truth; do not combine the two designs.** [M]

| ID | Reference structure [V] | VERDEC content [D] | Key parity inspection [M] |
|---|---|---|---|
| G0 | Intro / loading counter | VERDEC, four departments | Character sequence, cover, exit, counter, repeat policy |
| G1 | Header, menu, nested submenus | Existing nav + Services | Header position, overlay origin, link reveal, back/close, hover previews |
| A01 | About label, metadata, large heading, opening image | Four departments, one direction | Headline wrapping, offsets, reveal mask, image aspect, parallax |
| A02 | Story / supporting heading, copy and studio image | Our story | Two-column ratio, reading order, image clipping/scroll |
| A03 | Values heading, six value entries | Six operating principles | Grid/list geometry, divider treatment, entry and hover states |
| A04 | Two portraits and third partner item | Our people / specialists | Card stacking, duplicated labels, hover/reveal, biography visibility |
| A05 | Five differentiators | One group, practical execution | Static vs pinned layout, connectors, number transitions |
| A06 | Social/follow prompt | Follow VERDEC | Inline icon, underline, hover and position |
| A07 | Four stats separated by rules | Factual capability figures | Counter type, row/column layout, timing |
| A08 | Seven image occurrences | People, operations and services | Gallery topology, aspect ratio, offsets, scroll direction, crop |
| A09 | Portfolio/work introduction | Explore our work/services | Heading and link/button placement |
| A10 | Reviews, repeated entries, section title | Verified client feedback | Track layout, repeated items, motion direction, controls/pause |
| A11 | Contact selection / CTA | Department enquiry | Chip click/drag, steps, actual form routing |
| G2 | Footer and social/legal links | Existing brand footer | Wordmark, position, entrances, top action |

No additional testimonial widgets, pricing tables, giant service catalogues or invented sections. If live capture shows A06–A09 overlapping or nested in a single composition, reproduce that composition instead of making each a separate full-viewport section.

## 2. Mandatory live reference audit (before implementation)

Run this in the developer's network-enabled browser. Use the installed Playwright/Chromium tooling if present; otherwise use Chrome DevTools and screen recording. Do not circumvent access restrictions. Use public page state only; inspect rather than copy the reference's code or media into production. Record date and exact URL. Save audit output under `.design-audit/verdec-about/reference/` (do not commit third-party screenshots or raw source to public repos).

### 2.1 Fixed viewport matrix

| View | CSS viewport | DPR for baseline |
|---|---|---|
| Wide desktop | 1920 × 1080 | 1 |
| Primary desktop | 1440 × 900 | 1 |
| Laptop | 1280 × 800 | 1 |
| Small laptop | 1024 × 768 | 1 |
| Tablet portrait | 768 × 1024 | 1 |
| Mobile primary | 390 × 844 | 1 |
| Mobile narrow | 320 × 740 | 1 |
| Mobile large | 430 × 932 | 1 |

Capture mobile using touch emulation, and separately test real iOS Safari/Android Chrome for viewport behavior. Keep browser zoom 100%. Wait for fonts (`document.fonts.ready`) and visible image decoding for settled captures; record loader from navigation before waiting. Avoid full-page screenshots as the only evidence: they miss sticky and scroll-dependent states.

### 2.2 Capture checklist

- Record initial load, first 2–3 seconds, loader at several progress points, hero settled, and return visit. Note when scrolling becomes available. Test with cache cold/warm and throttled network.
- Capture desktop header before/after scroll (both directions), menu opening, every nested submenu, hover previews, menu closing, Escape, backdrop click, keyboard tab, route change. Record focus behavior. Capture mobile open/close and tap-based submenus.
- Enumerate all meaningful section roots and identify their bounding boxes at settled layout. Record section top/bottom, margins, padding, display, grid templates, flex arrangement, sticky position, z-index, clip-path, border radius, colors and actual text line boxes. Inspect font family, loaded font weights, size, letter spacing and line height. Record viewport-relative formula where measurable across widths.
- Scroll slowly down and back up, record frames at 0/25/50/75/100% of each visible animation range and 60 fps video if possible. Capture each section entering and leaving viewport, including fast scroll and jumping via anchors. Inspect whether content pins, scrubs, translates independently, swaps states, changes background or reverses. Check overlapping sections and fixed/sticky elements.
- For every picture, record intrinsic size, visible frame size, object-position, clip/mask, initial/final scale and translation. Test whether images respond to scroll position or velocity/direction. Record whether image movement reverses naturally on upward scroll.
- For every interactive element, sample idle/enter/mid-hover/settled/leave and keyboard-focus state. Check button label movement, arrow rotation/translation, underlines, background fills, card reveals, profile overlays, social links, pointer appearance and native text selection. Hover-only behavior is not automatically expected on mobile.
- Determine if testimonial repetition means a marquee, carousel, two-column tracks, a static duplicated accessibility layout or something else. Measure loop distance, direction, pause, overflow, controls, and viewport adaptations. Check if contact chips are clickable/draggable, and capture next/back/error states without submitting external forms.
- Compare standard motion vs `prefers-reduced-motion: reduce`. Verify no content is inaccessible when motion is disabled.

### 2.3 Required data files (create in the repo before coding)

```text
.design-audit/verdec-about/
  reference/
    screenshots/{viewport}/{section}-{state}.png
    motion/{viewport}/scroll-down.webm
    motion/{viewport}/scroll-up.webm
    motion/{viewport}/menu-and-hover.webm
    geometry.json
    interactions.json
    assets.json
    notes.md
  implementation/
    screenshots/...
    motion/...
    comparison.md
```

`geometry.json`: include viewport, section id, computed box, container width, gutters, text line boxes, background/foreground, font settings, image frame, sticky/pin boundaries. `interactions.json`: each effect ID, selector/semantic target, observed states, start/end positions (px and normalized), duration, easing if observed, scrub/replay/reverse flags, touch/reduced behavior, and screenshot/video paths. Unknown values remain `null`; do not fabricate. `assets.json`: frame ratio, crop/focal point, source type, replacement filename. `notes.md`: footer and benefits version resolved, source limitations, measured overrides, and all unresolved effects.

Useful DevTools snippet: select the actual section or effect in Elements, then run (on the live reference only):

```js
const el = $0;
const s = getComputedStyle(el);
const r = el.getBoundingClientRect();
console.log(JSON.stringify({
  tag: el.tagName, className: String(el.className),
  x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height,
  display: s.display, position: s.position, top: s.top,
  padding: s.padding, margin: s.margin, gap: s.gap,
  grid: s.gridTemplateColumns, radius: s.borderRadius,
  color: s.color, background: s.backgroundColor,
  font: s.fontFamily, size: s.fontSize, weight: s.fontWeight,
  leading: s.lineHeight, tracking: s.letterSpacing,
  transform: s.transform, clip: s.clipPath,
  objectFit: s.objectFit, objectPosition: s.objectPosition,
  transition: s.transition, animation: s.animation
}, null, 2));
```

For scroll-triggered transforms, record the same element at multiple scroll positions. `getComputedStyle` alone does not reveal JS timeline definitions. Do not infer a library or an effect from repeated text alone. If available, use DevTools Animations and Performance panel to inspect timing and frames; do not depend on GSAP being exposed on `window`.

## 3. Design system / geometry defaults [D unless measured]

### 3.1 Brand and type

Use existing approved VERDEC color and typography tokens. Inspect local font files and `@font-face` registrations; do not import replacement fonts from Google Fonts or invent typography. Match the reference's scale, leading and character density with the closest approved family. Do not use the reference logo, type files or exact colors if they conflict with VERDEC's brand. Define semantic aliases scoped to the About page:

```css
/* Resolve actual values from repository tokens. These aliases are schematic. */
.verdec-about {
  --about-gutter: clamp(20px, 4.44vw, 96px);
  --about-max: 1680px;
  --about-gap: clamp(16px, 2.22vw, 40px);
  --about-section-y: clamp(72px, 9vw, 172px);
  --about-hero-type: clamp(58px, 8.9vw, 168px);
  --about-h2: clamp(40px, 5.5vw, 104px);
  --about-h3: clamp(23px, 2.1vw, 36px);
  --about-body: clamp(16px, 1.25vw, 20px);
  --about-label: clamp(12px, 0.9vw, 14px);
  --about-ease: cubic-bezier(.22, 1, .36, 1);
}
```

Baseline desktop at 1440: 64px outer gutters, 32px grid gaps, 12-column editorial grid, ~130px section padding, 128px hero type, 79px section titles, 18px body. Primary type line-height .94–1.02; display tracking -0.045em; h2 line-height .98–1.08; body 1.5–1.65 and 42–65 character measure. Align heading baselines and rules. These are starting values, not reference measurements. Measure and replace. Use fluid sizing and avoid arbitrary line breaks on smaller screens.

Surfaces: background, contrasting editorial section, foreground, muted ink, border and accent must map to actual VERDEC tokens. Use the reference's measured background sequence (light/dark/colored) with equivalent VERDEC colors. Accent only where functionally or compositionally justified. Radii and rule weights follow measured reference, default radius 0 for editorial imagery and 1px dividers. No automatic rounded rectangles for every content group.

### 3.2 Rhythm

Desktop baseline grid: 12 columns; tablet 8; mobile 4. Container max width 1680px unless measured otherwise. Use CSS Grid with `minmax(0,1fr)` and explicit column spans; no indiscriminate absolute positioning of all content. Use full-bleed imagery only where the reference is full bleed. Keep hierarchy: opening editorial headline, generous breathing room, alternating text/image density, smaller modular content, proof/gallery, then action. Do not force uniform section heights or centered headings. Preserve reference asymmetry and overlapping composition once measured. Mobile gutters 20px (16px at 320), gap 16px, section padding 64–88px. Minimum text contrast 4.5:1 normal, 3:1 large; keep accessible focus rings even where reference lacks them.

## 4. Page composition — implementation contract

The following copy is original VERDEC content [D]; use actual repo content if already approved. Layout dimensions are provisional until capture. Keep the same narrative order as Section 1, with no duplicated global chrome.

### G0 — Entrance / preloader

[V] Reference contains separated intro letters, four disciplines and a percentage. [M] Exact screen geometry, text choreography, exit direction, first-visit policy.

[D] Reuse approved global loader if one exists. If adding a matching About-entry state, compose an overlay with VERDEC wordmark, compact department labels and meaningful progress. Suggested headline “Built to move businesses forward.” The number tracks actual essential readiness (fonts + critical hero media) and reaches 100 only when ready or a fail-open timeout. No fake minimum load duration. Initial cover appears immediately; settle label 0.45s, stagger 0.035s, exit mask or transform .65s, `power3.inOut` after readiness. Cap blocking at 2.5s; error -> usable page. On warm internal navigation prefer a short page reveal if observed, not a full intro on every click. Skip entirely with reduced motion. Restore body scroll in all paths, including unmount.

### G1 — Header / navigation

[V] Reference has a studio logo, compact contact action, menu, nested services/projects, back control, social/legal links and menu close. [M] Fixed vs sticky, layout on scroll, background contrast, menu geometry, hover-preview behavior.

[D] Keep existing header and approved VERDEC nav labels. If reference menu behavior requires adaptation, create a shared-compatible variant. Logo home link, contact CTA, button with `aria-expanded`, service list: Flight Booking, Dispatch, Web Hosting, Technology Services. Existing routes only. Desktop nested panel supports click and keyboard; do not require hover. Use backdrop/overlay and staged list entrances; provisional open .6s, links .45s with .055s stagger, close .4s, submenu transition .35s. Animate menu icon and label only if reference demonstrates it. Maintain focus trap, Escape, back action and focus return. Lock scroll only while open, restore previous position, mobile menu internal scrolling. Pointer hover preview only if observed; load owned preview thumbnails on demand. Avoid page content shifts.

### A01 — Editorial opening

**Eyebrow:** About VERDEC  
**Metadata:** Four departments · One direction  
**Headline:** We connect ambition / with execution.  
**Media:** `about-hero-operations.webp`

[V] Opening metadata, oversized headline, linked image; referenced opening media is a 1000 × 750 (4:3) workplace photograph with two people facing a large screen. [M] Actual visual split, crop, line breaks and frame placement; media intrinsic ratio is not frame ratio.

[D] Default: left-aligned heading with intentional two-line wrap; align metadata and label with grid; headline uses about hero token, no additional paragraph/button unless measured. Use a high-impact framed real VERDEC operations photo under or alongside the title based on measured composition. Suggested frame 4:3 or reference measured crop; no default full-screen background hero. Keep text and image visually balanced. Initial label opacity 0/y12 -> 1/0 .45s; headline lines y105% -> 0 in clipped line wrappers .85s, stagger .095s; photo mask reveals after first title line begins (.9s) and then internal parallax, not the outer frame. Eager hero image with correct `sizes` and intrinsic dimensions. No animation causing layout shift.

### A02 — Story and studio image

**Label:** Our story  
**Heading:** Different disciplines. / One shared standard.  
**Lead:** We bring travel, logistics and digital infrastructure together through coordinated expertise.  
**Body:** VERDEC brings specialist teams together across flight booking, dispatch, web hosting and technology services. We focus on clear communication, practical solutions and reliable execution, with each department contributing its own expertise.  
**Media:** `about-story-team.webp`

[V] Reference has story label, prominent headline, short lead, longer copy and a separate studio photograph (1000 × 563, ~16:9). [M] Heading versus prose columns, media frame, offsets and parallax. [D] Baseline 7/5 column split for headline vs copy; image beneath or adjacent as measured. Large landscape photo with authentic meeting/work scene. Reveal heading by line, lead/body as distinct groups, not word-by-word on long paragraphs. Trigger top 82% for heading, top 85% for prose, image reveal top 86%. Internal image translates ±5% across viewport, no blank pixels. If reference uses a direction/velocity effect, use Section 6.4 only after confirming.

### A03 — Values

**Label:** What matters to us  
**Heading:** Good work starts with clarity, and lasts because of care.

| Item | Copy |
|---|---|
| Collaboration | We keep communication direct and decisions clear. |
| Practical thinking | We choose solutions that fit the task, without unnecessary complexity. |
| Continuous improvement | We review our processes and look for ways to improve them. |
| Quality | We pay attention to the work from first contact to delivery. |
| Attention to detail | Small details matter in travel, logistics, infrastructure and technology. |
| Accountability | We aim to take responsibility for the work we undertake. |

[V] Six short title/paragraph pairs. [M] Determine exact grid/list and whether entry cards have interaction. [D] Start with 3×2 grid on desktop, 2×3 tablet, 1×6 mobile, thin rules only if consistent with reference. Do not insert icon illustrations by default. Each item has heading and 2–3 lines max. Match reference border/spacing. Reveal ordered groups with y24 -> 0, opacity 0 -> 1, .55s, stagger .07. If observed hover changes, reproduce; otherwise static items have no pointer cursor or fake hover button treatment.

### A04 — People and specialists

**Heading:** The people behind VERDEC.

[V] Two distinct monochrome portraits, each with repeated name/role in extracted DOM, bio and LinkedIn link; third partner/support profile without a portrait link in extraction. First image 1000 × 667 (~3:2), second 750 × 1000 (3:4). [M] Whether duplicate labels are overlay/backface/responsive states, actual gallery/card ratios, hover motion and third item treatment.

[D] Do not invent names or publish AI faces as staff. Use two approved staff photos and factual roles/bios; if unavailable, use clearly labeled department/working-team cards without fabricated personal identity. Third item “Specialist network” with approved description or omit publication if the network cannot be confirmed. Preserve reference three-item composition using non-person-specific placeholders in development only. Avoid stock headshots. Portraits in consistent monochrome photographic grade if brand permits. Align visible crop to eyes/upper body and preserve headroom; match the measured reference asymmetric frames. If hover reveals profile information, animate overlay/mask .45s and name/role .3s with clip; accessible bio must also open via keyboard or touch button. If reference shows static bios, keep them visible and do not invent flip cards. Link only to real approved profiles; hide unavailable link rather than `#`.

### A05 — Why VERDEC / five-part operating model

**Label:** Why VERDEC?  
**Heading:** Four disciplines. / One connected approach.

| No. | Title | Description |
|---|---|---|
| 01 | Connected expertise | Four distinct service areas within one organization. |
| 02 | Direct communication | Speak with the team responsible for your enquiry. |
| 03 | Practical solutions | We focus on the requirements of the task and clear next steps. |
| 04 | Technical capability | We use appropriate tools, processes and technology for the work. |
| 05 | Long-term thinking | We aim to build relationships that can evolve with changing needs. |

[V] Five benefit entries; one retrieved variant uses + and = between numbered items. Older version presents scroll instruction. [M] Determine actual live topology; **do not implement both**.

- **Mode A (live layout static/numbered):** match the measured row/grid/stack, numbers and connectors only where observed. Each group reveals in reading order. Connectors must not become buttons. Mobile uses same reading order.
- **Mode B (only if live page pins or swaps panels):** heading stays in the observed fixed/sticky position, 5 panels progress with scroll. Provisional scene distance 4 × 70vh for 5 states, pin top at measured header offset, one transition per 25% progress. Use `scrub: .6` and no independent snapping unless observed. Active panel enters y18/opacity0 and previous exits y-18/opacity0 over 12% of each segment; numbers/connectors update in sync. Avoid stacked pinned parents, blank space, and duplicate content in DOM. Upward scroll reverses the same timeline. At small screens / reduced motion, render readable five normal-flow panels unless mobile reference proves safe equivalent behavior.

### A06–A09 — Social, statistics, photo gallery and work introduction

[V] The latest retrieved page contains a social-follow callout, four labeled numbers separated by rules, seven image occurrences, then an introduction to work with projects action. [M] Section nesting, visual stacking, transitions, image positions, and actual counter/gallery movement.

**A06:** “Follow what we’re building.” Use verified VERDEC social links. If none are configured, retain development placeholder only and hide invalid public link. Match measured text/arrow treatment.

**A07:** Four facts, avoiding borrowed proof or unsupported numbers:

| Display | Label |
|---|---|
| 4 | Service departments |
| 1 | Shared brand |
| 2 | Operational disciplines |
| 2 | Digital disciplines |

The last two represent flight booking/dispatch and hosting/technology respectively; replace with stronger verified business metrics when available. Do not use MK Vision's 17 project count or 24/7 monitoring claim. Keep labels visible and separators aligned. If reference counts up, animate integer value 0→target once, .9s, `power2.out`, `font-variant-numeric: tabular-nums`, preserve width, render final numbers directly for reduced motion/no JS. If not, use static numerals with measured reveal. Never read out every increment to screen readers.

**A08:** Gallery must feel like a cohesive real business, not unrelated stock collages. Seven slots to mirror observed image occurrences; only duplicate a visual if the measured composition intentionally repeats it. See asset manifest. Match reference's exact relative frame sizes, order, whitespace, overlap, visible crop and layering. Provisional editorial composition: alternating large landscape and portrait frames on 12-column grid, with modest vertical offsets; actual topology MUST come from capture. Do not use masonry or auto marquee unless observed. Animate inner media separately from its reveal mask; if reference changes image position with scroll direction, preserve that relationship. Mobile: normal flow unless measured horizontal scroll; do not hide service imagery to fit viewport.

**A09:** Label “Built for real needs.” Heading “Work that moves / businesses forward.” CTA “Explore our services” or “View our work” only if a real portfolio route exists. This is a proof-to-action transition, not an added four-card service catalogue. Use heading and CTA position measured from reference. Show actual projects only if available and approved.

### A10 — Client feedback

**Label:** Client feedback  
**Heading:** What our clients say.

[V] Reference includes testimonial entries repeated in extraction, initials/attribution/roles, and a project CTA. [M] Repetition does not prove marquee; inspect track orientation, motion, layout and responsive version.

[D] Only real, permissioned VERDEC testimonials. Use content schema `{id, quote, name, role, company, permission}`. If data absent, show a clearly marked empty state in development and omit testimonial collection from production until approved (report this parity exception); do not invent quotes or clients. Match measured card count and density. If live reference has continuous tracks, use duplicated visual copies with `aria-hidden=true` and no focusable elements, measure actual original track extent including gaps, and translate linearly by that exact extent; provisional speed 28px/s horizontal or 20px/s vertical, direction per captured reference. Pause on hover/focus, offscreen, background tab and reduced motion. Provide a visible accessible pause control for continuously moving content, even if reference omits it. If live reference uses a controlled carousel, implement actual prev/next, drag only if observed, keyboard, no accidental click after drag; static fallback on touch/reduced motion. Do not auto-rotate quotes before they can be read.

### A11 — Contact / service qualification

[V] Recent extraction includes choosing or dragging service options and a next action, followed by compact contact CTA; another snapshot exposes contact details, chips and a different CTA. [M] Use current live variant and measured layout.

[D] Heading “Tell us what you need.” Choices: Flight Booking, Dispatch, Web Hosting, Technology Services, Not sure yet. Use only actual supported options; optional subservices sourced from existing service routes. If drag target exists, click/tap and keyboard must perform the same selection (drag not mandatory). Chip selection uses button or checkbox semantics with a visible selected state; provisional state transition .2s, moving chip .35s. Next is functional and routes to existing contact form or next step with selected service preserved. Never submit to MK Vision. Error state is inline and linked to field; back restores choices; contact form uses real approved integration or clearly labeled non-submitting development state. No invented phone/email/address/hours, no unsupported availability status. CTA “Start a conversation.” No dead links. On mobile chips wrap naturally without horizontal page overflow.

### G2 — Footer

Reuse actual VERDEC footer, with measured reference-like arrangement only if permitted by repo rules. Match live reference's footer variant (do not combine), typography/wordmark emphasis, nav grouping, line rules and social/legal links. Footer links and back-to-top are real; smooth scroll only with motion preference allowed. No copied awards, uptime labels or copyright from MK Vision. Oversized wordmark if and only if reference shows it; use approved VERDEC vector or text.

## 5. Asset direction and placement contract

These are reference source-file ratios, not measured display frames: 4:3 opening/workplace, ~16:9 studio, ~3:2 first portrait, 3:4 second portrait, additional gallery mostly 4:3 with a portrait occurrence. [V] Directly retrieved reference photos show warm contemporary workspaces, collaborative screen-based activity, detail/brand imagery and high-contrast monochrome portraits. Adapt photographic language, not the identity of the studio. No third-party assets shipped.

| Asset (proposed under `public/images/about/`) | Master export | Placement / focal point |
|---|---|---|
| about-hero-operations.webp | 2400×1800 | A01: authentic operations workspace, 2 people near screen; focal 55% 50% |
| about-story-team.webp | 2560×1440 | A02: collaborative work, naturally lit, focal 55% 45% |
| about-person-01.webp | 2400×1600 | A04: approved staff photo, monochrome, focal face 50% 38% |
| about-person-02.webp | 1800×2400 | A04: approved staff photo, monochrome, focal face 50% 35% |
| gallery-01-team.webp | 2000×1500 | A08: team meeting, natural gestures |
| gallery-02-dispatch.webp | 2000×1500 | A08: dispatch operator with realistic map/coordination screen |
| gallery-03-travel.webp | 2000×1500 | A08: travel booking workspace, no false airline branding |
| gallery-04-hosting.webp | 2000×1500 | A08: real hosting equipment/approved facility, or illustrative infrastructure clearly contextualized |
| gallery-05-technology.webp | 2000×1500 | A08: developer at workstation, realistic UI, no private data |
| gallery-06-detail.webp | 1600×2133 | A08: portrait-format hands at work, device or office detail |
| gallery-07-workspace.webp | 2000×1500 | A08: coherent office/environment closing image |

Exact directory may change to repo conventions; retain a deterministic slot→asset map in `about-content`/manifest. Never assign random images from a shared array by index. Confirm each section's specific file and responsive crop using screenshots. Use owned/licensed photos, preferably existing real VERDEC office and staff photos. If generated/stock illustrations are used, avoid representing them as actual employees, fleet, partners, data centers or facilities. No visible competitor marks, watermark, fake brand signage, nonsensical dashboards or confidential information. Master ≥ target dimensions, AVIF/WebP responsive variants (480, 768, 1280, 1920, 2400 widths as appropriate, no upscaling), preserve sharpness and crop. Only first-screen image eager; lazy-load others with width/height/aspect-ratio reserved. Mobile art-direction crop if measured. Keep image focal point in frame throughout transform; use separate wrapper and inner image. If assets absent, report exact missing file and use neutral development placeholders only, never broken images or external hotlinks. This MD specifies assets; it does not bundle them.

## 6. Motion system — strict initial implementation values [D]

GSAP + ScrollTrigger are verified for reference [V]. Existing implementation may already provide them. Use the same approved stack; no parallel animation engines or duplicate RAF loops. Only add Lenis/smooth scrolling if repo already uses it or live capture proves necessary and it does not impair native scrolling. Never assume reference uses Lenis. Do not use CSS `scroll-behavior: smooth` on user wheel/touch. Section-specific motion overrides global defaults only where measured.

### 6.1 Motion register

All time values below are seconds. A `once` reveal stays shown after entry; scrub effects reverse. All entrance animations start from visible fallback markup and apply hidden state only after scoped JS initializes. No JS = readable content.

| ID | Target/event | Initial → final | Timing/ease | Scroll / reverse |
|---|---|---|---|---|
| M00 | Loader exit | cover → measured offscreen/clip | .65 power3.inOut | readiness; not on scroll |
| M01 | Hero title lines | yPercent 105 → 0, opacity 1 | .85 power4.out; .095 stagger | intro once |
| M02 | Small label/meta | y 12, opacity 0 → 0,1 | .45 power2.out | intro or top 88%, once |
| M03 | Section heading lines | yPercent 105 → 0 | .78 power3.out; .075 stagger | top 82%, once |
| M04 | Body group | y 20, opacity 0 → 0,1 | .55 power2.out; .065 stagger | top 85%, once |
| M05 | Image reveal | clip inset bottom 100% → 0%; inner scale 1.06 → 1.0 | .9 power3.inOut | top 86%, once; separate nested inner layer |
| M06 | Image parallax | inner yPercent -5 → +5 (direction measured) | ease none; scrub .55 | top bottom → bottom top, reverse |
| M07 | Value/profile entrance | y 24, opacity 0 → 0,1 | .55 power2.out; .07 stagger | group top 85%, once |
| M08 | Profile hover (conditional) | overlay/bio initial → visible; image scale 1 → 1.035 | .45 power3.out | pointer/focus; reverses .35 |
| M09 | Benefits scene (conditional) | 5 states with active panel handoff | scrub .6 | measured pin range, reverse |
| M10 | Statistics (conditional) | 0 → integer target | .9 power2.out | top 80%, once |
| M11 | Gallery | per-frame reveal + internal parallax | .9 mask; scrub .55 | per-frame trigger, reverse parallax |
| M12 | Review tracks (conditional) | x/y 0 → negative measured loop length | linear; distance/speed | loop; pause and resume |
| M13 | CTA label roll (conditional) | yPercent 0 → -100; second label enters | .32 power3.out | hover/focus; reverse |
| M14 | Arrow / underline | x/y offset 0 → 4px or underline scale 0→1 | .24 power2.out | hover/focus; reverse |
| M15 | Menu | measured overlay closed → open | .6 panel; .45 links; .055 stagger | explicit toggle, reversible |
| M16 | Chips/qualification | idle → selected; step exit/enter | .2 state; .35 step | click/tap/keyboard |
| M17 | Footer heading/CTA | same as M03 or measured | .78 power3.out | top 85%, once |
| M18 | Page exit/entry (conditional) | measured cover or transition | .45 exit/.55 enter | route only if observed; fail open |
| M19 | Directional image response (conditional) | velocity/direction-sensitive offset → settle | scrub + bounded easing | reverses on scroll; see 6.4 |
| M20 | Background transition (conditional) | prior theme → next theme | .45 color or measured scrub | section crossing; restore on reverse |

For all conditional effects: absence in live reference means **do not add** unless separately approved. In particular, no unverified custom cursor, magnetic movement, blur, rotating icons, scroll progress bar, pin, marquee or page wipe.

### 6.2 Typography reveal mechanics

Use existing GSAP SplitText if available, otherwise implement semantic line wrappers or compatible measured splitting (never cut Unicode grapheme clusters). Split after fonts are ready and after width changes; restore original markup before re-splitting. Keep accessible original heading; visual split wrappers `aria-hidden` only if an accessible full text equivalent remains. Preserve links in interactive headings. Use `overflow: clip` (fallback hidden) on line wrapper, transform inner span only. No per-letter spacing hacks, no forced desktop breaks on mobile, no text jumping due to font load. Body copy generally animates in blocks rather than hundreds of characters; reference inspection can override. Use `gsap.context` to clean up on route change.

### 6.3 Scroll behavior and parallax

Native scrolling is baseline. Keep transforms on image inner element and reveal on outer mask, never both on same property/element. Reserve geometry with CSS before animation. For yPercent ±5 image motion, base overscan `scale(1.14)` or corresponding expanded image area; increase only enough to cover frame at extreme positions. Separate the reveal zoom layer if used; check corners at all progress values. `invalidateOnRefresh: true` for geometry-dependent effects; refresh once after font/media readiness and after controlled resize, not every scroll. Do not transform ancestors of fixed/pinned elements. No smooth scrolling proxy without proven need. Test fast wheel, trackpad, scrollbar drag, keyboard/PageDown, anchor and browser back restoration.

### 6.4 Direction-responsive media

[V] Studio says imagery responds to scroll direction; it does not specify which images or implementation. [M] Determine whether the behavior is simple scrub reversal or true direction/velocity response. Use normal parallax if that is what is observed. If genuine velocity response is observed, keep separate nested transform layer, sample ScrollTrigger direction/velocity, map to a bounded offset (initial maximum ±12px or ±1.5% of frame, whichever smaller), ease via `gsap.quickTo` over .3–.45s, and settle to 0 when scrolling ends. No overshoot, no frame edges exposed. Use per-frame visibility, pause offscreen, no extra RAF provider; disable on reduced motion and where touch capture shows static imagery. Do not apply globally without evidence.

### 6.5 Interaction motion details

- Link underlines: use pseudo-element, transform-origin and scaleX; inspect whether reference enters from left and exits right. Do not add duplicate border lines. Keyboard state equivalent, no layout shift.
- Rolling text: only if observed (duplicate CTA labels are evidence of possible effect, not proof). Clip two identical visual lines, animate vertical roll; accessible name appears once. Ensure line height fits ascenders/descenders. On leave reverse without queueing. Do not turn all links into rolling text.
- Buttons: inspect fill, arrow and label separately; keep their dimensions constant. Use existing brand button style where reference matching is not mandated globally. Hover effects active only under `(hover: hover) and (pointer: fine)`; focus-visible gets equally clear feedback.
- Profile/linked image: animate inner layer only; no permanent scale changes or z-index flicker. If card is a link, do not nest conflicting controls. If expandable, use real button with `aria-expanded` and mobile explicit tap.
- Text selection: inspect native `::selection` and any observable interaction. Use approved contrast-safe VERDEC selection accent and ink within page by default; do not suppress native selection, copy, or pointer text behavior. If user previously approved global selection rules, reuse them. No site-wide style changes solely for About. A truly custom animated selection is conditional on evidence and must retain keyboard/copy behavior.
- Cursor: native default/text/pointer unless actual custom cursor observed. If observed and approved, decorative layer `pointer-events:none`, native cursor remains usable, disable on touch/reduced motion. Do not use a laggy cursor or hide native cursor over text/inputs.
- Route transitions: only use existing app routing mechanism; if a reference transition is present, preserve keyboard navigation/history and make it fail open. Do not introduce full-page reload for internal routes.

## 7. Implementation architecture

Adapt to actual framework. Do not blindly create a second React/Next app or install a library without inspecting package.json. Suggested component boundaries:

```text
AboutPage
  AboutHero
  AboutStory
  AboutValues
  AboutPeople
  AboutApproach
  AboutSocial
  AboutStats
  AboutGallery
  AboutWorkIntro
  AboutTestimonials
  AboutContact
shared existing SiteHeader / SiteFooter
about-content (structured data and asset map)
about-motion (scoped GSAP setup)
about styles (scoped CSS or repo conventions)
```

Use semantic `main`, sections, headings in order, `figure` for meaningful images, `a` for links, `button` for state changes. One H1. Stable IDs `about-hero`, `about-story`, `about-values`, `about-people`, `about-approach`, `about-social`, `about-stats`, `about-gallery`, `about-work`, `about-reviews`, `about-contact`. Add `data-motion` hooks rather than brittle class-based selectors. Avoid global `querySelectorAll('h2')`. Existing route should be server-renderable; JS motion is progressive enhancement.

### 7.1 GSAP implementation pattern (adapt, do not paste blindly)

```js
// Example: install on mounted About root in the existing client lifecycle.
// Imports/registerPlugin once in existing motion infrastructure where possible.
function mountAboutMotion(root, gsap, ScrollTrigger) {
  if (!root) return () => {};
  const mm = gsap.matchMedia(root);
  const select = gsap.utils.selector(root);
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    select('[data-motion="group"]').forEach((el) => {
      gsap.fromTo(el, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: .55, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });
    select('[data-motion="parallax"]').forEach((frame) => {
      const inner = frame.querySelector('[data-parallax-inner]');
      if (!inner) return;
      gsap.fromTo(inner, { yPercent: -5 }, {
        yPercent: 5, ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom',
          end: 'bottom top', scrub: .55, invalidateOnRefresh: true },
      });
    });
    // Section-specific measured timelines; no global killAll().
  });
  return () => mm.revert();
}
```

This is a starting pattern only; replace parameters with the motion register measured in Section 2. Ensure wrappers have enough overscan and avoid reveal/parallax transform conflicts. Use `useLayoutEffect`/existing `useGSAP` with scoped cleanup in React, correct mount/unmount in other frameworks; SSR safe (`window` access only client-side). If split text is used, revert split and listeners in cleanup. For reduced motion, default static markup remains visible; stop loops and remove pins. No `ScrollTrigger.killAll()` or global listener removal, because other pages may own animations. Use `gsap.matchMedia()` contexts for desktop/tablet/mobile. Refresh after settled fonts/media and layout changes, with debounced resize. Test repeated route visits for stable trigger count.

## 8. Responsive rules [D unless measured]

| Range | Layout strategy |
|---|---|
| ≥1440px | Full editorial grid, measured section widths and wide-scale titles |
| 1024–1439px | Same hierarchy, proportional gutters; adjust columns/line wraps to measured breakpoint |
| 768–1023px | 8-column composition; preserve reading order; reduce oversized offsets |
| 480–767px | 4-column layout, two columns only where text remains legible; no unsafe pins |
| 320–479px | 4-column/one main column, 16–20px gutters, 16px body, hero 46–58px initially; touch navigation |

Actual reference breakpoint measurements override these ranges. Keep image art direction, order, and text hierarchy, not just `flex-direction:column`. Mobile hero must not be clipped by URL-bar changes: use `svh`/`dvh` where relevant and fallback. Sticky panels do not trap scroll; if unsuitable, stack. Use 44px preferred touch target (24px WCAG minimum subject to spacing/exceptions), comfortable gaps, no hover dependency. Ensure menu/contact usable on 320px width and at 200% browser zoom. Avoid global `overflow-x:hidden` masking actual layout defects; clip only intended visual overflow. Respect safe areas for fixed mobile chrome. Gallery must not cause horizontal overflow.

## 9. Accessibility, content and reliability

- Every meaningful image has factual alt; decorative duplicated gallery media uses empty alt and is excluded from accessibility tree where appropriate. No alt text inventing identities or credentials.
- Accessible navigation landmarks, skip link, logical focus order, contrast, readable text and visible focus. No duplicate spoken text from animation wrappers. Menu focus trap and Escape; no trap in regular page content.
- Respect live reduced-motion preference changes. Disable loader choreography, scrub, pin, velocity transforms, marquee, magnetic/cursor effects and smooth route scrolling; expose final states without a JS dependency. Pause moving feedback tracks.
- Render content if any animation or asset fails. Static final state CSS is default; never leave an entire section hidden after JS error. Loader fail-open and body-scroll recovery are mandatory. No fabricated client claims or unverifiable contact details.
- Native selection and keyboard shortcuts must remain intact. Do not intercept wheel/touch globally. Avoid `aria-live` for decorative number animation. Preserve native browser back/forward and anchor behavior.
- SEO: route title “About VERDEC”, original factual meta description, existing canonical strategy, correct heading structure, OG image from approved assets, no borrowed schema or fake ratings.

## 10. Performance budgets

Initial target at 1440 and mobile: LCP ≤2.5s, CLS ≤.1, INP ≤200ms under representative conditions (measure with available tools; field results cannot be inferred from local tests). No loader artificially inflating perceived load. Critical hero responsive asset ≤350KB preferred; initial noncritical assets lazy. Use AVIF/WebP and proper `sizes`. Do not preload all portraits/gallery. Fonts WOFF2 where licensed, subset if existing process supports it, avoid unnecessary weights. Transform/opacity preferred; clip-path limited to measured reveal areas; avoid per-frame layout and expensive filters. No permanent `will-change` across dozens of elements. One scroll/RAF provider, no duplicate event listeners. Pause offscreen loops and hidden tab. Use passive listeners where applicable. Report budgets and actual measurements honestly; no invented Lighthouse scores.

## 11. Implementation order

1. Inspect repo and resolve route, brand tokens, local fonts, shared layout, assets and animation stack. Save baseline local screenshots before changes.
2. Complete live capture and resolve reference variants. Populate geometry/interactions/assets manifests. Identify exact header, hover, scroll and footer states. Record unavailable observations.
3. Build static page with approved content, exact reference-driven layout and image frames. Compare settled reference/local viewports **before adding motion**. Fix geometry, line wraps, spacing and crops first.
4. Implement motion primitives, hero/menu, then section-specific scroll effects. Add pinned/marquee/cursor/drag behavior only when validated. Test each section in isolation and on upward/fast scrolling.
5. Bind real service routes, contact behavior and owned images; check all four departments and content truthfulness. Complete responsive + accessibility pass.
6. Run production build, lint/typecheck/test commands from repo; run visual and behavior tests; save comparison evidence. Do not introduce unrelated dependency upgrades.

## 12. Required animation and interaction test matrix

| Test | Required result |
|---|---|
| Cold navigation / failed font or image | Loader exits, content and scroll usable; no layout jump |
| Warm navigation / back button | No stuck intro or overlay; expected scroll restoration |
| Desktop menu, nested services, close/back | All states match measured reference; focus restored |
| Keyboard navigation and focus | Every action works without mouse; no invisible focus |
| Mobile touch menu and contact choices | No hover dependency, no clipped controls |
| Scroll slow down/up across every section | Correct timing, reverse scrub, no jitter or blank areas |
| Fast scroll, anchor jump, refresh mid-page | Content visible; no stuck masks, pin errors or incorrect active panel |
| Resize desktop→mobile→desktop | No stale splits, duplicate triggers, or layout corruption |
| Every CTA/link hover and exit | Measured effect; no transition queue or layout shift |
| Team bio access | Readable on mouse, touch, keyboard; no invented profiles |
| Gallery crops at all progress values | No blank edges, distorted media or misplaced service images |
| Testimonials (when real data available) | Accessible pause/controls if applicable, no fake quotes or loop seam |
| Contact selection / next / back | Correct real service state; valid route/form; no external submission |
| Text selection + copy | Native behavior retained, contrast-safe selection |
| Reduced-motion and no JS | Complete readable page; no blocking loader/scroll |
| 3 repeated route visits | Stable trigger/listener count; no memory buildup |
| 320px + 200% zoom | No unintended horizontal overflow; all interactions usable |
| Console/network/build | No new errors, broken assets, hydration warnings or missing routes |

## 13. Visual parity procedure

Use same viewport/DPR and equivalent semantic animation states. Compare reference with VERDEC local screenshots at hero settled, story, values, people, approach, stats/gallery, feedback, CTA/footer and all header/menu states. Compare normalized structure rather than pixel colors for adapted branding/photos/copy. Save side-by-side or alpha-overlay comparisons with annotations. Evaluate section order, edges, heading hierarchy, image frames, column spans, whitespace, overlays and interaction timing. For corresponding unchanged composition at 1440px target edge alignment within 8px and frame size within 2%; at 390px target 6px. These are acceptance targets, not existing reference measurements. Document approved deviations for different brand font metrics, copy, accessibility, missing verified reviews and actual media. Aim for equivalent measured motion timing within ±80ms or 10% of duration (whichever greater) and scroll trigger positions within ±5% of viewport/scene range; record measured vs local. Do not use full-page pixel-diff as proof because branding/content differs. Use actual videos for transitions and scroll motion. If a measured effect cannot be implemented safely or reliably, document why and keep usable fallback.

## 14. Final acceptance gate (all applicable boxes required)

- [ ] Live reference loaded; exact variant captured and evidence paths recorded. If blocked, label result provisional, not parity complete.
- [ ] All verified content sections mapped; no generic template substitutions, no invented additional sections.
- [ ] Every visual section has measured layout/crop comparison at desktop and mobile; differences explained.
- [ ] Every observed scroll, hover, menu, loader, selection, gallery and contact effect has a motion/interaction register entry and matching test evidence.
- [ ] No unsupported effects added; conditional effects only implemented when observed/approved.
- [ ] VERDEC local fonts, approved logo and tokens used; all four departments represented accurately.
- [ ] Every shipped photo is owned/licensed, correctly placed, optimized and cropped; real names/testimonials/claims only.
- [ ] Responsive views, touch, keyboard, reduced motion and no-JS fallbacks tested.
- [ ] Real links/contact behavior, no copied external links, no fake form submission.
- [ ] No unrelated pages changed; existing animations outside About still work.
- [ ] Production build/lint/typecheck passed or existing failures documented; no new errors.
- [ ] Final `comparison.md` contains files changed, measured overrides, missing assets/content, test results, remaining blockers, screenshots/videos and known differences.

**Definition of done:** no completion claims based solely on static markup. The page must feel like the reference in both settled and moving states, while unmistakably being VERDEC. Where reference verification is unavailable, state precisely which effects remain unverified.

---

## 15. Source record and audit limitations

Public page accessed through web text extraction: https://mkvision.studio/over-ons/ (multiple snapshot variants; latest extraction includes choose/drag contact selector). Technical confirmation: https://mkvision.studio/projecten/mkvision-studio/ (studio's self-described GSAP/ScrollTrigger implementation, responsive scroll imagery, reduced motion). Directly inspected public media (visual reference only; do not redistribute or hotlink):

- https://mkvision.studio/assets/media/services/design.webp — 1000×750 workplace / screen composition.
- https://mkvision.studio/assets/media/studio/kantoor-2.webp — 1000×563 studio collaboration.
- https://mkvision.studio/assets/media/studio/marvin.webp — 1000×667 monochrome landscape portrait.
- https://mkvision.studio/assets/media/studio/karin.webp — 750×1000 monochrome portrait.
- https://mkvision.studio/assets/media/services/studio.webp — 1000×750 workspace portrait scene.
- https://mkvision.studio/assets/media/services/development.webp — 1000×750 collaborative workstation.
- https://mkvision.studio/assets/media/services/hosting.webp — 1000×750 workplace detail.
- https://mkvision.studio/assets/mkv/img/portfolio/uptime-album-portret2.webp — 750×1000 repeated portrait occurrence.
- https://mkvision.studio/assets/media/services/fotografie.webp — 1000×750 activity imagery.

The audit environment could retrieve the reference's indexed text and public images but could not resolve the site's host from its local execution environment, so a real interactive Chromium trace, CSS extraction, exact visual measurement, scroll recording, hover testing and live menu interaction were not completed. Numeric layout values and motion specifications above are proposed defaults, not extracted reference values. Section 2 is specifically designed to close that gap on the implementation machine. No actual VERDEC repository or assets were supplied, so route, font filenames, colors, team data, social/contact routes and implementation stack remain to be resolved locally. No images or working website are delivered by this document.

---

## 16. Cursor execution instruction

> Read this entire file, then inspect the existing VERDEC repository and its project rules. Perform Section 2 against the live reference before implementing. Do not skip directly to coding. Resolve current reference variants and capture actual section geometry, all animation triggers, hover states, media crops, and mobile behavior. Save evidence and replace every provisional value with the measured equivalent where feasible. Implement the About Us route only, using existing VERDEC brand, local fonts, components, actual service routes and approved media. Follow the section map and original content direction, never invent extra sections or fake proof. First match static composition, then implement all verified motion/interaction states using the existing animation stack and proper cleanup. Apply reduced-motion/no-JS fallbacks. Run the entire acceptance matrix and production build. Deliver changed files, comparisons, tests and a precise list of unresolved reference or asset blockers. Do not say “pixel perfect” or “all animations matched” without the evidence required in this file.
