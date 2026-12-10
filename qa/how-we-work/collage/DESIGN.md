# VORDECH — HOW WE WORK / MESSAGE COLLAGE
## STRICT DESIGN & MOTION IMPLEMENTATION CONTRACT

**Scope:** One section only. **Reference:** https://theothersideoftruth.com/ — the message-collage section immediately after the opening city sequence and before the subsequent image gallery. **Target route:** the existing VORDECH How We Work page. Resolve the actual route/component path from the repository. Do not create a second page. **Status:** visual reconstruction specification with mandatory live-reference calibration gate; not a claim of measured animation parity.

> IMPLEMENTATION DIRECTIVE: Reproduce the reference's spatial composition, layered headline, irregular message swarm, editorial media/text pairing, and scroll choreography. Change only brand colors, approved fonts, business content, and media. Do not turn the scene into a conventional agency process section. Do not deliver a static imitation, a generic animation, or a visually simplified fallback. Read this entire file and the repository's rules before touching code. The reference motion must be verified in a real browser before final acceptance.

---

## 0. Evidence, limits, and precedence

| Evidence | What it establishes |
|---|---|
| User's supplied 1440×900 screenshot (browser content x=0–1425, y=89–858; viewport approximately 1426×770) | A specific scroll-phase composition; exact visible arrangement, top gradient, headline overlap, center hairline, media placement, and right-hand prose. |
| Live source page, https://theothersideoftruth.com/ | The selected section has desktop/mobile copies of a headline, exactly 33 message-image elements, a media caption/credit, and two prose paragraphs. The section is between the city introduction and the following gallery. |
| Public assets https://theothersideoftruth.com/image/twitts/ukraine/1x/1.png and https://theothersideoftruth.com/image/twitts/ukraine/1x/2.png | Message silhouettes are individual transparent raster assets with rounded white bodies, tails, shadow, text, and metadata; they are not a conventional card grid. |
| https://step1.dev/gallery/Fms6s09vGq6k0XcxDgrtP | Third-party site-wide description reports GSAP, pinned scenes, rotated images, scattered cards, and scroll reveals. It does not establish this particular section's exact pin range, easing, pointer behavior, or timings. |
| VORDECH-INSIGHTS-DESIGN.md and VORDECH_STRICT_DESIGN.md from prior project specifications | Fraunces variable 560, existing system sans body, IBM Plex Mono 400/600; approved navy/paper/lime/depth palette. |

The actual repository's `rules/` directory was not supplied or directly accessible during this audit. The previous specifications establish the intended theme, but the **repository rules are the final authority**. The public page text and individual images were accessible; direct runtime DOM/CSS/JS instrumentation and screen recording were not available in this audit. The screenshot is not a video. No hover, pin, scroll distance, or animation duration can be derived exactly from a single frame. All motion numbers below are explicitly **reconstruction targets**, not extracted source constants. Mobile geometry is also authored, not measured. Section-relative top and bottom are unknown; viewport-relative checkpoint coordinates are measured/estimated from the supplied screenshot.

**Precedence:** (1) repository rules for fonts, palette, naming and accessibility; (2) live-reference verified layout and motion; (3) screenshot checkpoint; (4) authored implementation targets here. Where reference behavior conflicts with a reconstruction target, correct that target using browser evidence; do not invent a substitute effect. Do not import source code, messages, footage, branding, war content, award badges or tracking scripts. This is a VORDECH adaptation, not a copy of its assets. Exact geometry and choreography are the goals; identical pixels are impossible with different text, fonts, and colors.

## 1. Repository discovery — mandatory before implementation

1. Find the actual How We Work route, layout, and neighboring sections. Identify the existing scroll engine, GSAP version/plugins, theme tokens, font declarations and global header behavior.
2. Recursively inspect `rules/`, `.cursor/rules/`, root project instructions, and any linked design rules; respect the real locations. Open actual local font files/registration. Record paths and variable names in an implementation evidence log.
3. Resolve existing VORDECH color tokens and fonts, not a new palette. Confirm Fraunces 560, IBM Plex Mono 400/600, and system body against rules. If newer rules differ, follow them and document the difference. No remote font imports, fake fonts, or missing-font substitution. System sans is the intentional body font, not a fallback for the display font.
4. Reuse existing smooth scrolling and scroll-trigger integration. Do not install a second scroll engine or duplicate global listeners. Use GSAP/ScrollTrigger if consistent with project rules; otherwise implement the verified behavior with the existing approved engine.
5. Record baseline reference captures and interaction results using Section 11 before signing off. If reference cannot be inspected, mark `REFERENCE_MOTION_UNVERIFIED` and do not label the implementation exact or accepted. Never silently downgrade to fade-in-only.

## 2. Scope lock / composition

Full bleed, one continuous colored canvas, no outer card, no page-sized bordered frame. A very subtle center vertical divider splits the canvas visually without constraining the typography. The existing site header stays as-is. The source screenshot includes fixed header content and a third-party award rail; these are **not section elements** and must not be reproduced. No new navigation, badge, toggle, button, breadcrumb, numbered process grid, or eyebrow above the headline.

The composition has three synchronized zones:

- **Top and middle:** giant uppercase editorial headline, with five line bands and split horizontal anchors. Text and message assets interleave rather than occupy separate grid columns.
- **Message field:** 33 independent chat-shaped fragments of varied widths and heights; varied angles, shadows, and overlapping depth. Several enter/leave viewport edges; most are concentrated over the headline and above the prose. A few cross below the text baseline. The scene is intentionally irregular but deterministic.
- **Bottom:** small square portrait-style motion media in the left half with caption and mono production note below; two left-aligned prose blocks in the right half. The second is indented substantially relative to the first. No card borders or centered paragraph.

Use isolated stacking context. The divider is behind all content. Message layer is not a single flattened raster. Maintain selected words visible in front of selected messages, and selected messages in front of other words. Do not put the entire headline over/under the entire collage. Accessibility order is independent of visual z-order.

## 3. Brand mapping — only approved VORDECH tokens

Prior specifications supply these values; alias actual project tokens after resolving rules. The bold bright field is intentional: do not default this scene to a navy agency hero.

| Visual role | VORDECH target | Usage |
|---|---|---|
| Main saturated field | `#B4DE2C` | Continuous full-bleed plane; replaces yellow |
| Upper color transition | `#27346B` | Replaces blue wash, blends into lime in the first ~100px at checkpoint |
| Headline and prose | `#0F1322` or approved ink `#191A1E` | Deep high-contrast text on lime; use one consistent main token |
| Message surface | `#F8F6F0` | Warm paper; near-white visual weight, not translucent glass |
| Message ink | `#191A1E` | Content text |
| Quote / sender accent | `#27346B` | Thin vertical sender bar and names |
| Muted metadata | `#6D6A60` | Timestamps and captions; ensure actual contrast |
| Divider | Navy with 8% opacity | Subtle vertical hairline |
| Shadow | Navy with 12–18% opacity | Only message objects, not canvas or video |

Sample source background from unobstructed screenshot pixels: top `(126,173,209)`, mid gradient `(168,196,166)`, solid field approximately `(245,229,77)`. These measurements identify the source structure, not colors to reuse.

Use one section-local gradient, not a glowing overlay per bubble: `linear-gradient(to bottom, var(--work-depth) 0px, var(--work-lime) calc(100 * var(--u)))`. At the target phase the gradient appears at viewport top. If reference runtime shows that the wash belongs to a global header or previous section, use the actual transition ownership rather than duplicating it. Keep the rest of canvas flat lime. No ornamental gradient elsewhere.

## 4. Coordinate system / screenshot checkpoint

**Calibration viewport:** `1426 × 770` CSS px, excluding browser chrome and scrollbar. Screenshot document top starts at y=89. x values use content width, not 1440 outer screenshot width. Define `u = measured section clientWidth / 1426` CSS px. Use pixel-derived CSS variables or percentages from this base. At width 1426, `u=1px`. Scale horizontally using `u`; avoid `100vw` scrollbar mismatch. Use viewport-height and intrinsic content flow for the scroll travel, not blindly scale the whole page. At widths ≥1024, keep the original asymmetric grid. The following values describe the **target mid-collage frame**, not the section's start scroll position.

| Region | x | y (viewport relative) | w | h / note |
|---|---:|---:|---:|---|
| Solid lime field | 0 | ~100 | 1426 | Through bottom of viewport |
| Left content margin | 72 | — | — | 5.05% |
| Center hairline | 719 | 0 | 1 | Full visible stage; x≈50.4% |
| Message field visible extent | -45 | 60 | 1471+ | To y≈487; partially clipped at edges |
| Headline row 1 | 72 | 153 | ~650 | ~49 line band |
| Headline row 2 | 72 | 202 | ~650 | ~49 line band |
| Headline row 3 left | 72 | 251 | ~605 | ~49 line band |
| Headline row 3 right | 1005 | 251 | ~365 | ~49 line band |
| Headline row 4 | 405 | 300 | ~700 | ~49 line band |
| Headline row 5 | 700 | 349 | ~666 | ~49 line band |
| Video/media | 72 | 465 | 216 | 216, sharp rectangle |
| Media caption | 72 | 700 | ~640 | Single short line |
| Media note | 72 | 724 | ~590 | 3 compact lines, bottom may continue |
| Body paragraph 1 | 792 | 465 | 575 | ~118 at reference text length |
| Body paragraph 2 | 936 | 598 | 425 | ~94 at reference text length |
| Right content margin | ~56 | — | — | 3.9%; balance with left margin |

Coordinates are visual estimates from the screenshot, tolerance ±8px for major anchors; source intrinsic element boxes and exact section-relative coordinates are not established. Text width is a visual region, not a mandate to stretch the type. Compare matched scroll-phase screenshots with header excluded from the analysis. Preserve the visual footprint when substituting text.

### 4.1 Layout rules

At desktop the stage is full width, with `position:relative; isolation:isolate; overflow:clip`. Place headline anchors with grid/absolute positions inside the story scene, not absolute to the global document. The headline and message layer share the same moving coordinate space. The lower editorial row uses a 50/50 visual division: x≈5% left, x≈55.54% right, second paragraph x≈65.64%. At screenshot checkpoint the video and first paragraph start on precisely the same y. Allow text to run below the viewport; never truncate the media note or body just to fit 770px. Use a measured content end with bottom breathing room (target 64u).

Suggested checkpoint implementation: stage min-height `max(820 * u, 100svh)`; desktop lower editorial top `465 * u`; caption `margin-top:16u`; note `margin-top:8u`; media square `216u`. The stage's actual relation to scroll/pin must be calibrated. Do not set an arbitrary 300vh wrapper without evidence. Do not force pinning if reference is moving normally.

## 5. Typography and copy — exact content hierarchy

Use actual repository font declarations. Desktop headline is **Fraunces normal 560**, tracking `-.01em`, all caps, line-height `0.95–1.0`; target line-box height `49u`. Because Fraunces differs from the reference bold sans, start at `51.6u` with `.95` line-height and fit each fixed phrase by changing approved wording or a small size compensation. Never horizontally squash glyphs, convert headlines to images, or switch to a heavy sans to imitate the source. At desktop keep the five line bands and six anchors. No centered heading, no automatic reflow into a two-column paragraph.

Single semantic heading (visually split into six fragments), exact sample copy for initial build:

| ID | Text | x/u | y/u | Max width/u | z |
|---|---|---:|---:|---:|---:|
| h1 | WE START WITH | 72 | 153 | 650 | 21 |
| h2 | THE RIGHT QUESTIONS | 72 | 202 | 690 | 21 |
| h3 | THEN WE TURN | 72 | 251 | 600 | 43 |
| h4 | IDEAS INTO | 1005 | 251 | 365 | 43 |
| h5 | CLEAR ACTION | 405 | 300 | 700 | 42 |
| h6 | BUILT AROUND YOU | 700 | 349 | 666 | 56 |

Accessible H2 text: “We start with the right questions, then we turn ideas into clear action built around you.” Render one intact screen-reader heading and aria-hidden visual spans, or a single heading with coherent DOM reading order. Preserve the existing page's H1 hierarchy.

Body text: existing system sans, 20u (initial), weight 400, line-height 24u, tracking normal. Use CSS px minimum 16 on smaller viewports. Body block 2 starts ~144u farther right than block 1. Left align, no justified spacing.

**Paragraph 1:**

> Every project starts with a conversation. We listen, understand your goals and map the work around what your business actually needs. From the first brief to delivery, our teams coordinate the details, keep communication clear and build a plan that fits the task.

**Paragraph 2:**

> We work in clear stages: discovery, planning, execution and review. You know what is happening, what comes next and where your feedback makes a difference. We stay focused on the outcome, not unnecessary complexity.

**Media caption:** `FROM BRIEF TO DELIVERY` — body sans, 12u, 600, uppercase.

**Media note:** `VORDECH / HOW WE WORK` newline `A LOOK AT THE PEOPLE, PLANNING AND COLLABORATION BEHIND THE WORK.` — IBM Plex Mono 400, 10.5u, line-height 13u, tracking .09em. Metadata should remain readable; increase contrast if needed. Not a real claim about an actual video until the asset is provided.

## 6. The message swarm — non-negotiable geometry and content

The live reference contains 33 image assets. Implement exactly 33 independently transformable message objects with real selectable text or original SVG/HTML. Do not use a source screenshot, generic speech-bubble emoji, social post UI with avatars/likes, cards with colored borders, or stacked rows. Use short illustrative internal process messages, not actual customer testimonials, and do not imply real client communication. A small accessible description can identify these as illustrative messages without adding a new visible label to the layout.

### 6.1 Bubble construction

- Plain message: single-line warm paper with rounded radius `18u`, min-height `35u`; padding `8u 12u 8u 15u`; width from manifest. Sender/quote message: `12–14u` corner radius, two/three text lines, quote stripe and sender line. No avatar.
- Tail: custom SVG or CSS shape, bottom-left, same paper; approximately `13u × 12u`, organic short pointed tip. It must move and rotate with the entire object. Top edge has gentle pill curvature. No borders, no thick outline.
- Main message font: system sans `16u`, weight 400–500, line-height `19u`. Sender `13u` in depth color. Timestamp `10u` in muted ink, aligned to far right/bottom with `font-variant-numeric:tabular-nums`. Wrap only explicitly multiline bubbles; set time aside so it does not cover text.
- Two shadows max: `0 4u 10u rgb(15 19 34 / .13)` and `0 1u 3u rgb(15 19 34 / .08)`. Slightly diffuse, no big elevation on every element. Use a foreground inner shell with the shadow and separate outer transform wrappers.
- All bubble positions refer to **center x/y before rotation**. Rotation in degrees around center. Width/height are outer face excluding tail/shadow. Render all messages from a stable manifest, not `Math.random()` on each render. Use source screenshot visual pile rhythm; some unobserved/obscured objects have authored placements. Data below is a VORDECH reconstruction, not 33 source-measured boxes.

### 6.2 Locked initial manifest at matched collage checkpoint

`cx`, `cy`, `w`, `h` are design px at base viewport. `z` is stack order within the scene. `r` is rotation. Q = sender/quote format; S = plain. Message texts and timestamps are examples, not claims. Shorten only if approved font metrics require it; keep outer dimensions.

| id | cx | cy | w | h | r | z | type | sender / message | time |
|---|---:|---:|---:|---:|---:|---:|---|---|---|
| 01 | -35 | 139 | 148 | 35 | 0 | 25 | S | Ready to start | 09:01 |
| 02 | 158 | 142 | 225 | 35 | -32 | 35 | S | Let's define the goal | 09:02 |
| 03 | 263 | 179 | 222 | 35 | -26 | 37 | S | The brief is ready | 09:03 |
| 04 | 548 | 143 | 417 | 36 | 19 | 36 | S | What matters most for this project? | 09:04 |
| 05 | 552 | 213 | 238 | 63 | 21 | 27 | Q | Planning / Let's map the requirements. | 09:05 |
| 06 | 780 | 159 | 285 | 77 | 8 | 30 | Q | Operations / We have the full brief. | 09:06 |
| 07 | 668 | 183 | 235 | 35 | -19 | 34 | S | Sharing it with the team | 09:07 |
| 08 | 626 | 228 | 264 | 65 | -12 | 31 | Q | Strategy / Let's agree on the next step. | 09:08 |
| 09 | 495 | 270 | 248 | 35 | -31 | 39 | S | Clear priorities first | 09:09 |
| 10 | 244 | 284 | 175 | 35 | 15 | 32 | S | We can refine this | 09:10 |
| 11 | 302 | 281 | 202 | 36 | 13 | 38 | S | Check the details | 09:11 |
| 12 | 236 | 350 | 248 | 63 | -23 | 29 | Q | Team / We are aligning the plan. | 09:12 |
| 13 | 250 | 430 | 305 | 92 | 4 | 60 | Q | Delivery / The first steps are mapped. Ready for your review? | 09:13 |
| 14 | 170 | 424 | 180 | 37 | -28 | 42 | S | Let's get started | 09:14 |
| 15 | 289 | 416 | 258 | 35 | 10 | 40 | S | Feedback received | 09:15 |
| 16 | 1101 | 81 | 280 | 36 | 2 | 29 | S | The team is aligned | 09:16 |
| 17 | 1096 | 123 | 274 | 36 | 2 | 30 | S | We're on the same page | 09:17 |
| 18 | 1100 | 169 | 269 | 66 | 5 | 32 | Q | Project / Let's confirm the next milestone. | 09:18 |
| 19 | 1063 | 175 | 185 | 36 | -23 | 40 | S | Does this work? | 09:19 |
| 20 | 1097 | 218 | 273 | 36 | 5 | 33 | S | We'll send an update | 09:20 |
| 21 | 1051 | 224 | 206 | 35 | 23 | 36 | S | Reviewing the plan | 09:21 |
| 22 | 1165 | 258 | 220 | 36 | 26 | 37 | S | All details in place | 09:22 |
| 23 | 1116 | 305 | 249 | 35 | 30 | 38 | S | Let's review together | 09:23 |
| 24 | 1247 | 276 | 175 | 35 | 21 | 41 | S | Ready for review | 09:24 |
| 25 | 1250 | 310 | 205 | 35 | 7 | 48 | S | Looks good so far | 09:25 |
| 26 | 1173 | 366 | 225 | 35 | -17 | 45 | S | Let's confirm the scope | 09:26 |
| 27 | 1320 | 376 | 193 | 35 | 26 | 44 | S | Update received | 09:27 |
| 28 | 856 | 270 | 227 | 93 | 2 | 53 | Q | Strategy / Clear milestones. Everyone knows the next step. | 09:28 |
| 29 | 1080 | 338 | 238 | 84 | 5 | 46 | Q | Operations / Checking progress against the brief. | 09:29 |
| 30 | 794 | 355 | 265 | 35 | -15 | 54 | S | Focus on the outcome | 09:30 |
| 31 | 1095 | 424 | 291 | 83 | 23 | 49 | Q | Delivery / Final checks, then a clear handover. | 09:31 |
| 32 | 1270 | 326 | 180 | 36 | -5 | 52 | S | We're ready | 09:32 |
| 33 | 962 | 372 | 187 | 36 | -10 | 47 | S | Keep it simple | 09:33 |

For quote messages with a body longer than the face, use explicitly controlled line breaks and body size ≥14u at base. Keep sender on its own line. Do not expand the quote boxes and destroy overlap. Adjust copy if required. The original reference has white-message stacking and individual image tails. Here use original message construction, with the same structural visual effect. The dense right cluster is intentional. The headline should be obscured in places during the dense phase but fully readable in another phase.

### 6.3 Layer architecture

```html
<section class="work-collage" data-work-scene aria-labelledby="work-title">
  <div class="work-stage" data-work-stage>
    <div class="work-wash" aria-hidden="true"></div>
    <div class="work-divider" aria-hidden="true"></div>
    <h2 class="sr-only" id="work-title">We start with the right questions, then we turn ideas into clear action built around you.</h2>
    <!-- Render each of the six title fragments as direct stage descendants, aria-hidden. -->
    <!-- Render all 33 message outer wrappers as direct stage descendants, aria-hidden. -->
    <!-- Each wrapper owns its numeric z-index; nested inner shell owns local pointer motion. -->
    <div class="work-editorial">
      <figure class="work-media"> <!-- existing actual local video, mute button, caption/note --> </figure>
      <div class="work-prose"><p><!-- paragraph 1 --></p><p><!-- paragraph 2 --></p></div>
    </div>
  </div>
</section>
```

Do not introduce one parent with its own z-index/transform for all 33 bubbles: that would prevent interleaving the headline and messages. A per-message outer element positions and sets scroll transform; inner element handles hover. Each fragment has an independent stack level. Media button must remain reachable above the decorative layer (e.g. z=65 on control if reference behavior permits). Decorative overlays must not block body links or scrolling.

### 6.4 Desktop CSS geometry skeleton (adapt actual project tokens)

```css
.work-collage { position:relative; isolation:isolate; background:var(--work-lime); color:var(--work-ink); }
.work-stage { position:relative; isolation:isolate; overflow:clip; width:100%; min-height:max(100svh, calc(820 * var(--u))); }
/* Set --u to stage.clientWidth / 1426, as a CSS px length, via ResizeObserver. */
.work-wash { position:absolute; inset:0; z-index:0; pointer-events:none; background:linear-gradient(var(--work-depth),var(--work-lime) calc(100 * var(--u))); }
.work-divider { position:absolute; left:50.42%; top:0; bottom:0; width:1px; background:rgb(15 19 34 / .08); pointer-events:none; z-index:1; }
.work-fragment { position:absolute; margin:0; left:calc(var(--x) * var(--u)); top:calc(var(--y) * var(--u)); width:calc(var(--w) * var(--u)); z-index:var(--z); font-family:var(--work-display); font-weight:560; font-size:calc(51.6 * var(--u)); line-height:.95; letter-spacing:-.01em; white-space:nowrap; text-transform:uppercase; pointer-events:none; }
.work-message { position:absolute; left:calc(var(--cx) * var(--u)); top:calc(var(--cy) * var(--u)); width:calc(var(--w) * var(--u)); height:calc(var(--h) * var(--u)); z-index:var(--z); transform:translate(-50%,-50%) rotate(calc(var(--r) * 1deg)); transform-origin:50% 50%; }
.work-message__face { position:relative; width:100%; height:100%; background:var(--work-paper); color:var(--work-message-ink); border-radius:calc(18 * var(--u)); box-shadow:0 calc(4 * var(--u)) calc(10 * var(--u)) rgb(15 19 34 / .13); }
.work-message[data-type="Q"] .work-message__face { border-radius:calc(13 * var(--u)); }
.work-editorial { position:relative; padding:calc(465 * var(--u)) 4% calc(64 * var(--u)) 5.05%; display:grid; grid-template-columns:50% 50%; align-items:start; pointer-events:none; }
.work-media { margin:0; min-width:0; pointer-events:auto; }
.work-media__frame { width:calc(216 * var(--u)); aspect-ratio:1; position:relative; border-radius:0; overflow:hidden; }
.work-media video { width:100%; height:100%; object-fit:cover; display:block; }
.work-prose { min-width:0; padding-left:calc(72 * var(--u)); font-size:calc(20 * var(--u)); line-height:1.2; }
.work-prose p { margin:0; max-width:calc(575 * var(--u)); }
.work-prose p+p { margin-top:calc(10 * var(--u)); margin-left:calc(144 * var(--u)); max-width:calc(425 * var(--u)); }
```

Correct grid padding arithmetic to hit x792 at the base: with 5.05% left, 4% right, and half inner width, the prose column begins at ~720 before 72u indent. Use DOMRect measurement to verify. The sample is geometry guidance; add media and message-specific CSS, avoid global changes. Foreground title/message z-order must be tested, not assumed from markup order. Avoid creating accidental stacking contexts on the editorial container unless required.

## 7. Motion contract — reference calibration required, no generic fallback

### 7.1 What is established versus not established

The screenshot shows a mid-motion or composed state with scattered rotation and layered headline. Source HTML confirms independent message assets. A third-party report describes scroll-driven GSAP and pin-spacer patterns site-wide. **No runtime proof establishes this section's exact motion sequence, pin duration, hover effect, pointer parallax, or even whether individual messages have hover behavior.** Do not claim that physics, drag, magnetic hover, perpetual floating, or pinning is present unless actually observed. The exact effect is the primary deliverable: perform the live audit in Section 11 and use its recorded values to replace the reconstruction targets. If there is no hover effect in the reference, the correct matched behavior is no effect, except the required media control. Do not add gratuitous animation.

### 7.2 Authored initial motion model (calibrate before acceptance)

Use a deterministic progress-controlled scene (not one-shot enter fade, not 33 independent CSS keyframe loops). Initial range hypothesis: `start: 'top top'`, `end: +=1.6 * viewportHeight`, scrub `0.65s`. Test the reference for whether the stage actually pins; **pin only if verified**, and set the measured duration. For non-pinned movement, align start/end to measured scroll landmarks and animate relative to the natural-flow scene. All progress thresholds below are design targets.

| Normalized progress | Required reconstruction state |
|---|---|
| 0.00 | Section begins; headline first fragments visible; messages outside/near their entry edges, body and video in normal flow or below fold. No blank waiting screen. |
| 0.10–0.27 | Headline fragments arrive on distinct horizontal offsets; messages enter from varied edges, preserving independent rotation. Message opacity changes only near entry. |
| 0.27–0.55 | Collage converges toward screenshot arrangement. Some messages pass behind text, others in front. The motion is asynchronous by object, not synchronized grid appearance. |
| 0.55 | **Screenshot match phase:** all 33 objects at manifest positions/rotations; headline at fixed anchor positions; media and paragraph 1 align; dense overlap. |
| 0.55–0.76 | Collage drifts apart on scroll, revealing the complete statement; motion trajectories remain individually varied. |
| 0.76–1.00 | Transition to editorial reading; reveal complete body and media; remove any scroll lock at end. No snap or blank pin spacer. |

Reference validation can change these phases, start/end, directions, opacity and ease. In particular, if the source uses a moving continuous field rather than an explicit exit, reproduce the moving field, not a manufactured exit. The requirement is observable parity, not allegiance to guessed constants.

### 7.3 Per-message trajectories — deterministic seeded authoring

Build three transform tracks: initial displacement, manifest/checkpoint transform, exit displacement. Track x/y in `u` units and convert to px after every refresh. At checkpoint, all offsets = 0, opacity=1, scale=1, rotation = manifest r. Rotation is relative to manifest r for entrance/exit. A concrete reconstruction starting map (IDs inclusive):

| Group | IDs | Start dx/dy (u) | End dx/dy (u) | Start rot offset | End rot offset |
|---|---|---|---|---|---|
| left edge | 01–03 | -260/-65 | -200/120 | -18° | -12° |
| diagonal middle | 04–09 | -90/-260 | 120/-165 | +16° | +12° |
| left lower | 10–15 | -225/140 | -180/200 | -12° | -15° |
| right upper | 16–20 | 160/-220 | 200/-140 | +12° | +16° |
| right cascade | 21–27 | 320/-20 | 230/170 | -16° | +18° |
| center front | 28–33 | 90/240 | 110/220 | +13° | -12° |

Within each group use fixed deterministic index-based variation: `dx += ((id*17)%61)-30`, `dy += ((id*29)%57)-28`, `rot += ((id*7)%9)-4`. Do not randomize on refresh. Recalibrate all per-object tracks against measured reference bounding boxes and transforms. Start times `0.06 + ((id*11)%13)*.012`, converge by .55. Departure starts `.58 + ((id*7)%11)*.009`, reaches end by 1.0. Start opacity `.0–.15` depending on whether already in frame; start scale `.96–1` only if source shows scale. Prefer no scaling if not evidenced. Use linear timeline progress, eased local trajectory segments (`power2.out` entry, `power1.inOut` exit provisional). Reverse scrolling must reconstruct the same checkpoint independent of approach direction; no accumulated drift or random jitter.

### 7.4 Timeline implementation pattern

Use a single GSAP timeline / equivalent approved scroll engine with stable data. Build after font load and media layout. This example is an authored starting scaffold, not original code. It assumes the calibrated mode uses ScrollTrigger and a single progress timeline. Preserve center anchors with `xPercent:-50,yPercent:-50`; GSAP owns scroll x/y/rotation, not CSS transitions on the same element. Use nested face for pointer-only motion. Ensure all start/end function values re-evaluate on refresh.

```js
// In client-only setup, inside a scoped GSAP context. `tracks` is derived from the manifest + calibrated values.
const unit = () => stage.clientWidth / 1426;
const px = n => n * unit();
const tl = gsap.timeline({ paused:true, defaults:{ overwrite:false } });
const duration = 1;
tl.to({}, { duration, ease:'none' }, 0); // normalize timeline length; no visible element
for (const t of tracks) {
  const el = stage.querySelector(`[data-message-id="${t.id}"]`);
  if (!el) throw new Error(`Missing message ${t.id}`);
  gsap.set(el, { xPercent:-50, yPercent:-50, transformOrigin:'50% 50%', x:()=>px(t.inX), y:()=>px(t.inY), rotation:t.r+t.inR, opacity:t.inOpacity });
  tl.to(el, { x:0, y:0, rotation:t.r, opacity:1, duration:.55-t.enterAt, ease:'power2.out' }, t.enterAt);
  tl.to(el, { x:()=>px(t.outX), y:()=>px(t.outY), rotation:t.r+t.outR, opacity:t.outOpacity, duration:1-t.leaveAt, ease:'power1.inOut' }, t.leaveAt);
}
// Headline: separate scroll-owned spans, independent x/y tracks; all offsets zero at .55.
// Background, media and lower editorial motion: include only verified reference effects.
const trigger = ScrollTrigger.create({
  trigger:section,
  start:calibrated.start,
  end:calibrated.end,
  pin:calibrated.pin ? stage : false,
  pinSpacing:calibrated.pin ? true : undefined,
  animation:tl,
  scrub:calibrated.scrub,
  invalidateOnRefresh:true
});
// On teardown: revert scoped context, kill only owned trigger, disconnect observer, remove event handlers.
```

Do not blindly call `gsap.set` and then layer a competing CSS transform on the same outer node. If using CSS anchor transforms, ensure GSAP initial x/y percent resolves exactly, not doubled. Refresh after setting `--u` and re-measure if needed. If actual reference uses time-based entrance plus scroll-driven tracks, implement that separation with measured values and deterministic replay. Ensure `tl.progress(.55)` debug control produces manifest pose, but remove debug UI from production.

### 7.5 Headline track (authored initial offsets)

At checkpoint all fragments have `x:0,y:0,opacity:1`. Suggested pre-checkpoint offsets for h1–h6: `[-48,0],[-110,0],[-65,12],[125,0],[110,0],[175,0]` u. Use staggered arrival between `.04` and `.31`, finish before `.55`. Keep text on its assigned band; no letter-by-letter vertical bouncing or split-character animation unless verified. At checkpoint no mask cuts through a word. If reference uses word translation or clip masks, record and implement exact masks. After checkpoint keep headline in reading pose until source verified departure; do not fade every fragment together unless observed.

### 7.6 Hover / pointer interaction verification and provisional behavior

A screenshot cannot prove a hover effect. Use the source browser to test each visible bubble, headline, video, blank canvas, cursor movement and touch. Observe pointerenter/move/leave, parent transforms, cursor style, shadow/opacity, z-index, and any physics or collision. Record deltas at 0, 80, 160, 320, 600ms and after leave. If source has cursor-reactive movement, implement the measured relationship between pointer position and per-layer transform. If no effect, do not invent one. The provisional hover track below is an **opt-in reconstruction only when source inspection shows local hover lift**, not a default added effect:

- Outer scroll track remains frozen at the current progress; use inner face for local offset.
- `pointerenter`: y=-5u, rotation compensation 2° toward level, scale 1.035, duration .24s, ease `power2.out`; maintain surrounding z-order unless actual source lifts it.
- `pointerleave`: y=0, rotation=0, scale=1, duration .32s, ease `power2.out`. No teleport, no replay of entrance, no lingering transform.
- If cursor-wide parallax is confirmed, use a single pointer listener and `gsap.quickTo`/equivalent on separate inner wrappers, measured per-layer amplitudes; no heavy pointer event layout reads. Do not attach a pointer listener per bubble. Disable hover tracks for `(hover:none)` and `(pointer:coarse)`.
- If reference hover is absent: message objects remain decorative with `pointer-events:none`, no clickable cursor, no hover transform. Do not present fake interaction affordance.
- Do not implement drag, click-to-expand, tooltip, confetti, bubble collisions, looping floating motion, or magnetic CTA unless measured. None is established by available evidence.

### 7.7 Entry, exit, reverse, and scroll ownership

No scroll-jacking, synthetic wheel interception, horizontal document scrollbar, double smooth scrolling, or artificial loading state. Reuse the approved global engine; subscribe to existing scroll updates only. Scroll down/up, fast wheel, trackpad, touch, keyboard page keys, route navigation, refresh at mid-scroll, and resize must not break the scene. If pinning is present, match source pin start/end and spacing and do not leave a large empty gap. If source does not pin, do not pin the VORDECH section. Recreate initial state from real scroll progress when returning to page. Don't attach animations to viewport fixed positions except verified pinning and existing site header.

## 8. Media — small, real, secondary, not a hero

Use original or properly licensed VORDECH footage: real office collaboration, hands annotating a project plan, a teammate at a workstation, or candid discussion. Match the reference's subdued small rectangular visual rather than a big cinematic panel. Target: original 8–12s square crop, 1080×1080 deliverable, subject centered, natural light, warm-neutral grade, no visible unrelated logos, no embedded text, no watermarks. Use a real poster from the same footage. Suggested paths, resolve repository convention first:

```
public/media/how-we-work/collaboration.mp4
public/media/how-we-work/collaboration.webm
public/media/how-we-work/collaboration-poster.webp
```

Do not claim supplied files exist; none were provided. Source's screenshot shows a small sound icon in the top-right of the video. Use an actual functional sound toggle with proper accessible label (Mute/Unmute), 44×44 interactive hit area, visually ~18u icon. Autoplay muted and playsinline only when permitted; pause offscreen; allow user control. Preserve actual source loop/play behavior after verification. No large central play button except if user/browser requests manual playback. No external video embeds, no stock placeholder, no broken asset, no lorem ipsum. A real poster is the legitimate initial media state, not a substitute for missing motion footage. Missing real media is an acceptance blocker, not permission to replace it with a gradient or a black box.

## 9. Responsive contract (authored targets; verify against reference mobile)

Do not shrink the entire desktop composition into a tiny mobile image. Maintain an expressive overlapping scene and asymmetry with legible body. Source text includes desktop/mobile duplicate markup, so mobile may have distinct line breaks. Audit the source at 390×844 and 768×1024 and update layout if necessary.

| Width | Behavior |
|---|---|
| ≥1024 | Full desktop coordinate system; five line bands; 33 objects; lower two-column asymmetric editorial layout. |
| 768–1023 | Maintain two visual halves, same 33 objects. Set headline floor ~38px; adjust x anchors where needed to prevent unintended clipping. Media 180–210px square, body 17–19px. If exact source tablet stacks, match it. |
| ≤767 | Preserve the scene, not grid. Use 20px gutters, a six-fragment headline with explicit lines, 32–42px display size based on width, line-height .98. Stage upper cluster occupies ~430–520px; lower media and prose follow in one column. Maintain intentional edge cropping and independent motion. No horizontal overflow. |

Mobile initial target at 390px: h1 `(20,100)`, h2 `(20,137)`, h3 `(20,174)`, h4 `(150,211)`, h5 `(20,248)`, h6 `(68,285)`; adjust phrase length to fit. Use original DOM objects and a separate deterministic mobile coordinate map: `cxMobile = cx/1426 * (390+180) - 90`; `cyMobile = 35 + cy*.82`; width factor `.68` with min 105px, max 230px; height from text with 13px body and 9px meta. Maintain all 33 in the scene over its full scroll sequence, while some intentionally crop out of view; don't cram all 33 fully visible simultaneously. Key quote cards may be repositioned at `(100,335)`, `(260,180)`, `(250,365)` if needed to retain readable silhouettes. This initial map is not claimed as source mobile behavior. Preserve overlap and scene hierarchy, then calibrate using mobile captures. Video start approx y=490 with 180–216px square; caption below; prose begins after media note with 26px spacing; second paragraph indented 24px. Adjust actual content height, do not clip copy. Do not use a separate static mobile fallback. Touch scroll retains source motion and reverse behavior. Touch does not simulate mouse hover.

## 10. Performance, accessibility, and no-fallback requirements

The normal experience must deliver all verified motion. Do not replace GSAP/approved engine with simple opacity effects, skip animation on ordinary devices, omit the swarm, substitute generic images, hide the headline, or remove the media. **Reduced motion is a required user accessibility preference, not a design fallback:** if `prefers-reduced-motion: reduce`, disable non-essential animation/pinning, show the headline and prose fully, keep a controlled static collage that does not obscure readable content, and provide user-controlled video. Respect existing rules and WCAG. Keep static accessible content readable during hydration; animation failure must not leave users trapped or text invisible, but report failure as a release blocker. Never deliberately ship an inaccessible blank page to enforce a no-fallback policy.

- Decorative bubbles `aria-hidden=true`; one accessible explanatory description of illustrative process messages if helpful. No 33 focusable decorative elements. Native video controls/keyboard-accessible sound button, focus visible.
- Test 200% zoom and text scaling; preserve reading order, no clipped content. Respect reduced motion on initial load and preference change.
- Use transform/opacity for motion; no per-frame layout thrashing, no animating top/left with JS. Set `will-change` only during active motion if beneficial, remove on exit. Keep 33 message DOM objects lightweight; avoid canvas unless live reference requires it.
- Font load: wait for `document.fonts.ready`, then verify actual display and mono faces with `document.fonts.check()` plus computed font and DevTools rendered-font inspection. No invisible font placeholders or random fallback font at capture.
- No duplicate observers, pins, GSAP contexts or event handlers. Clean up on route unmount and dev Strict Mode remount. Refresh on relevant resize, font load, image/video metadata and layout changes. Avoid resize refresh loops. No global theme modifications.
- Test keyboard and native scroll; no body scroll lock. Target stable frame times in the existing app; use DevTools performance trace rather than claiming unmeasured FPS. No uncaught errors, no 404 assets, no console warnings from animation setup.

## 11. Mandatory live-reference calibration protocol (perform before acceptance)

This is the missing evidence needed for the user's exact-motion requirement. Use Chrome/Edge DevTools or Playwright in the actual development environment with access to the reference. This section is a concrete procedure, not a claim that measurements have already been collected. Do not bypass access restrictions; if site blocks inspection, use manual screen recordings and record what cannot be verified.

1. Open the live reference at 100% zoom, desktop viewport 1426×770; disable OS reduced motion for standard motion capture. Wait for fonts/assets/preloader to settle. Locate the section by the headline immediately before the 33 `/image/twitts/` assets. Inspect common ancestors and determine actual section boundary, transforms, and whether pinning belongs to this section. Record computed CSS, DOMRect, transforms, transform-origin, opacity, z-index, sticky/fixed/pin ancestors, clip/overflow, and any source stylesheet rules accessible through standard DevTools. Distinguish parent transform from child transform.
2. Capture scroll positions from before entry through full exit, every 100 CSS px or finer around transitions. At each scroll stop, wait at least 700ms and capture both immediate and settled state. Find closest frame to supplied screenshot; use it as checkpoint C. Record section top, scrollY, stage top, viewport dimensions, stage geometry, video and paragraph boxes, 33 objects' geometry, title fragment positions, and background ownership.
3. Capture a real wheel/trackpad motion recording at normal speed, with timestamps, plus a reverse pass. Measure scroll-to-motion latency and settling time; distinguish scrub smoothing from fixed-time animations. Identify entry/exit edges, rotations, scaling, opacity, any gravity-like path, timing offsets and z changes. Test after the user stops scrolling: if messages keep moving, measure loop/settling; if they stop, don't add autonomous loops.
4. Test pointer movement and hover: blank canvas, each exposed bubble, headline and media. Record before/after at 0/80/160/320/600ms; pointer leave and reverse scroll while hovered. Use DevTools to confirm element under pointer and actual cursor. Note whether the card is interactive or decorative. Capture exact effects if present. Measure video mute interaction and viewport playback.
5. Repeat at 1366×768, 1920×1080, 768×1024, 390×844. Record responsive source behavior; do not infer it from desktop alone. Identify whether source uses separate markup at breakpoints.
6. Write `reference-motion.json` containing verified values; replace authored guesses in the component. Store captures locally in an ignored audit folder, not public assets. Do not include copied source messages or media in final website.

### 11.1 Browser console measurement helper

Run on the reference in DevTools. This is read-only geometry measurement, not copied reference code. First locate and inspect the actual stage root manually. The initial selector is known from the public asset URLs. Confirm exactly 33 selected elements for the active desktop/mobile branch; if hidden duplicate images exist, filter by rendered branch, not by viewport intersection. Capture offscreen objects too.

```js
const images = [...document.querySelectorAll('img')].filter(e =>
  (e.currentSrc || e.src || '').includes('/image/twitts/')
);
function captureNode(e) {
  const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
  const parents = [];
  for(let p=e.parentElement, i=0; p && i<8; p=p.parentElement,i++) {
    const a=getComputedStyle(p), b=p.getBoundingClientRect();
    parents.push({ tag:p.tagName, cls:String(p.className), x:b.x,y:b.y,w:b.width,h:b.height,
      transform:a.transform, position:a.position, z:a.zIndex, opacity:a.opacity, overflow:a.overflow, origin:a.transformOrigin });
  }
  return { src:e.currentSrc || e.src, x:r.x,y:r.y,w:r.width,h:r.height,
    transform:s.transform, origin:s.transformOrigin, opacity:s.opacity, z:s.zIndex,
    display:s.display, visibility:s.visibility, cursor:s.cursor, pointerEvents:s.pointerEvents, parents };
}
const snapshot = () => ({ t:performance.now(), scrollY, width:document.documentElement.clientWidth,
  height:innerHeight, objects:images.map(captureNode) });
// Capture at each measured scroll/hover state and save output to local audit log.
console.log(JSON.stringify(snapshot()));
// `images` may require a fresh query if the reference switches its DOM on resize.
// If GSAP/ScrollTrigger is exposed through a legitimate public global, inspect registered trigger ranges:
const st = window.ScrollTrigger || window.gsap?.plugins?.ScrollTrigger;
if (typeof st?.getAll === 'function') console.table(st.getAll().map(t=>({start:t.start,end:t.end,progress:t.progress,pin:!!t.pin,scrub:t.vars?.scrub,trigger:t.trigger?.className})));
```

BoundingClientRect includes rotation and scale. For unrotated box sizes use `offsetWidth/offsetHeight` or computed dimensions in addition; transformed bounds alone are insufficient to recover true card width. Record ancestor transforms and actual rendered source image bounds including transparent padding. Do not treat the source image's raster dimensions as its displayed face size. Add inspected title/media/text nodes to the capture log; do not assume arbitrary class names. Manual scroll samples should use browser native scroll if the site scrolls natively, or actual wheel events if the scroll engine intercepts them. A `window.scrollTo` test alone may not match smoothed scroll.

### 11.2 Calibration record schema

```json
{
  "referenceUrl": "https://theothersideoftruth.com/",
  "viewport": {"width":1426,"height":770},
  "status": "UNVERIFIED_UNTIL_RUNTIME_CAPTURE",
  "checkpoint": {"scrollY":null,"sectionTop":null,"stageTop":null},
  "scroll": {"pinned":null,"startPx":null,"endPx":null,"scrubSeconds":null,"settleMs":null},
  "messageTracks": [],
  "headlineTracks": [],
  "hover": {"observed":null,"target":null,"enterMs":null,"leaveMs":null,"samples":[]},
  "media": {"autoplay":null,"loop":null,"muteBehavior":null},
  "responsiveCaptures": [],
  "limitations": []
}
```

Null values mean unknown, not zero, false or permission to skip. Populate from measured evidence. If source runtime is unavailable, the authored reconstruction can be reviewed as a prototype, but acceptance status remains blocked. Do not use a fake calibration record.

## 12. Implementation structure and completion gates

Use actual framework and naming conventions. Suggested minimal separation:

```
components/how-we-work/WorkMessageScene.(tsx|vue|...)
components/how-we-work/work-message-data.(ts|js)
components/how-we-work/work-message-motion.(ts|js)
components/how-we-work/work-message-scene.css
public/media/how-we-work/...
.audit/reference-motion.json  # local audit evidence, not production UI
```

Order: inspect rules → locate insertion point → measure reference → build static phase-C geometry → integrate local fonts/media → implement calibrated timeline → pointer/media interaction → responsive verification → performance and cleanup → report. Modify only this section and strictly necessary integration points. Do not redesign the existing header, footer, adjacent How We Work sections or other routes. No global reset or theme replacement.

### 12.1 Non-negotiable visual acceptance

- [ ] Reference scope is precisely the supplied section, not the opening hero or next image gallery.
- [ ] Full-bleed lime canvas, narrow top depth wash, center vertical hairline, no outer container or boxed background; measured geometry agrees at C.
- [ ] Existing VORDECH rules and actual font assets inspected; display/body/mono roles verified. No unapproved fonts or source styling assets.
- [ ] Exactly 33 message objects, mixed plain/quoted styles, tapered tails, subtle shadow, deterministic varied angles and sizes; no uniform grid. Independently animatable; no raster screenshot of scene.
- [ ] Five staggered headline bands, six fragments, correct left/center/right anchors and interleaving occlusion. Fully readable in clear phase. No global z-index that flattens all layering.
- [ ] Left media square x≈72/y≈465/w≈216/h≈216 at base C; first paragraph x≈792 and same top; second paragraph x≈936, appropriate indent. Major anchor tolerance ±8px at matched base frame; text differences documented.
- [ ] C-phase per-message centers, face widths, and rotation compared against source; for identifiable counterparts target ±12px center, ±10px face width, ±3° rotation at base. These are engineering targets, not existing measurements. Account for font/asset transparency differences and occluded objects.
- [ ] No source war content, source branding, award rail, fake testimonials, extra controls, card-grid process design, stock placeholder or unsupported business claims.

### 12.2 Non-negotiable motion acceptance

| Test | Pass condition |
|---|---|
| Reference motion evidence | Live reference samples and actual screen recording available; calibrated ranges recorded; unknowns explicitly marked. |
| Scroll entry / settle | Same observable order, directions, rotation, opacity, and layering as reference, not generic stagger. Compare identical normalized scene progress and real scroll offsets. |
| Mid-collage phase | At checkpoint C, composition matches target; returning from below yields same object state within visual tolerance. |
| Scroll distances | Verified start/end positions within ±30 CSS px at base or ±3% of calibrated travel, whichever is larger; pin state matches source. |
| Intermediate transforms | Compare at least 8 progress samples, all 33 tracks where visible. For independently measurable items target center error ≤15u and rotation error ≤4°. |
| Time response | Entry/settling and any hover durations within ±50ms or ±10% of measured values, whichever is larger. No invented mouse effect. |
| Hover | Reference present: reproduce exact observable response and leave behavior. Reference absent: no decorative hover. Test actual media button. |
| Reverse / fast scroll | No jump, stale state, stuck animation, random positions, or extra pin spacer. |
| Mobile and resize | Active responsive motion; no horizontal scrollbar, overlapped prose, clipped controls, or static substitution; compare source mobile captures. |
| Accessibility | Reduced-motion and keyboard/zoom behavior pass; content accessible independent of decorative collage. |
| Integration | No broken assets, missing fonts, console errors, duplicate triggers or changed neighboring sections. |

### 12.3 Final report required from implementing developer / Cursor

Report actual files changed, rules read, font files and tokens used, reference observations and recorded values, viewport screenshots at entry / 25% / C / 75% / exit, reverse and hover clips if applicable, responsive verification, and unresolved issues. Include visual-diff overlays only for internal validation; colors/typography are intentionally different. Do not claim exact parity from a single screenshot. Do not mark complete if the runtime evidence, required media, fonts, or motion is missing. Do not return merely a plan or a static component. The code must render the designed scene inside the existing How We Work route, and the live implementation must pass these gates.

**Final instruction:** the spatial pattern, visual rhythm, stacking, and measured behavior are the design. VORDECH typography, colors, copy, and licensed assets are the only intended adaptation. No creative reinterpretation of the section, no simplified motion, no static substitute, no new component pattern.
