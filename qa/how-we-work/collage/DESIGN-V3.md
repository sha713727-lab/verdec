# VORDECH — HOW WE WORK / INTERLEAVED MESSAGE COLLAGE
## V3 · Binding visual, stacking and motion contract · replaces V1 and V2 in full

**Implementation target:** the existing How We Work route only. Reference: https://theothersideoftruth.com/ — the editorial message swarm between the introductory city images and the following gallery. The latest user screenshot is the PRIMARY visual checkpoint. Do not carry over an older implementation that puts every tile above the heading. The required effect is a physical-looking pile threaded through the typography, not a layer of stickers over a hero.

**P0 / release blockers:** exact asymmetric line arrangement; 33 individual irregularly overlapping message shapes; black/ink lettering visibly in front of some messages while other messages cover other parts of the same statement; two separated dense groups with a central opening; independent slow cursor erasing; scroll-driven rearrangement and reverse playback; original VORDECH theme and actual repository fonts. All must be present simultaneously. Do not deliver a different layout, card grid, conventional hover, screenshot as background, or static imitation. V3 supersedes ALL numeric layout/animation defaults in V1/V2.

## 1. Evidence and decisions

- Latest image `image(3).webp` (1440 × 900 including Chrome and taskbar) is checkpoint B. Its content viewport is approximately 1426 × 770, x=0, y=89. The preceding city row is visible at its top; the headline starts around screen y=325, media and prose around y=635. The scene itself is not a new centered hero.
- Previous image `image(2).webp` is checkpoint A. The headline and video are approximately 81 px higher than in B. The tile shapes, angles and relative positions differ dramatically, not merely by that common 81 px shift. Hence the scroll-relative collage must change composition, not just travel vertically with the page. Screenshots alone cannot establish whether the reference uses scroll alone, time or physics, nor a literal source z-index for hidden elements.
- The live HTML at the reference URL, checked again, contains two heading variants, 33 separate message image elements, the media and its caption, and two prose paragraphs. The reference's runtime CSS/JS, per-tile computed depth, exact scroll offsets, easing, source hover timing and mobile poses were not recovered here. All numeric depth assignments and motion tracks below are explicit VORDECH reconstruction targets. Do not label them extracted source code. Positions of obscured tiles and tile-ID correspondence across screenshots are authored approximations.
- Prior project design specifications establish navy #0F1322, lime #B4DE2C, depth #27346B, paper #F8F6F0, Fraunces 560, system sans, IBM Plex Mono 400/600. The actual local rules folder was not available to this audit. Inspect it first; actual local rules are binding for colors/fonts. Do not fetch the reference fonts or overwrite VORDECH global tokens. Use current repository spelling for brand/route.
- User-confirmed behavior takes precedence: moving the cursor over a tile slowly makes that tile disappear. V3 locks 1000 ms persistent fade and visit reset as design choices (not original measured values). No return on mouseleave. Exact reference match is an acceptance goal, not a claim of pixel parity with different words/fonts/colors.

## 2. First fix: one shared stacking context, not three flattened layers

This is the most important part of the file. All tile wrappers and all visible headline fragments MUST compete in the SAME stacking context. A parent `.tiles` with z-index, transform, opacity, filter, perspective, isolation, contain:paint, or will-change:transform creates a stacking context and makes interleaving impossible. Same problem with a positioned `.headline` parent carrying z-index. Raising child z-index to 99999 cannot escape such a parent. Delete those old wrappers or render their children as direct siblings of the scene. `display:contents` is acceptable only for a non-semantic wrapper that genuinely creates no containing/stacking context; direct siblings are preferred. Never set z-index on the entire heading or swarm. Do not fake crossing with a duplicate full headline drawn twice.

```text
work-stage (position:relative; isolation:isolate; overflow:clip)
  backdrop / divider                           z=0 / 1
  editorial media and paragraphs               z=4
  far individual bubbles                        z=10–18
  individual early headline fragments          z=22, 24, 28
  middle individual bubbles                     z=30–39
  independent center headline fragments        z=42, 44
  individual near bubbles                       z=46–54
  independent last headline fragment           z=56
  individual closest bubbles                    z=60–68
  actual controls where needed                  z=80
```

This is NOT a CSS wrapper hierarchy. These bands are interleaved sibling paint orders. Each tile's transform creates only its own local stacking context, which is intentional. Each visible headline fragment is real text with transparent background. A tile behind a glyph is still visible around that glyph and through the holes in letters. A tile above a glyph covers the glyph with its opaque paper shape. A middle tile can be above one phrase yet below a different phrase. No clip mask cutting a rectangular hole in a message just to simulate text depth. No blend mode, glass card or text-outline substitute. No automatic z-index change on pointerenter, pointermove, scroll, or erase. Fixed depth persists during all poses, unless runtime calibration proves a specific reference depth change; never sort based on y.

### 2.1 Mandatory visual witness

At B the viewer must see paper shapes crossing the upper left statement, black lettering cutting across some lower/right shapes, a central open passage between the left and right piles, and more paper shapes cutting across the last line. This must happen BEFORE hover. At least three distinct tile–text–tile overlaps must be visible at 1426px, not just an arbitrary numerical z-index table. Inspect the actual glyph ink at 100% zoom, not merely the headline's bounding rectangle. Required pattern: rear paper → dark glyph on top of it → a different front paper on top of that glyph. Where all three overlap, the front paper wins; on erasure the glyph reappears before the rear paper disappears. Do not claim success if all text is readable on top of all tiles or all letters are buried under a single foreground pile.

## 3. Scene coordinates (locked desktop reconstruction)

Use `U = stage.clientWidth / 1426` as a dimensionless multiplier and convert every coordinate to CSS px. Base stage coordinates below are local design px, NOT screenshot screen coordinates. Define scene origin B at screen y=169 (viewport y=80); A at screen y≈88 (viewport y≈-1). Thus B and A have the same local headline and media anchors. Do not position relative to `window.innerHeight` or put the scene inside a max-width centered container. The scene top is the calibrated stage origin; if the existing route needs spacing before it, adjust outside this scene. Keep the preceding page section intact; do not add reference city photos or navigation or an award badge. At B the solid color continues from the preceding region into the collage; at A a blue wash appears at viewport top, likely associated with reference transition/header. **Do not paint a gradient across the main collage** or add a new fixed header. Use existing VORDECH header behavior. Calibrate transition ownership if accessible.

| Item | Local x | Local y | Width / height |
|---|---:|---:|---|
| Main canvas | 0 | 0 | full bleed, stage height at least 820U and content-driven |
| Center divider | 719 | -30 | 1px, continuous subtle line through scene |
| Headline first band | 72 | 153 | line pitch 49U |
| Headline second band | 72 | 202 | line pitch 49U |
| Third band left | 72 | 251 | broad left phrase |
| Third band right | 1005 | 251 | right phrase |
| Fourth band | 405 | 300 | central staggered phrase |
| Fifth band | 700 | 349 | far-right phrase |
| Square media | 72 | 465 | 216 × 216U |
| Paragraph 1 | 792 | 465 | 575U; font 20U, line 24U |
| Paragraph 2 | 936 | after paragraph 1 + 10U | 425U |
| Media caption | 72 | 697 | 14U system sans, 600 |
| Media note | 72 | 722 | 575U, 10U mono, tracking .12em |

At B, viewport media y≈545, headline y≈233; at A, media y≈464, headline y≈152. Allow ±8 px major-anchor tolerance at base, including glyph ascent differences (measure DOM and visual ink separately). Media top and paragraph 1 top must align. No vertical gap added between lower row and headline. Some foreground tiles overlap the top edge of the media and prose. Do not crop them to a headline-only rectangle; clip only horizontal scene overflow and actual page boundaries. The screenshot cuts off the right/left edge of some tiles intentionally. Do not squeeze into safe gutters or center the swarm.

## 4. Theme and type contract

Resolve repository `rules/`, `.cursor/rules/`, local font declarations and theme before rendering. Use the actual existing font variables for these aliases. Section-only token mapping (previous VORDECH specifications): main bright canvas lime #B4DE2C; headline and prose ink #0F1322; opaque paper tile #F8F6F0; message text #191A1E; sender accent #27346B; timestamp #6D6A60; divider navy at 8%; shadows navy at 13–18%. If the actual rules specify updated colors, record them and preserve the same contrast roles. No yellow/blue national palette or war-related content. No generic navy hero. No custom fonts. Body uses the approved system sans; titles use approved Fraunces 560, normal, uppercase, tracking -.01em; captions/time use approved IBM Plex Mono where specified. Font failure blocks acceptance; never silently substitute a downloaded face.

### 4.1 Exact phrase structure / stacking

The text is a single semantic H2, visually split into SIX direct stage children. Keep fixed line breaks at desktop, no fluid auto-wrap, no centered text, no max-width heading block. Copy below is original sample VORDECH copy. The existing copy may be substituted ONLY if equivalent footprint and meaning are retained. Width target = visible advance of phrase, not a clipping width. Fit using actual loaded font metrics: adjust phrase size slightly to target, or shorten/lengthen copy without changing anchors; do not scaleX or distort. Baseline start size 51.6U, line box 49U. A different font naturally produces a different silhouette. Do not fake a heavy sans if rules require serif.

| ID | Visible phrase | x | y | target advance | z |
|---|---|---:|---:|---:|---:|
| h1 | WE START BY ASKING | 72 | 153 | 605 | 22 |
| h2 | THE RIGHT QUESTIONS | 72 | 202 | 655 | 24 |
| h3 | TO FIND WHAT WORKS | 72 | 251 | 630 | 28 |
| h4 | FOR YOU. WE | 1005 | 251 | 360 | 44 |
| h5 | TURN IDEAS INTO ACTION | 405 | 300 | 705 | 42 |
| h6 | WITHOUT THE GUESSWORK | 700 | 349 | 666 | 56 |

Reading order: “We start by asking the right questions to find what works for you. We turn ideas into action without the guesswork.” Keep visual fragments aria-hidden, one accessible H2. Major font targets are authored, not source measurements. If an advance is outside 85–115% of target with the real font, fit via bounded font size adjustment or editorial copy; do not let the words wrap/clamp. Preserve 49U line box and compare actual ink.

## 5. Tile shape: original message fragments, not UI cards

Opaque paper rounded single-line pills and larger two/three-line quote messages; slight asymmetric corner/tail at bottom-left. No avatar, buttons, icons, colored border, thick glass effect or equal width. All 33 independently rotated around center. Faces include text, timestamp, quote bar, tail and a single diffuse shadow. Single-line S: radius 18U, 16U system sans, line-height 19U, time 10U, left padding 14U, right 12U. Q: radius 13U, sender 13U, body 15–16U, line-height 18U, timestamp 10U. Quote stripe 2U, depth accent. Shadow `0 4U 10U rgb(15 19 34 / .15)`; optional secondary `0 1U 3U rgb(15 19 34 / .07)`. Tail 13×12U below left edge. Never crop a quote or timestamp. Fit sample text to shape, not shape to copy. Use original text; illustrative process snippets, not actual customer communications. Times are sample values (09:01 through 09:33).

## 6. Authoritative dual-pose tile manifest

Every row is a stable ID; `w/h` are unrotated face dimensions (excluding tail/shadow), `z` stays constant at all times. `B=[cx,cy,r]` is primary checkpoint, reconstructed by visual reading of latest screenshot; `A=[cx,cy,r]` is secondary reference-shaped composition. Centers relative to scene origin, rotation degrees; negative = counterclockwise. Some obscured shapes are approximate. Do not generate positions randomly. Do not mirror the right pile from left. Do not place tiles by flex/grid, centered rows or percentages independent of scene scaling. At B the upper left pile fills x≈0–730, right pile x≈840–1426, lower left reaches y≈500, lower right y≈510; central gap is intentional. A has a different, tighter right-hand cascade and broader upper scatter. Keep all 33 mounted in both poses. A few tile faces are mostly behind other paper or intentionally clipped; that is correct.

```js
export const TILES = [
  {"id":"01","type":"Q","w":270,"h":94,"z":48,"B":[139,151,-12],"A":[245,430,4],"text":"The brief is ready.\nWhat should we prioritize?","sender":"Planning","time":"09:01"},
  {"id":"02","type":"S","w":281,"h":35,"z":64,"B":[208,78,-32],"A":[158,142,-32],"text":"Let’s define the goal","sender":"","time":"09:02"},
  {"id":"03","type":"S","w":275,"h":35,"z":66,"B":[216,121,-31],"A":[263,179,-26],"text":"Everyone has the context","sender":"","time":"09:03"},
  {"id":"04","type":"S","w":305,"h":35,"z":14,"B":[314,96,8],"A":[548,143,19],"text":"Map the requirements first","sender":"","time":"09:04"},
  {"id":"05","type":"S","w":238,"h":36,"z":35,"B":[403,93,-23],"A":[552,213,21],"text":"What needs attention?","sender":"","time":"09:05"},
  {"id":"06","type":"Q","w":240,"h":71,"z":16,"B":[285,143,-13],"A":[780,159,8],"text":"The next step is clear.\nLet’s review it.","sender":"Strategy","time":"09:06"},
  {"id":"07","type":"S","w":236,"h":35,"z":32,"B":[255,184,12],"A":[668,183,-19],"text":"Sharing with the team","sender":"","time":"09:07"},
  {"id":"08","type":"S","w":251,"h":35,"z":36,"B":[419,164,-17],"A":[626,228,-12],"text":"We have the full brief","sender":"","time":"09:08"},
  {"id":"09","type":"S","w":246,"h":35,"z":46,"B":[622,151,-29],"A":[495,270,-31],"text":"What is the best approach?","sender":"","time":"09:09"},
  {"id":"10","type":"Q","w":298,"h":75,"z":65,"B":[432,192,-20],"A":[302,281,13],"text":"We have mapped the plan.\nReady to begin the work.","sender":"Delivery","time":"09:10"},
  {"id":"11","type":"S","w":210,"h":35,"z":12,"B":[580,280,8],"A":[244,284,15],"text":"Check the details","sender":"","time":"09:11"},
  {"id":"12","type":"Q","w":242,"h":88,"z":60,"B":[64,287,-19],"A":[236,350,-23],"text":"Keep the scope clear.\nMake each step count.","sender":"Operations","time":"09:12"},
  {"id":"13","type":"S","w":220,"h":35,"z":38,"B":[74,376,-20],"A":[170,424,-28],"text":"We are on the same page","sender":"","time":"09:13"},
  {"id":"14","type":"S","w":214,"h":35,"z":46,"B":[76,420,-18],"A":[289,416,10],"text":"Let’s get started","sender":"","time":"09:14"},
  {"id":"15","type":"S","w":206,"h":35,"z":32,"B":[142,414,-22],"A":[33,139,0],"text":"The priorities are clear","sender":"","time":"09:15"},
  {"id":"16","type":"Q","w":215,"h":70,"z":34,"B":[204,349,31],"A":[565,207,21],"text":"Review the details.\nAlign on the next step.","sender":"Team","time":"09:16"},
  {"id":"17","type":"Q","w":270,"h":74,"z":49,"B":[400,398,22],"A":[1100,358,5],"text":"The plan is in motion.\nWe’ll keep you updated.","sender":"Project","time":"09:17"},
  {"id":"18","type":"S","w":278,"h":36,"z":63,"B":[379,386,-29],"A":[794,355,-15],"text":"What matters most to you?","sender":"","time":"09:18"},
  {"id":"19","type":"Q","w":264,"h":76,"z":52,"B":[405,442,21],"A":[296,421,10],"text":"The first checks are done.\nHere is the next step.","sender":"Team","time":"09:19"},
  {"id":"20","type":"S","w":210,"h":35,"z":67,"B":[673,274,-2],"A":[678,237,-13],"text":"Feedback received","sender":"","time":"09:20"},
  {"id":"21","type":"S","w":273,"h":35,"z":31,"B":[969,143,-30],"A":[1101,81,2],"text":"Do we have everything we need?","sender":"","time":"09:21"},
  {"id":"22","type":"Q","w":260,"h":73,"z":62,"B":[1014,181,-28],"A":[1100,169,5],"text":"No unnecessary steps.\nFocus on the outcome.","sender":"Strategy","time":"09:22"},
  {"id":"23","type":"S","w":230,"h":35,"z":48,"B":[1150,158,-19],"A":[1096,123,2],"text":"Let’s do this together","sender":"","time":"09:23"},
  {"id":"24","type":"S","w":278,"h":35,"z":50,"B":[1033,228,-25],"A":[1051,224,23],"text":"The timeline is agreed","sender":"","time":"09:24"},
  {"id":"25","type":"S","w":213,"h":35,"z":33,"B":[1172,238,23],"A":[1165,258,26],"text":"Can you review this?","sender":"","time":"09:25"},
  {"id":"26","type":"S","w":200,"h":35,"z":46,"B":[1387,119,-20],"A":[1247,276,21],"text":"Ready for review","sender":"","time":"09:26"},
  {"id":"27","type":"S","w":267,"h":35,"z":37,"B":[1037,330,4],"A":[1116,305,30],"text":"We’ll send a clear update","sender":"","time":"09:27"},
  {"id":"28","type":"Q","w":225,"h":71,"z":60,"B":[1323,313,-7],"A":[856,270,2],"text":"All details in place.\nWe know what comes next.","sender":"Operations","time":"09:28"},
  {"id":"29","type":"Q","w":252,"h":70,"z":18,"B":[1028,411,30],"A":[1080,338,5],"text":"Let’s confirm the scope.\nThen move forward.","sender":"Planning","time":"09:29"},
  {"id":"30","type":"Q","w":231,"h":70,"z":51,"B":[1215,435,23],"A":[1190,405,23],"text":"Review complete.\nReady for handover.","sender":"Delivery","time":"09:30"},
  {"id":"31","type":"S","w":205,"h":36,"z":66,"B":[1290,401,-29],"A":[1270,326,-5],"text":"Keep it simple","sender":"","time":"09:31"},
  {"id":"32","type":"Q","w":235,"h":68,"z":65,"B":[966,371,27],"A":[1095,424,23],"text":"We’ve checked the details.\nHere is the progress.","sender":"Project","time":"09:32"},
  {"id":"33","type":"S","w":188,"h":35,"z":39,"B":[1170,349,-13],"A":[962,372,-10],"text":"Clear next steps","sender":"","time":"09:33"},
];
```

### 6.1 Critical overlap QA pairs (B)

Inspect upper-left h1/h2 against tiles 04, 06, 07, 09, 10; h3 against tiles 11, 12; central h5 against 20, 27, 32; right h4 against 22, 24, 25; last h6 against 27, 29, 30, 32, 33. These are candidate overlaps based on the authored coordinates. Use real glyph ink to confirm. If typography metrics make a pair miss, move only the conflicting tile ≤12U or adjust phrase copy/size as specified; larger changes require evidence from the screenshot. In the right pile in particular, 27/33 must appear behind h6 and 32 must cover portions of h6. At least three tile/text/tile overlap witnesses across both halves must be documented with screenshot crops. A successful screenshot must show actual black glyph strokes on paper, not text merely visible in gaps between tiles. The tile list intentionally uses mixed sizes and z-order; do not equalize dimensions, space objects to avoid collision, or simplify the count.

## 7. Required render architecture — implementation-ready code contract

Adapt the example to the repository framework; the resulting DOM and geometry MUST be equivalent. `TILES` above and `HEAD` below are the source of truth. This is code to implement, not pseudo advice. Do not output a new plan instead of editing the existing project. Use the current approved font CSS variables, resolve at integration and bind them to `--work-display`, `--work-body`, `--work-mono`. Bind real existing asset URLs to the media. No invented video path marked complete. Set section min-height based on prose/media end, and allow responsive natural reading. `u` below is assigned as a CSS length, e.g. `1px`, rather than using viewport units. All lengths use it once.

```jsx
const HEAD = [
 ['h1','WE START BY ASKING',72,153,605,22],
 ['h2','THE RIGHT QUESTIONS',72,202,655,24],
 ['h3','TO FIND WHAT WORKS',72,251,630,28],
 ['h4','FOR YOU. WE',1005,251,360,44],
 ['h5','TURN IDEAS INTO ACTION',405,300,705,42],
 ['h6','WITHOUT THE GUESSWORK',700,349,666,56],
];
// Use the existing accessible site Heading component if it produces an H2.
// Do not wrap the visual spans in a z-indexed heading container.
<section className="work-collage" aria-labelledby="work-heading">
  <div className="work-stage" data-work-stage>
    <div className="work-divider" aria-hidden="true" />
    <h2 id="work-heading" className="work-sr">We start by asking the right questions to find what works for you. We turn ideas into action without the guesswork.</h2>
    {HEAD.map(([id,text,x,y,w,z]) => <span key={id} className="work-fragment" aria-hidden="true" data-fragment={id} data-target={w} style={{'--x':x,'--y':y,'--z':z}}>{text}</span>)}
    {TILES.map(t => <div key={t.id} className="work-tile" data-tile={t.id} data-type={t.type} data-state="intact" aria-hidden="true" style={{'--w':t.w,'--h':t.h,'--z':t.z}}>
      <div className="work-face" data-face>
        {t.type==='Q' && <span className="work-sender">{t.sender}</span>}
        <span className="work-message-text">{t.text}</span>
        <time className="work-time">{t.time}</time>
      </div>
    </div>)}
    <figure className="work-media"><div className="work-media-frame"><video muted playsInline loop autoPlay preload="metadata" poster={approvedPoster} src={approvedVideo} />{/* existing accessible mute control */}</div><figcaption>HOW WE WORK, TOGETHER</figcaption><p className="work-note">FROM THE FIRST CONVERSATION TO THE FINAL HANDOVER, EVERY STEP HAS A PURPOSE.</p></figure>
    <div className="work-prose"><p>We begin by understanding what you need, asking the right questions and making the details clear. Our teams connect planning, technology and day-to-day operations so every project has a shared direction, a practical roadmap and a clear next step.</p><p>We stay involved from the first conversation to delivery. You know what is happening, what comes next and where your input matters. We keep the work focused, collaborative and accountable.</p></div>
  </div>
</section>
```

```css
/* Bind these to actual existing tokens; values shown are previously approved. */
.work-collage { --work-lime:#b4de2c; --work-ink:#0f1322; --work-paper:#f8f6f0; --work-accent:#27346b; --work-muted:#6d6a60; background:var(--work-lime); color:var(--work-ink); width:100%; }
.work-stage { position:relative; isolation:isolate; overflow:clip; width:100%; min-height:calc(820 * var(--u)); }
.work-sr { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
.work-divider { position:absolute; left:50.42%; top:0; bottom:0; width:1px; background:rgb(15 19 34 / .08); z-index:1; pointer-events:none; }
.work-fragment { position:absolute; left:calc(var(--x) * var(--u)); top:calc(var(--y) * var(--u)); z-index:var(--z); font-family:var(--work-display); font-weight:560; font-size:calc(var(--fs,51.6) * var(--u)); line-height:calc(49 * var(--u)); letter-spacing:-.01em; white-space:nowrap; display:block; background:transparent; pointer-events:none; }
.work-tile { position:absolute; left:0; top:0; width:calc(var(--w) * var(--u)); height:calc(var(--h) * var(--u)); z-index:var(--z); transform-origin:center; pointer-events:none; }
.work-face { box-sizing:border-box; position:relative; width:100%; height:100%; background:var(--work-paper); color:#191a1e; border-radius:calc(18 * var(--u)); box-shadow:0 calc(4 * var(--u)) calc(10 * var(--u)) rgb(15 19 34 / .15),0 var(--u) calc(3 * var(--u)) rgb(15 19 34 / .07); font-family:var(--work-body); font-size:calc(16 * var(--u)); line-height:calc(19 * var(--u)); padding:calc(8 * var(--u)) calc(43 * var(--u)) calc(7 * var(--u)) calc(14 * var(--u)); opacity:1; pointer-events:auto; user-select:none; }
.work-face::after { content:""; position:absolute; bottom:calc(-5 * var(--u)); left:calc(2 * var(--u)); width:calc(13 * var(--u)); height:calc(12 * var(--u)); background:var(--work-paper); clip-path:polygon(15% 0,100% 0,0 100%,28% 55%); pointer-events:auto; }
.work-tile[data-type="S"] .work-message-text { white-space:nowrap; }
.work-tile[data-type="Q"] .work-face { border-radius:calc(13 * var(--u)); padding:calc(7 * var(--u)) calc(12 * var(--u)) calc(14 * var(--u)); font-size:calc(15 * var(--u)); line-height:calc(18 * var(--u)); }
.work-sender { display:block; font-size:calc(13 * var(--u)); color:var(--work-accent); border-left:calc(2 * var(--u)) solid currentColor; padding-left:calc(6 * var(--u)); line-height:calc(17 * var(--u)); }
.work-message-text { white-space:pre-line; }
.work-time { position:absolute; right:calc(9 * var(--u)); bottom:calc(6 * var(--u)); color:var(--work-muted); font:400 calc(10 * var(--u))/1 var(--work-mono); }
.work-tile[data-state="erased"] .work-face { pointer-events:none; }
.work-media { position:absolute; left:calc(72 * var(--u)); top:calc(465 * var(--u)); z-index:4; margin:0; width:calc(575 * var(--u)); }
.work-media-frame { width:calc(216 * var(--u)); aspect-ratio:1; position:relative; overflow:hidden; border-radius:0; }
.work-media-frame video { width:100%; height:100%; object-fit:cover; display:block; }
.work-media figcaption { margin-top:calc(16 * var(--u)); font:600 calc(14 * var(--u))/1.2 var(--work-body); }
.work-note { margin:calc(9 * var(--u)) 0 0; font:400 calc(10 * var(--u))/1.35 var(--work-mono); letter-spacing:.12em; }
.work-prose { position:absolute; left:calc(792 * var(--u)); top:calc(465 * var(--u)); z-index:4; width:calc(575 * var(--u)); font:400 calc(20 * var(--u))/calc(24 * var(--u)) var(--work-body); }
.work-prose p { margin:0; }
.work-prose p+p { margin:calc(10 * var(--u)) 0 0 calc(144 * var(--u)); max-width:calc(425 * var(--u)); }
```

The 43U reservation in S includes timestamp. Some sample strings exceed it in the actual font: shorten copy per tile, never truncate with ellipsis, shrink to unreadable, let the timestamp overlap or enlarge the face. Verify each text block against its face. For Q, sender/body/time must fit; adjust short illustrative copy and explicit line breaks. All other geometry is locked. A media control that is occluded by decorative paper is not allowed to become inaccessible: either render a directly positioned control at z=80 or permit it to be reached by keyboard and bring it above the decorative layer on focus. Do not raise the entire media block above messages.

## 8. Scroll choreography — two distinct, reversible compositions

Primary mistake in V2: one static collage checkpoint, generic in/out motion or a single container parallax could be implemented without ever producing the second screenshot's rearrangement. V3 requires **both poses**. The common movement of headline/video is 81px; relative tile movements are not. Do not translate all 33 by the same displacement. Do not tween the entire tile container. Rotation and position are independently interpolated for every tile; depth is fixed. At B the latest screenshot's split pile must be exact in visual footprint; at A the tiles move to the previous screenshot's scatter. The heading remains the same geometric composition; no generic reveal, slide every line into place or translate them with tile motion. Natural scroll is the initial design model, because screenshot positions differ. Pin only if verified through reference runtime. Do not invent a 300vh scroll lock or remove the previous section.

Let B occur when stage viewport top=80U and A when stage top=-1U (base 1426px screenshot estimate). These values are not source scroll measurements; if actual runtime calibration yields different scroll ranges, adapt the mapping while maintaining both target poses. Local interpolation p = clamp((80U - stage.getBoundingClientRect().top)/(81U),0,1). Actual reference may be time-dependent; investigate before claiming exact. Initial implementation deliberately makes the two poses directly achievable during scroll instead of leaving animation behavior undefined. Use existing scroll engine's onUpdate or a single rAF scheduler, and direct interpolation rather than repeated GSAP `to()` per scroll event. No inertia at rest unless measured. At p=0 render B; p=1 render A; reverse restores B without drift. The transition is continuous. Outside B/A interval keep endpoint pose as the initial authored behavior until reference entry/exit are calibrated; ordinary document movement naturally brings tiles into and out of viewport. Do not manufacture extra generic entry/exit opacity effects. Required on-scroll movement in addition to cursor erasing is never optional.

```js
const clamp = (n,lo,hi) => Math.min(hi,Math.max(lo,n));
const lerp = (a,b,t) => a+(b-a)*t;
export function installWorkScene(stage, gsap) {
 const tiles = TILES.map(t=>({t,el:stage.querySelector(`[data-tile="${t.id}"]`)}));
 if (tiles.length!==33 || tiles.some(o=>!o.el)) throw new Error('Missing collage tile');
 const set = tiles.map(({t,el})=>({t,el,face:el.querySelector('[data-face]'),x:gsap.quickSetter(el,'x','px'),y:gsap.quickSetter(el,'y','px'),r:gsap.quickSetter(el,'rotation','deg')}));
 if(set.some(o=>!o.face)) throw new Error('Missing tile face');
 // Single transform owner. The outer owns geometry; the face owns opacity.
 set.forEach(({el})=>gsap.set(el,{xPercent:-50,yPercent:-50,transformOrigin:'50% 50%'}));
 let U=1, raf=0, destroyed=false;
 let visit=false;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(any-hover:hover) and (any-pointer:fine)');
 const eraser=installEraser(stage,gsap,()=>visit && fine.matches && !motion.matches);
 function resize(){
   U=stage.clientWidth/1426;
   stage.style.setProperty('--u',`${U}px`);
   // After actual fonts load, fit each phrase to its advance without scaleX.
   for(const h of stage.querySelectorAll('[data-fragment]')){
     h.style.setProperty('--fs','51.6');
     const w=h.getBoundingClientRect().width/U;
     const target=Number(h.dataset.target);
     const size=clamp(51.6*target/Math.max(w,1),44,62);
     h.style.setProperty('--fs',String(size));
   }
   const mb=stage.querySelector('.work-media'), pb=stage.querySelector('.work-prose');
   stage.style.minHeight=`${Math.max(820*U,mb.offsetTop+mb.offsetHeight+64*U,pb.offsetTop+pb.offsetHeight+64*U)}px`;
   eraser.clearPath(); schedule();
 }
 function render(){
   raf=0;if(destroyed)return;
   const rect=stage.getBoundingClientRect();
   const visible=rect.bottom>0 && rect.top<innerHeight;
   if(visible&&!visit){visit=true;eraser.reset();}
   if(!visible&&visit){visit=false;eraser.clearPath();}
   if(motion.matches)return; // use explicit accessible reading layout described in section 11
   const p=clamp((80*U-rect.top)/(81*U),0,1);
   const mobile=stage.clientWidth<768;
   for(const o of set){
     const [bx,by,br]=o.t.B,[ax,ay,ar]=o.t.A;
     const cx=lerp(bx,ax,p),cy=lerp(by,ay,p);
     if(mobile){const m=mobilePose(cx,cy,o.t,stage.clientWidth);o.x(m.x);o.y(m.y);}
     else{o.x(cx*U);o.y(cy*U);}
     o.r(lerp(br,ar,p));
   }
 }
 function schedule(){if(!raf&&!destroyed)raf=requestAnimationFrame(render);}
 const ro=new ResizeObserver(resize);ro.observe(stage);
 // Integrate with existing smooth-scroll engine update instead of duplicating its listeners.
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',resize,{passive:true});
 motion.addEventListener('change',resize);
 document.fonts.ready.then(()=>{if(!destroyed)resize();});resize();
 return ()=>{destroyed=true;cancelAnimationFrame(raf);ro.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',resize);motion.removeEventListener('change',resize);eraser.destroy();gsap.set(set.map(o=>o.el),{clearProps:'transform'});};
}
```

`installEraser` and `mobilePose` are supplied next. Integrate in the actual client lifecycle, scope to this component, run only once per mount, and clean up in Strict Mode. Do not globally clear transforms. Observe actual stage width changes; avoid resize observer loops by skipping unchanged sizes or observing its parent width and separately refreshing for content changes. Mobile branch also uses Section 11 CSS, not the desktop phrase fitting (skip desktop fit loop there and clear inline --fs). Font and content fitting must run after actual assets are loaded. Adapt for approved scroll engine (e.g. Lenis update) without installing another engine. No scroll callback may set face opacity, reset an erased tile during active visit or synthesize pointer movement.

## 9. Pointer-driven slow erasure — complete required controller

The user explicitly wants the tile to disappear slowly when the mouse moves over it. Lock fade duration **1000ms**, ease GSAP `power1.inOut`, opacity 1→0; no delay, scale, drift, blur, z-index promotion or reappearance on mouseleave. Fade the entire face (text/tail/shadow included), not text alone. Cursor does not drag the object; geometry is still scroll-owned. Multiple touched tiles may fade concurrently. Untouched tiles do not fade. A tile fully behind another cannot be triggered through that foreground tile. While foreground is fading, it stays the top hit; after it reaches 0, it no longer receives pointer hits, and a new cursor movement can erase the exposed tile beneath. A stationary pointer must never automatically cascade. No click needed. CSS `:hover {opacity:0}` is a failing implementation because it recovers on mouseleave. A tile remains erased while scrolling forward/back through the same visible section. Reset only upon leaving the scene entirely and revisiting (or route reload/remount). Do not reset on hover-out or resize. Use real pointer path samples to catch narrow rotated shapes on fast sweeps. Headline visual spans are pointer-transparent: the visible tile surface around its glyphs must respond. This chooses to allow erasing a tile behind a text glyph if the cursor is over the tile face; reference's exact glyph-hit behavior is unverified.

```js
export function installEraser(stage,gsap,enabled){
 const nodes=[...stage.querySelectorAll('[data-tile]')];
 const face=new Map(nodes.map(el=>[el,el.querySelector('[data-face]')]));
 const active=new Map();let last=null;
 function reset(){last=null;for(const el of nodes){active.get(el)?.kill();el.dataset.state='intact';gsap.set(face.get(el),{opacity:1});}active.clear();}
 function fade(el){
   if(el.dataset.state!=='intact')return;
   el.dataset.state='erasing';
   active.set(el,gsap.to(face.get(el),{opacity:0,duration:1,ease:'power1.inOut',overwrite:false,onComplete(){el.dataset.state='erased';active.delete(el);}}));
 }
 function hit(x,y){
   if(x<0||y<0||x>=innerWidth||y>=innerHeight)return;
   for(const n of document.elementsFromPoint(x,y)){
     if(n.closest('button,a,input,[data-work-interactive]'))return;
     const el=n.closest('[data-tile]');
     if(!face.has(el)||el.dataset.state==='erased')continue;
     // Because only faces accept hits and all tile wrappers are direct siblings,
     // browser paint order resolves actual rotated frontmost tiles.
     if(el.dataset.state==='intact')fade(el);
     return; // never cascade down through a fading foreground tile
   }
 }
 function move(e){
   if(!enabled()||!['mouse','pen'].includes(e.pointerType)){last=null;return;}
   const samples=e.getCoalescedEvents?.()||[];
   for(const s of samples.length?samples:[e]){
     const now={x:s.clientX,y:s.clientY,id:e.pointerId};
     if(last&&last.id===now.id){
       const dx=now.x-last.x,dy=now.y-last.y,d=Math.hypot(dx,dy);
       if(d===0)continue;
       const steps=Math.max(1,Math.ceil(d/8));
       for(let i=1;i<=steps;i++)hit(last.x+dx*i/steps,last.y+dy*i/steps);
     }else hit(now.x,now.y);
     last=now;
   }
 }
 const clearPath=()=>{last=null;};
 reset();stage.addEventListener('pointermove',move,{passive:true});stage.addEventListener('pointerleave',clearPath);stage.addEventListener('pointercancel',clearPath);addEventListener('blur',clearPath);
 return {reset,clearPath,destroy(){stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',clearPath);stage.removeEventListener('pointercancel',clearPath);removeEventListener('blur',clearPath);reset();}};
}
```

CSS rounded shapes should be used in hit tests; verify `elementsFromPoint` matches painted border-radius on target browsers. If it includes transparent corner regions, add a real rotated rounded-rectangle/triangle-tail local-coordinate hit test using inverse DOMMatrix; do not accept rectangle-sized invisible hit areas. The tail and shadow fade with the face. Never place a transparent full-stage overlay that captures pointer events. During fade the underlying tile still remains covered for hit purposes; when done, remove both face and its pseudo-element from hit testing (`.work-tile[data-state="erased"] .work-face, .work-tile[data-state="erased"] .work-face::after { pointer-events:none; }`). Preserve wrapper and z-index. Read current input mode rather than simulating hover on touch. Do not add visible reset button to the production design.

## 10. Media and content

Preserve the small square editorial footage at lower left, not a full-width hero image. Use a real original or licensed VORDECH video of people planning, working or reviewing a project. The file was not supplied; locate actual approved assets. Square crop 1080×1080, 8–12s naturally lit loop, video object-fit cover, actual still poster; muted autoplay playsInline if browser permits, accessible working mute/unmute control at upper-right, pause offscreen, no giant centered CTA. Missing asset is a blocker, not permission to use a placeholder. Use the two prose blocks in Section 7 as sample business copy and adjust lengths to retain the reference line rhythm (roughly 5 lines then 4). Media caption/mono note remain below the image. Do not add reference's war imagery, original messages, brands, awards or copy to VORDECH.

## 11. Responsive and accessible implementation

Desktop >=1024: exact scaled coordinates above. Tablet 768–1023: use same coordinate system, check readable fonts; body minimum 16px and allow height to expand. Under 768: preserve the same interactive objects and independent z-order, but recompose with explicit mobile coordinates so text remains legible; do not simply scale 1426px down to 390px. Mobile reference runtime was not audited; this is an authored mobile spec, calibrate if possible. At 390px headline x/y targets: h1=(20,112), h2=(20,150), h3=(20,188), h4=(120,226), h5=(20,264), h6=(20,302); use explicit short phrases or appropriate two-piece split where a phrase cannot fit without illegible text. Set font 30–36px, line pitch 38px; preserve z levels. Sample mobile text variants: WE START BY / ASKING QUESTIONS / TO FIND WHAT WORKS / FOR YOU. WE / TURN IDEAS INTO ACTION / WITHOUT GUESSWORK. Ensure no horizontal scroll; actual mobile text advances must fit. Media x20/y510 width190 at 390; prose below media note in a single column, second paragraph indented 24px. Adjust stage height based on real content. Scale face widths/heights independently of coordinate distribution; retain 33 shapes, purposeful clipping at edges, same z. Keep mobile scroll motion, do not invent tap eraser. Touch users can read the intact semantic heading and prose without relying on erasing: provide a clear reading phase or accessible reading layout in normal flow below the active collage, without adding duplicate visible content at desktop.

```js
function mobilePose(cx,cy,t,width){
 const k=width/390;
 return {x:((cx/1426)*570-90)*k,y:(40+cy*.89)*k};
}
```

At mobile, override `--u` usage for individual tile sizes: `width:clamp(105px,calc(var(--w)*.68px),230px);height:calc(var(--h)*.78px)` (use separate computed CSS variables if repo browser target lacks typed calc), text 12–13px, time 9px. Shorten text to fit, without changing IDs. Override heading positions with the explicit map and typography; clear inline desktop font fitting. Media and prose become flow content below a reserved ~510px collage area, each retains original order. All direct stage siblings, no z-indexed wrappers. Calculate mobile scroll mapping with width-specific landmarks (at 390 use B=80px, A=-1px rather than 22px/-0.27px); update mobile branch in render accordingly. Ensure a readable revealed statement during the mobile scroll progression (e.g. measured reference clearing motion if available; otherwise authored clear interval after A, translate tiles individually out toward their nearest horizontal edge over another 120px of scroll, preserving depth). Explicit accessibility exception: `prefers-reduced-motion: reduce` shows full readable H2, media and prose in ordinary flow and suppresses decorative moving tiles and erasure, with manual video control; this is not a fallback for normal-motion users. No keyboard trap, horizontal body overflow, hidden content at 200% zoom, fake focus targets for decorative messages, or silent font fallback.

## 12. Browser verification — mandatory before claiming parity

1. Open live reference in a real browser (DevTools, not just web text). At content width1426 height770, find the 33 message elements, inspect their ancestor chain, computed z-index, transforms, opacity, and actual headline markup. Record screenshots/video at both matching poses. Derive actual scroll position and whether motion is time-based, scroll-based, pinned or physics-based. Inspect one tile's response to moving cursor, duration and restoration, then test stacked tiles. If inaccessible, report `REFERENCE_RUNTIME_UNVERIFIED` and retain the explicit V3 reconstruction. Do not silently swap out behavior or claim exact original constants.
2. Build in existing VORDECH app using actual fonts/assets. At 1426×770 capture the B pose with all 33 intact and A pose with all 33 intact. Compare screenshots visually and with overlays of geometry landmarks, not a literal pixel match against different brand colors/words. Exclude Chrome bar, taskbar, reference header and award rail. B stage origin viewport y80; A y-1. Preserve original width/height ratio, anchor tolerance ±8px, tile approximate centers ±12px, rotations ±5° for directly visible shapes, except intentional type fitting. Do not accept a centered pile or a single foreground sheet. Capture reference and target at same zoom and comparable state.
3. Verify interleaving at B and A. Inspect DOM: all 39 paintable headline/tile siblings (6+33), no flattened wrappers. Capture three visible overlap crops with rear paper/black glyph/front paper, including at least one on each half. Compare clean scene after erasing all tiles: headline must stay at same positions and media/prose alignment unchanged. Confirm rear tile remains under glyph when foreground disappears. Correct measured visual failures, not only CSS values.
4. Verify motion using scroll progress samples 0,.25,.5,.75,1 and then reverse. Individual centers and angles must match interpolated targets; at least 20 tiles have visibly changed relative positions between endpoints. At identical progress the geometry is identical, no random reshuffle. Record screen video of forward/reverse scroll. Confirm scroll doesn't clear prior erasures. Test mouse sweep with scroll at rest, then while scrolling. Test same exact section with fine pointer at 1280,1440,1920 and touch at 390. Confirm no unintended horizontal overflow and no duplicate scroll engines.
5. Fade QA: choose intact foreground tile, move pointer across once, move off immediately. At 0ms opacity1, ~250ms ≈.875, 500ms ≈.5, 750ms ≈.125, 1000ms 0 (power1.inOut). Tolerance ±.08 opacity, ±80ms actual capture. No position shift beyond scroll movement, no scale or rotation change from hover. Stationary pointer after fade doesn't erase underlying tile. Move again to expose/erase next visible tile. Test fast sweep across 10 tiles; each crossed visible tile starts its own fade, others untouched. No mouseleave recovery. Resize doesn't reset. Full scene exit and return resets once. Touch scroll doesn't trigger erasure. Reduced-motion reader layout works.
6. Verify actual font rendering in DevTools, no missing assets, console errors, unsupported CSS, overflow or scroll-lock issues. Record unresolved blockers. Deliver working existing route, not an isolated toy demo. If the supplied reconstruction differs from actual source, calibrate the exact discrepancy with browser evidence rather than proposing a simpler substitute. No claim of perfect frontend parity until visual/interaction checks are passed.

### Required completion report

Record actual route/component and `rules/` paths; actual token/font declarations; B/A captures; overlap crops; observed source runtime measurements or explicit unverified status; pointer test results; media provenance/path; mobile captures; issues still open. A self-reported checklist without screenshots/video is not sufficient. Do not report complete while a single-layer swarm, unreadable headline, stationary collage, hover reappearance, missing media or unverified claimed exactness remains.

**Final binding directive:** the interleaving itself is the design. Some paper is behind the headline, some lies between headline depths, some covers the headline. Tiles must overlap each other, move to different spatial arrangements as the page scrolls, and disappear individually and slowly under the cursor. No substitute visual pattern. Implement, inspect, correct, and verify this section only.
