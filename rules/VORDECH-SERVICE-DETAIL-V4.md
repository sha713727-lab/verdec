# VORDECH — DESIGN.md V4
## STRICT SCREENSHOT-LOCKED SERVICE DETAIL REDESIGN
**Status:** implementation contract; supersedes V1–V3 service-detail layout instructions.  
**Reference:** https://www.hotel6000.ch/en  
**Evidence:** user's desktop screenshot sequence dated 7 December 2026; supplied current localhost dispatch screenshot; existing V2/V3 package metadata.  
**Scope:** existing VORDECH service detail pages, shared navigation theme response, global text selection, removal of discontinued service. No new photography generation.

---

## 0. Non-negotiable instructions for the coding agent

Build the reference composition, not a generic business website with similar colors. Treat the supplied screenshots as visual authority. Preserve the existing VORDECH identity (including the spelling in the live project), fonts, colors, working header navigation, footer, enquiry flow and approved site-wide styling. Read the project's Rules/rules/RULKES folder, actual root layout, font loading, CSS variables, route definitions and current service asset folders before edits. Do not introduce a font or hotel branding. Resolve the actual project tokens into semantic roles used below; the sample CSS variable names are aliases, not a new palette.

- Exactly three active service detail URLs: `/services/truck-dispatch`, `/services/finance-accounting`, `/services/technology-services`.
- Keep `/services` as the listing and preserve all three working links. Each detail has explicit independent content and image bindings, but shares the SAME screenshot-locked editorial geometry and motion grammar. Do not create three unrelated visual layouts.
- Reuse last implemented version's existing service-specific photos, including local project images not present in the older ZIP. No image generation, stock download, remote placeholder, hotel photos, screenshot-as-background, or new image sourcing. Re-encoding or making a clean crop from an existing image is allowed only when necessary and without inventing visual content.
- Remove discontinued Flight Booking from all public surfaces as specified in §10. Do not reintroduce web-hosting as a fourth service; finance-accounting is the actual live route. No cross-service fallback.
- Do not install a new animation library if the project already has a suitable motion system. Do not rebuild the whole website or replace the site's header with Hotel 6000's menu/wordmark.
- Do not approximate this task with cards, icon feature grids, generic two-column hero sections, alternating 50/50 rows, or a text-only carousel. The large photographic scale and asymmetry are mandatory.
- Implement the visible composition now using the screenshot-derived ratios. Refine unverified CSS and motion using the live reference in the local browser before sign-off. Do not block all implementation merely because the old measurement sheet is blank. Do not claim exact motion parity without testing.

## 1. Screenshot evidence and normalized frame lock

All 14 supplied files have native dimensions 1920 × 1080, including browser chrome and Windows taskbar. For this table, coordinates are read approximately from the displayed 1649-wide screenshot rendition: content viewport runs x=0–1637, y=76–893, so W≈1637, H≈817. The 1649-wide rendition is not a CSS viewport measurement. Convert by ratios, not by applying these pixel coordinates verbatim to the app. Browser zoom/DPR unknown. All dimensions below are visual estimates; do not label them computed CSS. Screenshot offsets are relative to their individual scroll states, not absolute document y.

| ID | File timestamp suffix | What is locked from the evidence |
|---|---|---|
| R01 | 170729 | Edge-to-edge darkened hero photo; centered two-line heading/subline; upper-left rotated callout; giant light wordmark at lower edge |
| R02 | 170754 | Hero-to-light transition; centered compact tag links; ample whitespace; centered editorial statement; start of image/copy composition |
| R03 | 170804 | Tall left photograph; upper-right copy and CTA; landscape image entering below right copy |
| R04 | 170813 / 170812 | Duplicate views; left portrait exits; small inset left image; large right landscape; small and large images share bottom baseline |
| R05 | 170820 | Full-width dark surface; enormous two-line heading first left, second right; narrow centered copy block below |
| R06 | 170830 | Single dominant active photo slide, darkened; side peeks; center title and caption; CTA at lower center; circular arrows flanking active slide |
| L01 | 170834 | CURRENT LOCAL PAGE, not reference: left headline plus two small right images; unwanted dark strip inside portrait; incorrect scale and grouping |
| R07 | 170846 | Full-width accent panel; giant two-line heading; left large portrait starts below; right text column |
| R08 | 170856 | Main portrait top visible; right copy/CTA in upper region |
| R09 | 170903 | Same portrait cropped by viewport during scroll; lower-right small landscape; matched baseline |
| R10 | 170908 | Light surface; giant left/right two-line heading with substantial breathing room |
| R11 | 170917 | Large portrait left, text and CTA upper right |
| R12 | 170924 | Portrait and small landscape bottom aligned; next full-width photo enters |

### 1.1 Desktop geometry (normalized)

Let `W` be usable viewport width, excluding scrollbar. `C` is editorial inner width. At reference desktop, x≈119 to 1518 gives C≈1399 ≈85.45% W, with symmetric 7.27% margins. Use `C = 85.5% of W` at desktop; no default 1200px max-width cap. A ten-unit virtual grid of C is the organizing principle; positions below are relative to C. This is a derived layout model, not a claim that reference CSS uses ten columns.

| Element | Left as % C | Width as % C | Frame ratio W:H | Other observed relationships |
|---|---:|---:|---|---|
| Intro portrait B01 | 0 | 40 | 3:4 | x119–679, y134–879 in R03 |
| Intro copy | 50 | ~38 | n/a | x818, line ends near 1330; sits above B02 |
| Intro large landscape B02 | 50 | 50 | 4:3 | x818–1518, y221–745 in R04 |
| Intro small landscape B03 | 8 | 24 | 4:3 | x232–567, y494–745 in R04 |
| Story main portrait E01/F01 | 0 | 50 | 3:4 **provisional** | x119–818; full height not visible in one screenshot |
| Story copy | 60 | ~32 | n/a | x958–~1400; upper right |
| Story small landscape E02/F02 | 70 | 30 | 4:3 | x1098–1518, width420, height315 in R09/R12 |
| Dark centered description | 31.25 | 37.5 | n/a | x555–1082 in R05; left-aligned paragraphs in centered block |
| Intro centered statement | ~22 | ~56 | n/a | x435–1200 approximately; centered text |

Carousel is measured against W, NOT C: active frame x215–1422, width1207≈73.73% W, height679≈0.563×width (16:9); its center is x818.5. Side slivers at x14–64 and x1573–1623 are ~3% W visible per side; heights≈509, or 75% of active height. Arrows centers x205 and x1432 at active vertical midpoint. Approximate radius 6–8 displayed pixels on image frames; use `clamp(6px, .45vw, 10px)` as initial adaptation. No card padding around photos. Baseline tolerance: ≤4 CSS px after motion settles at matched reference state. Geometry tolerance: x/width ±2% C (carousel ±2% W); frame ratio ±2%; main section spacing ±5% C when comparing equivalent scroll states. Any difference attributable to approved local fonts or content should be documented, not hidden.

## 2. Page architecture — identical section order for all three services

| Order | Section ID | Surface | Mandatory composition |
|---|---|---|---|
| 01 | `hero` | image / dark contrast | full-bleed photo, centered copy, giant bottom typography |
| 02 | `intro` | existing light token | centered anchor tags, centered statement, large gap |
| 03 | `editorial-intro` | light | asymmetric three-image composition B01/B02/B03 |
| 04 | `capabilities` | existing dark token | huge staggered heading, centered copy, image carousel |
| 05 | `story-one` | existing brand accent token | huge heading, left portrait, right text/CTA, small right landscape |
| 06 | `story-two` | existing light token | huge heading, left portrait, right text/CTA, small right landscape |
| 07 | `outcome` | full-bleed image | service-specific scene; start of next image-led section visible in R12 |
| 08 | `enquiry` | existing brand system | retain real project conversion section; adapt existing closing imagery only if already present |
| 09 | `related-services` | existing brand system | links to the other TWO active service pages only |
| 10 | existing footer | unchanged | remove discontinued links and preserve functioning contact elements |

R12 ends at the start of the next full-width photo. The lower page is not fully evidenced by these screenshots. Sections 07–10 are integration decisions, not screenshot-verified replicas. The old 17-slot count is a planning allowance, not an instruction to invent extra image sections. The captured portion requires 1 hero + 3 intro + 5 carousel + 4 story + 1 outcome = 14 logical image placements per page; existing closing content may use additional photos. Retire the old V3 slot-to-section structure where it conflicts, especially B/C separation. Keep one photo manifest per actual route.

## 3. Section 01 — hero, R01/R02

- Full bleed `width:100%`, initial desktop height `100svh` (capture actual reference height before locking); no centered card, border radius, split hero or dashboard.
- Existing photo occupies full hero via absolute cover layer. Use existing service scene; inspect focal point for every viewport. No dark empty strip, blurred duplicate background or collage. Add a restrained dark gradient/scrim to maintain white text legibility without obscuring the scene.
- H1 is centered horizontally, near mid-viewport. Reference visible main heading center around y460 within y76–893 (≈47% H). Use two intentional lines, uppercase only if supported by local font/Rules; initial size `clamp(30px, 2.6vw, 56px)`; line-height 1.03–1.12. Subline immediately below with 18–26px separation. Keep width around 38–45% W desktop. Do not place three CTAs in hero center.
- Giant VORDECH-approved wordmark or service display text near bottom (not hotel's number/logo). Reference letters span ≈92% W, top visible around 74% H. Width-fit using actual local font metrics; bottom clipping should occur only at hero boundary, with deliberate large letterforms behind or beneath center copy. Use real DOM text, decorative duplicate aria-hidden only; never rasterize text. Do not introduce a font to imitate the hotel glyphs.
- Optional tilted upper-left callout matching R01 position near x7% W/y19% H only if it carries real existing enquiry information; use approved accent, tilt about -9deg as a proposed setting; no invented price/guarantee. CTA must use existing enquiry route/handler.
- Existing VORDECH global header remains. Layer over hero if current header supports it; maintain light/dark legibility by active section. Reference demonstrates a fixed header with changing foreground and CTA accent, not a requirement to copy its logo/menu. Keep current local header silhouette and actions.
- At scroll boundary use wordmark and image exit to transition naturally into light section. No full-page lock or artificial pinned hero unless browser capture proves it. Avoid a permanent overlay covering anchor tags.

## 4. Sections 02–03 — centered introduction and THREE-image staggered composition

### 4.1 Intro statement (R02)

First compact anchor tags centered under hero (functional links to overview, capabilities, process and outcomes). Outlined compact pills; not a thick navigation bar. Then substantial whitespace: screenshot shows tag row y127 and eyebrow y310, a gap around 160–180 displayed px. Start with `padding-block-start: .11*C` after tags. Center a letter-spaced eyebrow, then a 3–4 line editorial statement in existing appropriate Rules font, 54–56% C max-width. Reference statement visible ~35px glyph/42px line pitch in rendition. Proposed type `clamp(27px, 2.2vw, 44px)`, leading 1.2. Do not force serif if not in Rules. Use natural line breaks; no big left-aligned headline in this section. After statement allow approx `.10*C` before first portrait. Do not insert icons, statistics or extra heading in between.

### 4.2 Editorial grid (R03/R04) — highest priority correction

At top of grid: left portrait B01 occupies 40% C; right copy at 50% C, width 38% C. Paragraphs + one small existing CTA. Below copy, right landscape B02 occupies 50% C and is flush with right content edge. Beneath left portrait, place small B03, width24% C, inset8% C from left edge. At settled end B02 and B03 share a bottom edge. Left portrait and small left image have vertical gap approx 10% C (R04: 141px). Right landscape does NOT appear beside B01 as an equal-height row. The current localhost screenshot has headline on left, portrait center, driver photo far right; remove that grouping entirely.

CSS starting scaffold (adapt to actual framework; variables resolve Rules tokens):

```css
.sd { --editorial-width: 85.5%; --frame-radius: clamp(6px,.45vw,10px); }
.sd-shell { width: var(--editorial-width); margin-inline: auto; container-type: inline-size; }
.sd-intro-grid { display:grid; grid-template-columns:40% 10% 50%; align-items:stretch; }
.sd-intro-left { grid-column:1; display:flex; flex-direction:column; gap:10cqw; }
.sd-b01 { width:100%; aspect-ratio:3/4; }
.sd-b03 { width:60%; margin-inline:auto; aspect-ratio:4/3; }
.sd-intro-right { grid-column:3; display:flex; flex-direction:column; min-width:0; }
.sd-intro-copy { width:76%; padding-block-start:clamp(0px,5cqw,100px); }
.sd-b02 { width:100%; aspect-ratio:4/3; margin-block-start:auto; }
.sd-intro-grid { padding-block-end:10cqw; }
.sd-frame { position:relative; overflow:hidden; isolation:isolate; border-radius:var(--frame-radius); margin-block:0; }
.sd-media { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:var(--focal-x,50%) var(--focal-y,50%); display:block; }
```

`cqw` requires `.sd-shell` as query container; if browser support in project requires fallback, calculate equivalent lengths from W. Figure margins reset locally; no inline image baseline gap. B01 and B02 relative vertical position changes between R03 and R04 by about 196 displayed px in the supplied captures. This is evidence of differential movement or an intermediate animation state, not proof of a particular sticky or transform implementation. Establish static bottom alignment first; then apply measured relative scrolling to the RIGHT stack or its media as appropriate. Do not arbitrarily move all three together or destroy baseline in settled state. On the current page, the dark strip below the dispatcher image occupies ~20% of its portrait frame; inspect whether this is baked into source pixels, contain/object-fit or wrapper background. Fix by clean source/crop or cover sizing, never hide via stretching. Check full image loaded, not just its container.

## 5. Section 04 — dark capabilities and image carousel (R05/R06)

Full-width dark section using Rules dark surface and light foreground. Header adjusts contrast without changing dimensions. Huge two-line display heading; first line left, second right, both on same content grid. R05 visual glyph heights≈190px per line and combined heading span y172–568 (about 48% H), left starts ~142, right ends ~1498. Use text lines whose widths roughly 65–75% C and 45–60% C depending on phrase, display size starting `clamp(64px, 15vw, 280px)` then fit independently using actual font measurement and permitted tracking. Set line-height around .86–.95; don't clip descenders, overlaps, or force horizontal distortion. Only the words should dominate, not a card. Use brand font, not a rounded replacement. Under heading, center a narrow column (37.5% C), left-aligned body copy, about two paragraphs with a paragraph gap. Maintain whitespace before carousel.

Carousel geometry: dominant 16:9 image 73.7% W; adjacent slides smaller (75% of active height) and only narrow edge peeks visible. Center active image in full-bleed rail, `overflow:clip` on carousel viewport only. Reference center overlay comprises large white title (approx 75–80px apparent), one small subline, and an outlined CTA at lower center (about 4–6% of slide height above bottom). Use restrained scrim and text contrast. Arrow buttons ~36px apparent, accessible 44×44 hit areas, outside active image left/right edges; center on vertical midpoint. No five equal cards, tabs, text-only sliders, multiple active titles, dots unless reference actually shows them, or card backgrounds outside media.

Use existing project carousel engine or implement one accessible controlled rail. Each of five slides maps to one existing supported capability with existing photo and CTA action; arrows, drag/touch, keyboard Left/Right when rail focused. Active changes only on intentional user action unless verified autoplay. Default initial slide determined by reference capture or first item, not random. Infinite wrapping only if reference behavior verified; otherwise use end-disabled arrows. Animate active scale from 0.75 to 1 and slide translation within track; never resize frame layout while animating. Captured screenshots establish active/neighbor sizes but not exact transition timing. Keep CTA/link routing valid; use enquiry if no actual capability route, never invent URLs. Screen readers receive active index and label, clones not focusable. Use images as local responsive sources and prefetch next/previous slide, without causing hero load delay.

## 6. Sections 05–06 — two large photographic stories (R07–R12)

First story uses existing approved accent surface (do NOT copy pink), second returns to light. No rounded outer section container. Giant two-line offset heading repeats the same visual grammar as dark section; R07 begins immediately beneath fixed header, R10 shows more whitespace in the visible scroll state. Use shared display heading component with independent words per line. Maintain bold scale across three routes. On accent surface verify contrast with actual text and CTA colors; on light use Rules dark text.

Below heading: portrait left 50% C; copy upper right at 60% C, width≈32% C; smaller landscape at rightmost 30% C. Left portrait and small image end on same baseline. Right copy and CTA remain above lower image. No alternating mirror layout; both reference stories have large image LEFT. No generic image/text equal-column rows. Caption can be accessible alt; don't add UI captions not present in reference. Story bottom spacing in R12 is ≈140 displayed px or .10C before next full-width photo. R09 shows bottom baseline and then accent transition; exact bottom padding not established (next section not visible in same shot). Start .10C, refine with scroll capture.

```css
.sd-story-grid { display:grid; grid-template-columns:50% 10% 40%; align-items:stretch; }
.sd-story-main { grid-column:1; width:100%; aspect-ratio:3/4; }
.sd-story-right { grid-column:3; display:flex; flex-direction:column; min-width:0; }
.sd-story-copy { width:80%; padding-block-start:clamp(0px,3.5cqw,70px); }
.sd-story-detail { width:75%; aspect-ratio:4/3; align-self:flex-end; margin-block-start:auto; }
.sd-story { padding-block:5cqw 10cqw; }
.sd-display { margin:0; line-height:.9; }
.sd-display > span { display:block; width:max-content; max-width:100%; }
.sd-display > span:last-child { margin-inline-start:auto; }
```

No arbitrary sticky text: R08/R09 have CTA at the same displayed y≈347 even while picture moves, and paragraph is no longer visible in R09. That suggests a possible scroll-driven effect but does not establish its mechanism. Inspect real reference scroll and hover. If sticky CTA/copy is verified, scope it to story section; release before small photo and next panel, no overlap. If a scroll reveal/translation is verified instead, implement that. Do not introduce a persistent sticky card. Main photograph must remain continuous and clipped correctly throughout the scroll.

## 7. Route-specific content and existing photo assignments

Content examples are editorial direction only; retain actual approved service offerings and avoid unverified performance, guarantees, certifications or pricing. Each route must render a separately validated content record, not derive data by pathname fragment or array index. No global image array shared by all routes. Use current live repo as first asset authority. Match by inspected actual pixels and subject, not filename alone. Current screenshot L01 establishes at least two existing dispatch photos (dispatcher at screens and driver at white truck); actual source paths are not supplied. Locate via existing component props / `img.currentSrc` and preserve them. V2 archive contains dispatch hero/overview/story (truck photos) and technology hero/story (office photos), but **no finance photography**. The last local version likely has more assets; its file inventory must be read locally. Never use web-hosting server photos as finance replacements.

| Slot | Dispatch | Finance & Accounting | Technology |
|---|---|---|---|
| A01 hero | highway truck / freight scene | accounting team / finance workspace | engineering team / development studio |
| B01 portrait | existing dispatcher at monitors | accountant reviewing records | developer or designer at workstation |
| B02 large landscape | existing driver at truck if crop works | colleagues reviewing accounts | team reviewing a digital product |
| B03 small landscape | existing detail of dispatch work, paperwork, truck | documents/calculator/workspace | interface sketch or hands at computer |
| D01–D05 | load coordination; route planning; communication; documentation; operational support | bookkeeping; reconciliation; reporting; payables/receivables; finance support | web development; UI/UX; software development; testing; technical support |
| E01/E02 | transport operations / truck detail | financial record review / detail | development activity / code or workstation detail |
| F01/F02 | human coordination / dispatch teamwork | client collaboration / team review | collaboration / product design detail |
| G01 outcome | road/freight environment | financial team or business workspace | completed-product review / engineering workspace |

Only use those capability labels when actual site content confirms them. Suggested display headings: dispatch `LOADS & / ROUTES`, `PLAN & / MOVE`, `CONNECT & / DELIVER`; finance `BOOKS & / REPORTS`, `REVIEW & / RECONCILE`, `CLARITY & / CONTROL`; technology `DESIGN & / BUILD`, `CODE & / TEST`, `LAUNCH & / SUPPORT`. Slash denotes line break, not literal slash. If a phrase cannot fit with Rules font, edit wording before making heading too small. Example hero H1s: `TRUCK DISPATCH SERVICES`, `FINANCE & ACCOUNTING`, `TECHNOLOGY SERVICES`. Keep existing service copy where suitable. Real existing CTA destinations only.

### Asset implementation contract

Make `service-image-map` in the project's existing convention with fields: route, slot, actual source URL/import, intrinsic width/height, alt, focal x/y for desktop/mobile, frame ratio, crop status, and verified subject. Map only files that physically exist. No fake paths like `/a01.webp` unless the existing file is actually there. Prefer static imports or root-relative public URLs; no `../assets` resolved against nested route. Keep current Next.js image system if present; for `fill`, parent must be positioned and aspect-ratio reserved; `sizes` should match frame width (hero 100vw, intro portrait 34vw, intro landscape 43vw, small 21vw, story main 43vw, small 26vw, carousel 74vw; adjust mobile). Use `object-fit: cover`; set focal position per asset; no stretch. Keep the large frame even if image is small, but flag inadequate resolution rather than upscale and call it 2K. Existing V2 technology sources are only 826×459; avoid choosing them over any better existing local hero. If any required slot lacks a suitable existing image, report exact route/slot/desired subject and use an explicitly documented same-service temporary reuse only if visually acceptable. Do not generate new assets, silently omit a frame or ship unrelated content. Missing/unacceptable imagery remains a visual QA blocker, not an excuse to restructure.

## 8. Motion contract — scroll, slide, hover, transition

**Evidence boundary:** the screenshots establish several visual scroll states, fixed header position and differential image/copy movement, but not exact animation curves, distances, pin durations, or hover states. The following is the provisional implementation baseline, not measured reference values. Replace each provisional value with locally captured values where possible; record final values and evidence. Do not represent guesses as an exact live audit.

### 8.1 Capture and reproduce actual movement

Open reference and local page at the same CSS viewport and browser zoom. Use desktop at 1440×900 and 1920×~950, plus 390×844. Start with `document.fonts.ready`, no throttling, normal motion. Use browser screen recorder or DevTools Performance recording at normal speed, then inspect computed transforms/opacity at scroll positions spaced 50–100px near section entrances/exits. Run previous V3 capture.py if available but filter routes to the three active slugs; its snapshots are not sufficient to prove continuous animation or hovering. Record reference scrollY, viewport rect and document rect for each clip wrapper and inner photo separately. Hover a link/image/arrow for at least 1s, move away, record transition start/end and actual computed styles. Test scroll reversal, fast wheel, trackpad, touch, keyboard and reduced motion. Record carousel active/previous/next states before and after arrow/drag. Where the reference cannot be opened, retain screenshot-locked composition and label timings as unverified, not passed.

### 8.2 Separate layout, entrance, scroll and hover transforms

Use separate nested wrappers: `.sd-frame` reserves aspect ratio and clips; `.sd-reveal` handles entrance (only where needed); `.sd-parallax` handles scroll-linked translation; `.sd-media` handles crop/hover. If a photo's frame itself moves relative to its sibling, apply scroll transform to a distinct `.sd-offset` wrapper outside frame while reserving its original layout space. Do not overwrite transforms from another system. Decorative wrapper must not block links or text selection. Never animate width/height/grid positions during continuous scroll. Use transform/opacity only and avoid global blanket `will-change`.

| Motion target | Initial baseline to implement, then calibrate | Required result |
|---|---|---|
| Hero heading | y+20px → 0, opacity 0→1, 0.75s, ease-out | smooth arrival, stable center and line breaks |
| Hero photo | scroll-linked subtle y 0→-5% of hero H, scale/overscan as needed | full frame always filled, no blank edges |
| Giant hero type | scroll-linked y from 0 toward -10% H across hero exit, if verified | text slides away with image and next surface enters naturally |
| Intro eyebrow/statement | y+16px → 0, opacity 0→1, 0.65s, stagger 0.09s only between logical blocks | readable, centered, not per-character noise |
| Intro B01/B02/B03 | stable staggered layout, optional relative offset/inner parallax driven by local scroll progress | recreate R03→R04 differential movement; final baselines align |
| Oversized section heading | separate line masks, y from +14% of own line height → 0, 0.85s, stagger .10s | large lines enter distinctly without squashing, no random letter rotations |
| Story portraits and details | independent inner photo motion ±3–5% frame H, overscan sufficient | continuous editorial slide with no uncovered areas |
| Story text/CTA | subtle translation/reveal or scoped sticky only if measured | recreate R08→R09 without arbitrary pinning |
| Carousel | 0.65s transition, active scale 1, neighbors .75, track translate | smooth slide, no flickering/reset when clicking repeatedly |
| Header | contrast/accent switches near visible section boundary, 180–250ms color transition | same header geometry, remains readable over all surfaces |
| Surface transitions | natural document scroll between full-width surfaces | no added crossfade, wipe or scroll-jacking unless reference confirms |

Use ease `cubic-bezier(.22,1,.36,1)` as provisional reveal/slide curve; scroll-linked movement should be linear in scroll progress with light damping, not stacked time-based tweens on wheel events. Trigger reveal around 80–85% of viewport when element enters; never hide large text or images on reverse scroll by default, calibrate actual behavior. Apply different motion to wrapper and inner image only if necessary. If existing site uses GSAP/ScrollTrigger, use one route-scoped context and cleanup on unmount, refresh after fonts/images/layout settle, use `matchMedia` for breakpoints and reduced motion. If another engine is already in use, use its equivalent. Native scroll remains usable; no mandatory Lenis import, second RAF loop, global wheel interception or scroll lock. If project already uses smooth scrolling, use its shared instance and correct scroll source. For a vanilla implementation, use one passive scroll listener and one shared rAF batch with clamped progress. Never add listeners per image. On route changes, dispose observers, timelines, callbacks, pins/spacers and header state; keep framework scroll restoration. Ensure direct deep links and back/forward land correctly.

### 8.3 Hover states (capture actual before claiming parity)

Desktop fine-pointer only: photographic links may use inner-media scale 1→1.035 and back over .45s, not entire frame; if reference static photos do not zoom, leave noninteractive photos still. No hover on touch or forced cursor trail. Main pill CTA: existing token color inversion, 200–250ms; border and dimensions fixed, text stays readable. Outlined links: underline or color change without movement; existing arrow may translate 2–4px if present. Carousel arrows: subtle foreground/background swap and 1→1.06 inner icon/control effect; accessible hit area unchanged. Header links maintain existing navigation hover style unless approved changes. Related service links preserve link semantics, hover does not expose inaccessible content. Capture hover-in/out separately. Every clickable element must have focus-visible styling with adequate contrast; no invisible focus ring and no nested clickable elements. Do not add hover to unrelated display typography unless reference evidence shows that behavior.

### 8.4 Global text selection (entire website, not just services)

Use native text selection once at root stylesheet, with existing Rules accent and contrasting foreground. Verify reference `::selection` on both light and dark panels and map to site palette. Native selection color cannot reliably tween across browsers; smoothness means immediate, stable selection without flicker or interference, not an invented animated overlay. Keep real text ranges/copy behavior; avoid `user-select:none` on content, pointer overlays, cloned selectable headings, selection event handlers, DOM range rewrites, and per-letter spans that break copying. Decorative duplicate wordmark may be non-selectable and aria-hidden. Do not override browser caret or editable fields incorrectly.

```css
/* Resolve --brand-selection-bg and --brand-selection-fg from approved local tokens first. */
::selection { background: var(--brand-selection-bg); color: var(--brand-selection-fg); }
::-moz-selection { background: var(--brand-selection-bg); color: var(--brand-selection-fg); }
```

Test dragging across multiple lines, reverse selection, selecting text across links, Ctrl+A/Ctrl+C, mobile long-press and form inputs. Scroll and hover must remain functional after selection. No layout shift. Scope decorative pointer-events rules to decoration, not text or interactive controls.

## 9. Responsive geometry, loading and accessibility

Desktop ratios apply from the real layout breakpoint determined in Rules; use 1024px as provisional cutoff. At widths 768–1023 keep editorial two-column composition only if readable; otherwise use mobile stack. Use available width and line fit, not a fixed desktop scale. Mobile screenshots were not provided; these are adaptation rules until live reference mobile capture. Mobile outer gutter 5–6% W (min 16px), all text readable without zoom. Hero full bleed with art-directed focal crop, title in two or three lines; giant wordmark width-fit and clipped intentionally. Intro tags wrap or scroll internally, centered statement becomes 100% inner width. Preserve visual order and asymmetry in one column: B01 portrait width 85–90% aligned left, copy full width, B02 landscape width 100% aligned right, B03 width 60–65% inset. Do not render duplicate mobile image elements unless necessary. For stories: heading two intentional lines, portrait 90–100% width, copy beneath, smaller landscape 60–65% aligned right. Carousel active width ~86% W, remaining edge peeks, ratio starts 4:3 or 16:9 based on actual mobile reference; controls visible without clipping and outside text overlay. Minimum touch hit size 44px. Avoid excessive blank space on short screens. No horizontal document overflow; carousel clip is local, not global `overflow-x:hidden` masking defects. Use `scroll-margin-top` for anchored sections.

Reduced-motion mode: all content visible at rest, no scrub/parallax/entrance motion, carousel can still be operated with instant or minimal transition. No CLS from image load or font swap; all frame ratios reserved. Eager/high-priority hero only; below-fold lazy loads, responsive local sources; no hidden photos blocking navigation. Set alt text describing relevant scene, empty alt for purely decorative duplicates. H1 unique; section headings H2; wordmark decorative only when repeated. No hidden focus traps, no inaccessible custom scrollbar. Run checks in Chromium, Firefox and Safari/WebKit if available. Existing form submissions, links, privacy and contact remain intact.

## 10. Discontinued service removal — site-wide public scope

Delete Flight Booking from all live service arrays, cards, menus (desktop/mobile), homepage and related services links, CTAs, search indices, navigation data, page-level copy, structured data, sitemap entries, metadata, OG images, service enquiry select options, translated content and any other public promotion. Keep three active routes listed in §0 only. Remove the obsolete detail page from static params/dynamic route configuration; on old URL use the project's native 404/410 behavior, or approved redirect to `/services` if that is the existing policy. Do not redirect silently to Dispatch or advertise the discontinued service. Likewise no standalone web-hosting detail or card; technology may retain existing verified offerings without introducing a fourth service. Search case-insensitively for old slug/name variants and aviation-specific public copy. Do not delete shared files blindly; remove obsolete image references from live bundles, prune only assets proven unused, retain git history and legitimate historical records. Preserve other route behavior and footer. Related links always exactly the other two services, never current service or a retired route.

## 11. Required implementation and QA order — do not skip

1. Inventory project Rules, current route/data components, service images and public navigation. Save before screenshots for all three details and `/services`; record actual image currentSrc and intrinsic dimensions. Remove conflicting V1–V3 layout styles only in detail scope. Build actual shared editorial primitives with three explicit service records. Preserve existing layout elsewhere.
2. Implement static section skeleton and image geometry first. Compare screenshot states R01–R12 without motion. Use real local imagery and correct frame wrappers. Confirm centered intro, three-photo stagger, left main story portraits, bottom alignment, giant offset headings and 74vw carousel. Do not proceed with unresolved image strip/letterboxing. Fix image assets or crop without generating replacements. Make explicit missing-photo report if inventory insufficient.
3. Add motion after static geometry passes. Capture reference and compare at matching scroll positions. Calibrate reveal, transforms, CTA/header states, carousel, hover, reversal and scroll-linked offset. Do not substitute generic animations for evidence. Test at normal and reduced motion. If live reference blocked, explicitly label unverified motion; static screenshot match still required.
4. Complete site-wide discontinued-service cleanup and global selection. Test listing → dispatch → back → finance → back → technology, then crosslinks; test direct reload and browser forward/back. All URLs/H1s/content/currentSrc correct on first render; no prior-service flash. Verify any old URL behavior. Check all real CTA destinations and enquire flows.
5. Test 360, 390, 768, 1024, 1280, 1440, 1920 CSS widths; use matching reference screenshot dimensions when comparing. Check long text, browser zoom 125% and actual local fonts, clipping, image focal points, pointer/keyboard/touch. Inspect Network (no 404, image decode failures, missing fonts), console (no runtime, hydration, animation errors), DOM (no unexpected duplicated sticky elements), layout (no overflow/CLS). Run actual package manager lint/typecheck/build and existing tests. Never fake passing QA by suppressing errors.

### Acceptance checklist (all mandatory, or report explicit blocker)

- [ ] The three active listing cards open correct live routes and each uses own photography and copy.
- [ ] No live Flight Booking or fourth web-hosting service exists anywhere public.
- [ ] Screenshot L01's incorrect intro layout replaced; B01 portrait, B02 large landscape, B03 small landscape precisely staggered with aligned settled bottom edges.
- [ ] No dark strips, letterboxes, stretched images, broken sources or incorrect service photos.
- [ ] Full-width hero and giant bottom typography, centered statement, two-line offset giant headings, active photo carousel and two asymmetric stories match supplied screenshots within §1 tolerances.
- [ ] Theme/fonts match project Rules; no hotel branding/palette or imported fonts.
- [ ] Existing photos reused; no generated/downloaded replacements; missing slots disclosed and not silently skipped.
- [ ] Actual scroll, hover and selection comparisons recorded, with measured values distinguished from provisional values; no unsupported claims of exact parity.
- [ ] Carousel drag/arrows/keyboard work, labels/CTA are correct, no motion conflict after multiple route transitions.
- [ ] Root selection works across all routes, motion safe, no console/Network/build errors; header/footer and other pages preserved.

### Deliverable from coding agent

Return a concise implementation report with modified file paths, removed public service references, actual route map, per-route image-slot manifest, screenshot comparison pairs, final motion values, build/lint/test results, and any unresolved blockers. Save desktop/mobile screenshots for each section and compare by visible section state rather than by cumulative page y. Do not call the result pixel-perfect without evidence. Do not hand back another concept, generated mockup or generic template in lieu of actual implementation.

---

**Final directive:** The reference is defined by large-scale editorial composition, deliberate negative space, staggered image placement, very large type, large active image carousel, and coordinated scroll movement. Fix the geometry before adding effects. Reuse current images, preserve VORDECH Rules, and ship only the three active services. This file replaces the earlier V2/V3 layout and old image-slot counts wherever conflicting.
