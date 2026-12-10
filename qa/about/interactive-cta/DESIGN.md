# VORDECH — Interactive department CTA
**Design contract · v1.0 · 02 December 2026**

**Scope:** Replace only the existing “Let’s move your business forward” section on the About Us page. Preserve its contact integration, the header, footer, all other sections and the site's existing typography. This document is a mandatory implementation contract, not a mood board. Do not convert the physics area into a conventional card grid, carousel, sortable list or generic animation.

## 1. Source audit and evidence

- Live reference: https://mkvision.studio/over-ons/ — closing CTA. The retrieved page confirms the heading, short description, nine service labels and a “Let's work” contact link. It also mentions GSAP elsewhere in the page.
- Supplied reference screenshot (537 × 744): `reference/mkvision-mobile.webp`. The screenshot shows a rounded orange panel on dark navy, copy at top, a large empty interaction area, nine loosely piled capsule labels, three treatments (dark filled, pale filled, outlined) and a separate CTA near the bottom. Approximate panel bounds x=10–518, y=13–678; corner radius 16 px; copy inset 35 px; pill height 44 px; pills occupy y≈397–566 in the captured state. Labels are horizontal at rest in this capture. Reference colors sampled from screenshot: orange #F83C01, navy #0B1423, pale #EEEAE7. Do NOT import the orange into VORDECH.
- Current VORDECH screenshot (1440 × 653): `reference/vordech-current.webp`. Existing copy, six department options and lime CTA; warm neutral background sampled #EFEEE7. Existing section content starts around x=80; primary content ends around x=1345. Current department selectors are a static 3×2 grid, which must be replaced.
- User describes click-and-drag behavior: the tiles move along with the drag. This is a required behavior, not a claim that the source JavaScript was inspected.
- Audit limitation: live text and supplied screenshots were available, but interactive runtime/JS source could not be inspected through the available browser retrieval; direct network fetch from the build container failed. The original collision model, gravity, exact hover motion, click handler and timings are unverified. The specification below reconstructs the desired behavior with real 2D physics. All numbers below are VORDECH implementation targets, not measured original animation constants. Exact behavioral parity must be confirmed with manual comparison in a real browser.

![Reference CTA](reference/mkvision-mobile.webp)

![Current VORDECH CTA](reference/vordech-current.webp)

## 2. Locked layout and copy

At desktop, place two side-by-side vertical panels, left copy column and right physics panel. No duplicated heading or duplicate static desktop selection grid.

```
┌─────────────────────────────────────────────────────────────────────┐
│  LEFT / COPY (43%)           RIGHT / PHYSICS (57%)                   │
│                             ╭───────────────────────────────────╮  │
│  LET'S WORK TOGETHER         │ CHOOSE A DEPARTMENT                │  │
│  Let’s move your             │ Drag or select a tile             │  │
│  business forward.          │                                   │  │
│  Tell us what you need...    │     open space for falling/drag   │  │
│                             │                                   │  │
│  [DISCUSS REQUIREMENTS ↗]    │  ( Finance ) ( Technology )       │  │
│                             │  ( Travel )   ( Hosting )         │  │
│  Optional selection status  │    ( Dispatch ) ( Not sure yet )   │  │
│                             ╰───────────────────────────────────╯  │
└─────────────────────────────────────────────────────────────────────┘
```

Actual tiles use full department names below. Diagram shows indicative settled positions only; physics determines final positions. Left copy column remains stable while tiles move. Vertical order: eyebrow, heading, description, CTA, reserved live selection status. Right panel: heading, helper, physics stage; the header and stage are separate layout regions so the tiles cannot cover header text. No fixed site navigation inside this component.

### Exact visible text

- Eyebrow: `LET'S WORK TOGETHER` (new, deliberately introduced for reference-like hierarchy).
- Heading: `Let’s move your business forward.`
- Description: `Tell us what you need and we'll help identify the right department for your next step.`
- Right label: `CHOOSE A DEPARTMENT`
- Right helper: `Drag or select a tile` (mobile: `Drag or tap a tile`).
- CTA: `DISCUSS REQUIREMENTS` plus existing arrow icon if used elsewhere on the site.
- Selection status: `Selected: {department}`; initially empty, with space reserved. Do not invent a department or automatically select one when simulation starts.

### Department contract (all six, no additional services)

| ID | Visible text | Base treatment |
|---|---|---|
| finance | Finance & Accounting | Navy filled |
| technology | Technology & Digital | Cream filled |
| travel | Travel Assistance | Transparent with navy outline |
| dispatch | Truck Dispatch | Cream filled |
| hosting | Hosting Services | Navy filled |
| unsure | Not sure yet | Transparent with navy outline |

Use existing department IDs if different: map these canonical IDs to the existing form routing without changing backend contracts. “Not sure yet” is an option, not a sixth operating department. No service numerals on pills. Keep labels legible, on a single line at supported widths.

## 3. Visual tokens and exact geometry

First inspect existing VORDECH CSS variables and type system. Reuse actual existing tokens if available. These are fallback targets based on the screenshot, except lime is an approximate visual match (not a verified existing CSS value):

```css
--cta-bg: #EFEEE7;
--cta-ink: #0B1423;
--cta-lime: #A1C819;
--cta-cream: #EFEEE7;
--cta-muted: #41454B;
```

Do not add a new typeface, orange, gradients, glass effects, decorative icons or shadows to idle pills. Existing display font and body font must be inherited. No extra section background or giant wordmark. Panel fill uses VORDECH lime; text and border navy. Use the existing button component in lime with navy text.

| Element | Desktop ≥1024 | Tablet 768–1023 | Mobile ≤767 |
|---|---:|---:|---:|
| Outer horizontal inset | clamp(48px, 5.56vw, 80px) | 32 px | 16 px |
| Max inner width | 1440 px | 100% | 100% |
| Section vertical padding | 80 px | 64 px | 44 px |
| Layout | 43:57 (after gap) | stacked | stacked |
| Column/row gap | 56 px | 32 px | 28 px |
| Heading | clamp(38px, 3.5vw, 56px), line-height 1.04 | 44 px | clamp(32px, 8vw, 40px) |
| Description | 17 px / 1.6 | 17 px / 1.6 | 16 px / 1.55 |
| Left content alignment | vertical center | start | start |
| Panel total height | 480 px | 460 px | 420 px (≤360: 460px) |
| Panel radius | 24 px | 20 px | 18 px |
| Panel padding | 24 px | 24 px | 16 px |
| Panel header | 13 px label, 14 px helper | same | 12 px / 13 px |
| Pill height | 52 px | 48 px | 44 px |
| Pill text | 18 px | 17 px | 15 px (≤360: 14px) |
| Pill padding X | 20 px | 18 px | 14 px |
| Pill border/radius | 2 px / 999px | same | same |

Desktop at width 1440: section inner width 1280, gap 56, left ≈526 and right ≈698; panel x≈662, right edge≈1360. The current VORDECH screenshot content boundary is near x=1345; small difference is intentional. Make entire section about 640px high at desktop with the panel dominating, not 100vh. At mobile keep copy first, then physics. CTA stays in copy above panel; preserve readable text and no horizontal scroll.

```css
.vd-cta { background: var(--cta-bg); color: var(--cta-ink); padding:80px clamp(48px,5.56vw,80px); }
.vd-cta__inner { max-width:1440px; margin-inline:auto; display:grid; grid-template-columns:minmax(0,43fr) minmax(0,57fr); gap:56px; align-items:center; }
.vd-cta__panel { min-width:0; box-sizing:border-box; height:480px; border-radius:24px; background:var(--cta-lime); padding:24px; display:flex; flex-direction:column; gap:12px; }
.vd-cta__stage { position:relative; flex:1 1 0; min-height:0; overflow:hidden; isolation:isolate; touch-action:pan-y; }
.vd-cta__tile { box-sizing:border-box; white-space:nowrap; height:52px; padding:0 20px; border:2px solid var(--cta-ink); border-radius:999px; font:inherit; font-size:18px; line-height:1; cursor:grab; user-select:none; -webkit-user-select:none; touch-action:none; }
.vd-cta__stage[data-physics='ready'] .vd-cta__tile { position:absolute; top:0; left:0; transform-origin:50% 50%; will-change:transform; }
.vd-cta__tile[data-dragging='true'] { cursor:grabbing; z-index:3; }
.vd-cta__tile:focus-visible { outline:3px solid var(--cta-ink); outline-offset:3px; }
.vd-cta__tile[aria-pressed='true'] { box-shadow:inset 0 0 0 2px currentColor; }
.vd-cta__stage:not([data-physics='ready']) { display:flex; flex-wrap:wrap; gap:10px; align-content:end; align-items:center; }
@media (max-width:1023px) { .vd-cta { padding:64px 32px; } .vd-cta__inner { grid-template-columns:minmax(0,1fr); gap:32px; } .vd-cta__panel { height:460px; border-radius:20px; } .vd-cta__tile { height:48px; padding-inline:18px; font-size:17px; } }
@media (max-width:767px) { .vd-cta { padding:44px 16px; } .vd-cta__inner { gap:28px; } .vd-cta__panel { height:420px; border-radius:18px; padding:16px; } .vd-cta__tile { height:44px; padding-inline:14px; font-size:15px; } }
@media (max-width:360px) { .vd-cta__panel { height:460px; } .vd-cta__tile { font-size:14px; } }
@media (prefers-reduced-motion:reduce) { .vd-cta__tile { touch-action:pan-y; will-change:auto; } }
```

Apply missing text styles and treatments from tables, e.g. `[data-tone='dark']` navy fill, cream text; `[data-tone='light']` cream fill, navy text; outline transparent, navy text. All styles must be scoped. For nonphysics fallback, allow natural panel height if labels would overflow and set tile touch-action to pan-y. Do not hide long labels with ellipsis.

## 4. Motion — non-negotiable behavior

**Use real rigid-body physics**, recommended Matter.js 0.20.0 (or existing compatible version). GSAP ScrollTrigger may handle one-time reveal; it must not own the transforms of individual physics bodies. Native drag-and-drop, dnd-kit sortable lists, a CSS-only bounce and independently draggable overlays without collisions are unacceptable substitutes. Reference API: https://brm.io/matter-js/docs/ and https://brm.io/matter-js/docs/classes/Constraint.html .

| Event | Required result | Target |
|---|---|---|
| Section first enters viewport | Left text reveals; right panel fades in; six pills fall and settle | 25% intersection; reveal 550ms, y=18px, ease-out; drop intervals 75ms |
| Hover (fine pointer) | Clear grab cursor and subtle visual treatment | 140ms color/border transition; no translation/scale of physics hitbox |
| Pointer down | Capture pointer; remember exact point grabbed on pill | Immediate; no snapping to center |
| Movement crosses drag threshold | Attach a spring constraint; pill follows mouse/finger freely in X and Y | 5px mouse / 8px touch; stiffness 0.28–0.38; damping 0.12–0.18 |
| Drag into another pill | Other pill gets physically displaced and rotates naturally | Continuous collision response |
| Release after movement | Remove constraint; preserve momentum; fall, bounce lightly, settle in new position | No reset to starting slot; maximum release speed 16px/physics step |
| Tap/click without threshold | Toggle single department selection | Immediate, state reflected in left status and form |
| Repeated interactions | World remains playable | No automatic reposition/reset between drags |
| Scroll away and return | Pause simulation when offscreen, resume from same positions | No repeated entrance drop |

Gravity downwards only. The idle pile must become still; no perpetual floating, spinning or looping movement. Labels may tilt slightly when pushed and rotate on release, but do not force them to snap to fixed slots. Start horizontal; choose initial positions and angles to keep resting pile mostly readable (visual QA target, not guaranteed every moment of user manipulation). No confetti, sound, exaggerated bounce or elastic wobble. Use sensible mass scaling so larger pills feel slightly heavier.

## 5. Physics implementation contract

Render six real DOM `<button type="button">` elements for accessible text and styling; use a headless Matter.js engine, not a screenshot or canvas-only text. Measure each button after `document.fonts.ready` and after layout. Bodies must match their exact border-box width and height. Recommended `Bodies.rectangle(x,y,w,h,{chamfer:{radius:h/2-1},...})` approximates capsule geometry. Four static boundaries prevent escape. Inner physical stage is measured with `clientWidth/clientHeight`; leave 6px collision inset for focus rings. Stage coordinates use `getBoundingClientRect()` and are independent from document scroll. Never mix viewport/client coordinates with document offsets. A fixed-step simulation updates DOM transforms, using positions relative to stage.

### Initial engine settings (tune only after visual comparison)

```ts
import { Engine, Bodies, Body, Composite, Constraint, Sleeping, Vector } from 'matter-js';
const engine = Engine.create({ enableSleeping:true, positionIterations:10, velocityIterations:8, constraintIterations:4 });
engine.gravity.x = 0;
engine.gravity.y = 1;
engine.gravity.scale = 0.001;
const bodyOptions = { restitution:0.26, friction:0.24, frictionStatic:0.45, frictionAir:0.035, density:0.001, sleepThreshold:60 };
function createPill(x:number,y:number,w:number,h:number) {
  return Bodies.rectangle(x,y,w,h,{ ...bodyOptions, chamfer:{radius:h/2-1} });
}
function walls(w:number,h:number) {
  const t=100, p=6, opt={isStatic:true, restitution:0.18, friction:0.35};
  return [Bodies.rectangle(p-t/2,h/2,t,h+2*t,opt), Bodies.rectangle(w-p+t/2,h/2,t,h+2*t,opt), Bodies.rectangle(w/2,p-t/2,w+2*t,t,opt), Bodies.rectangle(w/2,h-p+t/2,w+2*t,t,opt)];
}
function renderBody(el:HTMLElement, b:Matter.Body, w:number,h:number) {
  el.style.transform=`translate3d(${b.position.x-w/2}px, ${b.position.y-h/2}px,0) rotate(${b.angle}rad)`;
}
```

The TypeScript snippets describe critical integration pieces, not a standalone runnable component. Add type imports appropriate to the project's compiler. Do not call both `Runner.run` and a custom `requestAnimationFrame` engine loop. Use one fixed 1000/60ms accumulator loop, cap elapsed frame time to 50ms, and at most three updates per frame. Clamp excessive velocities without zeroing normal momentum. Keep DOM layout reads out of frame loop. Use a generation/token or AbortController for asynchronous initialization, font readiness and teardown.

### Spawn plan

Use deterministic, nonoverlapping spawn positions within the top half of the stage (above the eventual pile), adapted to measured tile widths. Add the six bodies one at a time, every 75ms; hidden buttons become visible as added, unless focus arrives earlier (then finish initialization immediately). Candidate normalized X anchors: 0.26, 0.71, 0.40, 0.68, 0.24, 0.78; clamp centers to legal extents. Find a nonoverlapping location using body bounds and retry on the next physics step if necessary. Avoid initial overlapping bodies and intersecting walls. Fallback on small stage: place using a measured nonoverlapping packed layout and skip the stagger if there is insufficient spawn room. Target settling within 3–5 seconds under normal conditions. Do not use random sizes or persistent random motion. Keep panel header/CTA outside the world.

### Pointer interaction (mandatory, implement with Pointer Events)

Use a native DOM listener on each tile or delegated stage listener. No browser HTML drag ghost. Support mouse, touch and pen via one active pointer ID. On primary pointerdown, save `pointerId`, starting coordinates, tile ID, and the local grab anchor. Capture on the tile (`setPointerCapture`). Do not attach the constraint until the movement threshold is crossed. Below threshold treat pointerup as normal selection. Avoid default click synthesis double toggles: select on native click only, and suppress exactly the click following a drag; ensure keyboard clicks (`detail === 0`) always work. If suppression is pending and a new pointerdown occurs, clear stale suppression. Stop propagation only as necessary; blank stage must allow normal scrolling and wheel must not be consumed.

```ts
// On threshold crossing; p is current pointer in stage-local coordinates.
// grabWorldOffset was recorded at pointerdown relative to body center.
Sleeping.set(body, false);
const localAnchor = Vector.rotate(grabWorldOffset, -angleAtPointerDown);
const constraint = Constraint.create({
  pointA: { x:p.x, y:p.y },
  bodyB: body,
  // Matter uses an initially world-oriented offset which rotates with body.
  pointB: Vector.rotate(localAnchor, body.angle),
  length: 0,
  stiffness: 0.34,
  damping: 0.15,
  render:{visible:false}
});
Composite.add(engine.world, constraint);
// On pointermove: update constraint.pointA in local stage coords.
// Clamp anchor to stage bounds (inset 6px); static walls contain entire body.
// Do not manually set body.position while the constraint is active.
// On pointerup: remove constraint, preserve body velocity, cap speed if >16.
// On cancel/lost capture/blur/resize/unmount: remove constraint and clear drag state.
```

For a realistic release, the engine's velocity is the primary source; cap the magnitude with `Body.setVelocity` rather than applying arbitrary force. A quick flick should visibly displace other pills. If pointer moves very rapidly, use velocity limits/substeps so a tile cannot tunnel through walls. No drag-induced page navigation, form opening, selection, page jumping or reset. Set `data-dragging` only during actual drag. Do not permanently change z-index. On touch, `touch-action:none` only on physics-enabled tiles; the rest of the panel and page remain scrollable.

## 6. Selection and contact integration

Use one logical state `selectedDepartment: string | null`, independent from physics state. A tap/click or Enter/Space toggles the clicked department; selecting another clears previous selection. Selection must not reposition the tile. Show a high-contrast inset ring (and accessible pressed state) without changing body dimensions. No hidden text, no automatic navigation on drag. Status uses `aria-live="polite"` and shows the current selection. The existing CTA opens the existing requirement/contact flow and preselects the mapped department. With no selection, use current general inquiry flow or “Not sure yet” without faking a user choice. Preserve existing analytics and form submission; if no existing contact handler exists, implement integration with real site contact route/form, not a dead button or fake success. CTA is separate from simulation. Verify back/close behavior retains selected department. A page reload may reset both pile and choice.

## 7. Responsive, lifecycle and accessibility

- DOM order follows department table. `aria-pressed` for single-choice toggle buttons; accessible group label via `role="group"` and `aria-labelledby`. Visible label and programmatic name match. Keyboard works even without physics; do not force drag as a prerequisite.
- Reduced motion: skip all reveals and physics; render a static wrapping set of same six pill buttons, still selectable. JS disabled/library import fails: identical static fallback, real CTA links to existing contact page if possible. Never leave hidden options.
- ResizeObserver on stage: cancel active drag, remeasure sizes, rebuild walls and bodies if dimensions change; preserve selection, normalized positions and angles where safe. Resolve packing using nonoverlapping positions; clear extreme velocity; do not restart entrance animation. If width becomes too small to fit longest tile or there is inadequate stage capacity, use accessible wrap fallback and allow height to grow. At 320px viewport, all labels must fit.
- IntersectionObserver: start once when visible (threshold 0.25 or lower threshold when panel taller than viewport), pause frame loop offscreen after drag ends; resume without resetting. `visibilitychange` pauses hidden tab; reset time accumulator on resume. Wake on pointer or keyboard focus. When bodies sleep, may stop stepping until next interaction; ensure input wakes loop. Avoid a perpetual offscreen RAF.
- Unmount: remove pointer listeners, capture, constraints, pending timers, observers, animation frames and engine/world resources. In React StrictMode, cleanup before second initialization. Do not update React state every physics frame; use refs and DOM transforms. No global style or scroll changes.
- Focus rings must not clip; leave enough padding/inset. Contrast and focus visible on all three treatments. Touch targets at least 44px tall. Screen reader can select and submit without visual physics. Do not emit live announcements during collision motion.

## 8. QA gates — mandatory before declaring complete

Tests are acceptance criteria, not tests already executed. Capture comparison screenshots of implemented section and live reference at equivalent breakpoints; manually inspect drag interaction side-by-side. Tune physics parameters only within reasonable bounds to match desired feel; record changes. Exact match to source animation is unverified until a real-browser comparison is made.

| Test | Required outcome |
|---|---|
| Desktop 1440 / 1280 / 1024 | Two columns; correct 43:57 ratio after gap (±2%); left copy and CTA intact; right six pills; no static duplicate grid |
| 1023 / 768 / 767 | Single column without sudden horizontal overflow; all labels fit |
| 390 / 375 / 320 | 6 full labels, touchable and contained; no horizontal overflow; scroll from blank panel works |
| Entry | Once only; six pills drop and settle; no clipping over header; no visible pre-JS layout jump (reserve panel dimensions) |
| Drag horizontal/vertical/diagonal | Grab anchor follows pointer within ~20px after initial response at moderate speed; no center snapping |
| Drag into another tile | Genuine displacement, rotation and collision; no persistent overlapping labels (allow small solver penetration during impact) |
| Flick / release | Momentum, bounce and settle; remains in new pile; no snap-back |
| Edge torture | Drag to all four boundaries, release outside panel, resize mid-drag; no escaped or stuck bodies |
| Click vs drag | Tap selects, drag does not select or navigate; subsequent click works; select another and deselect current |
| Contact CTA | Existing form opens/routes correctly and carries mapped department, including unsure and no selection |
| Keyboard | Tab all six in logical order, visible focus, Enter/Space selects, CTA works |
| Reduced motion / blocked JS | Readable, selectable static pills; no invisible labels; functional native contact fallback where existing route permits |
| Scroll lifecycle | No document scroll blocking from empty stage; no repeated drop on return; idle/offscreen CPU reduced |
| Browser QA | Chrome/Edge, Firefox, Safari; iOS Safari and Android Chrome; no JS console errors or leaked listeners |
| Performance | Target 60fps desktop on ordinary hardware; at least 30fps on representative mobile; profile and record actual results rather than claim guaranteed FPS |

Automate with Playwright where possible: test click vs drag, compare transforms before/after collision, assert other tile position changes, ensure all bounds stay within stage at rest, assert no page horizontal overflow, check selected department forwarded to existing handler, check reduced-motion emulation. Use manual touch and Safari checks in addition to synthetic pointer events. Do not mark PASS without execution. Report test failures and adjustments explicitly.

## 9. Cursor execution order

1. Locate the existing section by heading and department labels. Inspect current contact handler, existing CSS tokens, typography and any GSAP setup. Keep existing project conventions. No site-wide refactor.
2. Replace the grid with the exact two-panel DOM structure. Build functional selection and CTA first (static fallback), verify original contact workflow.
3. Install/reuse Matter.js and appropriate TypeScript types; implement headless physics with DOM buttons, boundaries and pointer constraints. Keep GSAP optional, for outer reveal only. Make component SSR-safe if the app is Next.js.
4. Run all QA gates. Capture final desktop/mobile and drag evidence. If the actual VORDECH theme differs from fallback hex values, keep existing tokens and document the resolved colors.
5. Deliver changed file paths, test results, actual dependency versions, remaining limitations and screenshots. Do not claim source-code or pixel-perfect animation equivalence without evidence.

**Final visual rule:** The section should read as a premium VORDECH contact invitation with a playful, gravity-driven tile playground. Preserve the reference's tactile, loose capsule behavior while keeping VORDECH's own brand, departments and real inquiry workflow.
