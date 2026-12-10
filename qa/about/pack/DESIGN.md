# VORDECH / ABOUT — STRICT VISUAL & MOTION CONTRACT v2

Reference: https://mkvision.studio/over-ons/  
Target: existing VORDECH About route. Audit date: 2026-12-01.  
This document supersedes the earlier About specification. Do not merge contradictory fallback layouts from v1.

## 0. Instructions to the coding agent

Rebuild the About page to match the provided reference screenshots in composition, layout, card geometry, color relationships, SVG motifs, layering and motion. Use original VORDECH content and authorized photography, logos, fonts and testimonials. Keep all five departments: Finance & Accounting, Flight Booking & Travel, Trucking & Dispatch, Hosting & Infrastructure, Technology & Digital Solutions. Do not change other routes, add unnecessary sections, turn horizontal strips into generic grids, change card placement or substitute a template. Keep the existing shared header/footer functionality, adapting the About page appearance without breaking the rest of the site. Use the reference palette below for this page unless existing approved VORDECH tokens must take priority; in that case preserve the exact dark/light/accent role mapping and report the substitution.

### Evidence and release rules
- **S** = sampled pixel color or visually measured geometry from supplied desktop screenshots; approximate because screenshots are compressed and some include browser/taskbar chrome. Coordinates are image pixels, not certified computed CSS. Scroll positions are not known.
- **W** = verified public page content/structure or motion stack. MK Vision's own project case study identifies GSAP and ScrollTrigger, scroll-reactive images, text reveals, and reduced motion: https://mkvision.studio/projecten/mkvision-studio/.
- **P** = provisional implementation target to be replaced by measured reference values, never represent as exact source values.
- **L** = live lock required. Direct HTTP access from audit environment failed DNS; extracted public page text was accessible, not executable source CSS/JS. Exact original SVG paths, animation durations, easing, breakpoint logic, pinning and hover triggers are not verified. The supplied 8 SVG files are independent editable reconstructions of visual motifs, not downloaded originals. For byte-identical SVGs use authorized original files only. No hotlinking or copying third-party logos, portraits or testimonials to production.
- Screenshots are the mandatory desktop visual acceptance references, not production background images. Crop browser chrome, Windows taskbar, activation watermark and mouse position before comparisons; these artifacts must not be reproduced. Orange dot seen at different positions is likely cursor decoration; verify live before implementing as cursor, never hard-code into heading.
- Exact timing cannot be inferred from still frames. Run live-lock procedure §14; do not sign off exact matching until actual reference motion and responsive geometry are measured. If reference is unreachable, implement P targets as preview and report unverified items.

## 1. Source sequence / expected screenshot mapping

| ID | Module | Reference screenshot |
|---|---|---|
| A00 | Shared loader and entrance | Live only |
| A01 | Overlay header/menu and scroll progress | 05, 08, 10 |
| A02 | Framed photographic hero with text over image | 01 |
| A03 | Dark two-column story and office image | 02; image confirmed in page text, not shown in crop |
| A04 | Light values introduction plus 3×2 SVG cards | 03,04 |
| A05 | Three portrait/network cards with reveal | 05 |
| A06 | Dark horizontal numbered equation | 06 |
| A07 | Social heading and CTA | 07 |
| A08 | Loop-like metrics strip | 07 |
| A09 | Wide photo strip | 07 |
| A10 | Two rows of geometric logo tiles | 08 |
| A11 | Dark angled review wall and central overlay | 09,10 |
| A12 | Contact/footer | Live only |

Folder `reference/` contains the 10 original screenshots under their numbered filenames. Public page structure confirms six values, two individual profiles plus a network card, five equation terms and operators + + + =, four unique metric entries, seven image occurrences, portfolio introduction, repeated testimonial groups and contact/footer. Preserve order. Repeated DOM items may be loop clones; expose only one semantic copy.

## 2. Geometry, color, type and shared components

Desktop screenshot baseline: ~1430px content viewport at nominal 1440px screenshot width. Do not assume screenshot height equals viewport height: screenshots have different cropping. Measure positions relative to section anchor. Use fluid sizing and CSS variables; target values at 1430–1440. At 1920 do not extrapolate blindly; capture reference. At 1440, shared wide margin ~80px, hero margin ~58px, story margin ~149px. Main shell width ~1271px. No generic 1200px max-width that shrinks the design. Keep full-bleed strips independent of shell.

```css
.about-page {
  --navy:#0b1423; --deep-card:#101929; --review-card:#141b2b;
  --accent:#ff5401; --paper:#f4f0ed; --white-card:#fdfdfd;
  --ink:var(--navy); --light-text:#fdfdfd;
  --shell-gutter:clamp(20px,5.59vw,80px); /* S desktop; P phone */
  --hero-gutter:clamp(16px,4.05vw,58px);
  --story-gutter:clamp(24px,10.42vw,149px);
  --grid-gap:18px; --card-radius:16px;
  --heading:clamp(32px,3.1vw,45px); --body:17px;
}
.about-shell {margin-inline:var(--shell-gutter);}
.about-dark {background:var(--navy);color:var(--light-text);}
.about-light {background:var(--paper);color:var(--ink);}
.about-page h1,.about-page h2,.about-page h3 {letter-spacing:-.055em;}
.about-page :focus-visible {outline:2px solid currentColor;outline-offset:4px;}
```

S palette sampled from uploaded WebP images: navy RGB(11,20,35), orange (255,84,1), warm paper (244,240,237), white card (253,253,253), equation card (16,25,41), review card (20,27,43). Use exact values as preview tokens, but computed reference CSS wins if verified. White foreground text near #FDFDFD. Body on light charcoal gray, on dark muted pale gray (measure exact). Soft warm gradient fields occur in both backgrounds and dark cards, never bright neon gradients. P dark: broad low-opacity rust radial wash upper right or lower right, subtle navy variation. Light: broad pale peach wash over paper. No hard gradient edges, drop shadows or glass blur except the review overlay's dark fade as seen.

| Type role | Desktop S/P estimate | Line-height P | Weight P |
|---|---:|---:|---:|
| Hero H1 | 100px | 1.05 | 600–700 |
| Section H2 | 44–46px | 1.10 | 600–700 |
| Story/social/portfolio H2 | 32px | 1.16 | 600–700 |
| Review H2 | 56px | 1.08 | 600–700 |
| Card title | 24–25px | 1.22 | 600–700 |
| Body | 17px (values 14–15px) | 1.6 | 400–500 |
| Uppercase eyebrow | 13px | 1.3 | 600–700 |
| Metric number | 62–64px | 1.0 | 600–700 |

Reference uses tightly tracked modern sans, no serifs. Font identity L: inspect loaded fonts and licensing; do not assume Inter or copy an unlicensed font. Fit text by width and editorial copy, not arbitrary shrink. Uppercase label letter spacing about .04–.07em. Preserve orange inline emphasis and white/dark contrast. For ordinary small orange text on light, verify WCAG contrast; use darker orange if necessary and note accessibility variance. Buttons: orange 56px high, 12–14px radius, white label 16px and lighter orange icon circle ~34px; no giant pill border radius. Use accessible labels and contrast checks.

## 3. A00/A01 — entrance, navigation and scroll controls

Reference screen 10 after excluding browser chrome: top progress stripe ~3px, left logo x44/y30 (~70×40 visual in reference), contact/menu buttons at x1136 and x1266, width 121/119, height 56, gap 9, right margin ~45. Buttons float without opaque full-width toolbar. Existing VORDECH logo must be used, not MK mark. Header overlay on dark/light, no layout push. Determine when header appears/disappears from live. Menu uses reference two action buttons, with circular icon inset; preserve nested services/projects if valid VORDECH routes, social/contact/legal entries. Test menu open, back, close, Escape, scroll lock and focus return. Loader W includes identity, service labels and percentage; timing and wipe direction L. Reuse global loader, no fake minimum delay. Top progress bar driven by scroll progress 0–1, not fake timer.

Back-to-top S: orange 42px diameter, about 32px right and 24–32px bottom; thin separate circular progress arc, white up arrow. Render after live-observed threshold; click smooth scroll or instant for reduced motion. Do not reproduce OS watermarks. Custom cursor S candidate: ~17px orange dot at pointer, no fixed visual placement. L confirm whether it follows pointer and interactive state; P use gsap.quickTo x/y only on `(pointer:fine)` and no reduced motion. `pointer-events:none`; no cursor on touch, never suppress native cursor until verified and accessible.

## 4. A02 — Hero / screenshot 01

S: photograph starts x58,y32 in crop; right x1373; width 1315; radius ~14–16. Image continues below cropped screen, so total height unknown. Large text sits INSIDE frame over darkened photo (previous spec's text above image is rejected). Eyebrow x115,y371; heading x114,y406; lines baseline about y494 and y601. Inner left inset 56–58; bottom composition has two very large lines, white then orange final phrase. Text width ~900–1000. No extra subheading or button in the frame. Photo fills container cover: two colleagues from behind looking at a large office display; natural lighting, warm timber, glass partitions. Keep subject readable; overlay dark enough to maintain text contrast, no opaque text panel. Use own photo. P hero block min-height 660px at 1440; actual full frame height L. Crop screenshot shows ~646px visible frame. P inner bottom 64px; adjust to reference captured full hero. On narrow width retain overlay, reduce font to ~44–50px and adjust crop based on live.

Copy: eyebrow `CONNECTED EXPERTISE · WORKING ACROSS BORDERS`; H1 `We bring businesses` / `forward, together.` Accent `together.` only. Alternative copy if line lengths do not fit: `We help businesses` / `move forward together.` Do not change heading placement to accommodate excess copy. Expected: image and text visually merge in one rounded frame, heading clearly dominant, orange inline phrase, surrounding dark canvas.

Motion P: image initial scale 1.05 → 1 (1.1s, power3.out); eyebrow opacity 0→1, y 12→0 (0.45s); H1 line masks yPercent 105→0 (0.85s, stagger 0.10, power3.out); after loader exit. Scroll parallax only if L; P y ±4% with scrub .7, no extra bounce. Text accessible as one H1. Capture first visible frame, 25/50/75/100% entrance, settled, and scroll exit.

## 5. A03 — Story / screenshot 02

S: dark background, left content begins x149, right copy x736. At crop y104 left uppercase label with orange 27×2 line, right lead first line at same vertical position. Left title starts y180, two lines ~32px, width ~380. Right copy width ~500px; lead line then 24px gap and four to five body lines at ~27px leading. Main split roughly 50/50; story shell margin 149, columns separated by ~100px effective space. Right background six fine concentric orange rings centered x1130,y328, r~48/96/144/192/240/288; subdued opacity. Large negative space below copy, do not fill with extra cards. W confirms a studio photo after copy; capture position and reveal before locking. P include wide own office image below at measured interval, not automatically in visible top row.

Label `OUR STORY`; title `We work closely,` / `clearly and with purpose.` Lead `Different disciplines, working together from the start.` Body `VORDECH connects finance, travel, dispatch, hosting and technology in one business group. We bring practical expertise to each assignment, with clear communication, thoughtful execution and a shared focus on the needs of our clients.`

SVG `08-concentric-rings.svg` absolute right, size ~576–600 desktop. P static rings unless movement verified. P label + heading mask reveal .7s, body y16/opacity .65s, stagger .10; trigger top 82%. Do not animate rings continuously without evidence. Expected: quiet two-column dark editorial section, large empty region and nearly invisible ring field.

## 6. A04 — Values / screenshots 03–04

S: paper background with warm peach tint upper right. Heading x80, y48, three lines, width ~660, 44px, line-height ~50. Orange label y14. Heading bottom y188, first cards top y256 (gap ~68). Grid x80 / 510 / 939; columns 412 / 412 / 412; gap 17–18; right margin 80. Row height ~384. Row 2 starts 18px after row 1. Radius 15–16. Card padding 32px (title x112 etc). Preserve exact checkerboard surfaces: row1 white/navy/white; row2 orange/white/navy. Dark cards show subtle rust glow lower right; orange card dark text. No extra buttons, borders around every card or generic icon set.

S SVG area: central ~220×220 canvas, backdrop circle diameter ~160, positioned toward top, center around y375 for first row (relative y119). Artwork stroke ~1–2px. Title starts at relative y240–265 depending on copy/state; card body below, ~14–15px and 24px leading. Light row1 titles y497, body y554; dark card title y520/body y584. Screenshot 04 first card title y261 relative y240, other two y285 relative y264. Preserve natural measured vertical alignment; don't force all title baselines if reference differs. P card flex: fixed illustration zone 220px, text region flexible aligned bottom, padding 32. Desktop height 384 target; increase on narrow widths if content would clip. Hover outline visible on middle lower tile, orange hairline near upper-left; exact animation L.

| Slot | SVG file | Surface | VORDECH title / description |
|---|---|---|---|
| 1 | 01-collaboration.svg | white | Work together — Direct communication, clear decisions and shared responsibilities. |
| 2 | 02-efficiency.svg | navy | Smart and efficient — Practical systems built around the needs of the work. |
| 3 | 03-improvement.svg | white | Keep improving — We review our processes and improve where it adds value. |
| 4 | 04-quality.svg | orange | Quality counts — Accuracy and reliability matter at every stage of delivery. |
| 5 | 05-detail.svg | white | Sharp on details — From records to digital interfaces, small decisions matter. |
| 6 | 06-enjoyment.svg | navy | Pride in our work — We care about the results and the people we work with. |

Intro label `WHAT MATTERS TO US`; H2 `Good service feels logical,` / `works efficiently, and puts` / `people first.` Orange phrase `people first.` or adjust inline emphasis to preserve reference middle-line accent. Expected same three-line mass and exact grid pattern. SVGs are vector-only, inline or local images, not emoji, Lucide substitutes or bitmap images. For inline use unique ids if adding masks. P animation on visible: card reveal y24→0 opacity .65s, stagger .09s; SVG path draw normalized pathLength 1 dashoffset 1→0 .8s only if verified reference draws paths; otherwise show static art. If reference uses moving dots/sparkles, capture each path transform and timeline before adding. No blanket perpetual wiggles. Hover P thin border fade .2s, no scale unless L.

## 7. A05 — People / screenshot 05

S: heading x80, near top of crop; grid y107, x80 / 511 / 942; widths 409 / 409 / 409, gaps 22px, height 545px, ratio 3:4, radius 15. Left and middle portraits edge-to-edge monochrome or desaturated dark. Name x108, y576 and role y609, bottom inset ~28, over image gradient. Card 2 screenshot shows reveal state: dark rounded sheet covering most portrait from y145 (38px below card top); name/role at sheet top, paragraph around y328, LinkedIn link bottom x539 y609. This establishes a secondary layer, not its precise trigger/easing. Third white card graphic of 3 dotted circles, middle filled pale orange, center group about 296px wide; name/role lower left. Use `07-network.svg` at ~320×160. No five-person grid, no circular avatars for main portraits.

Use real VORDECH leadership names/roles and approved portraits. Preview placeholders explicitly labeled, never present fictional executive as actual. Third card `Our specialist network` / `Expertise across five departments`. Description: `We bring together the right expertise for each assignment, with clear responsibilities and a consistent point of contact.` Real professional link only. P overlay `translateY(100%)` to `translateY(7%)`, duration .50s power3.out; capture hover, focus, pointer leave and tap. Name stays in semantic document once; decorative duplicate aria-hidden. Keyboard and touch disclose same bio. Expected: three portrait-format cards and smooth upward dark information layer; no 3D flip unless demonstrated.

## 8. A06 — Advantages / screenshot 06 (critical)

S: dark background with broad rust wash upper right. Label x80,y16. Heading x80,y50, three lines through y188, 44–46px, orange inline phrase. Track top y247; first card x50–490, second x594–1034, third x1139–1579 cropped by viewport. Card 440×360, gap 104/105. Radius ~15, thin low-contrast border, surface #101929. Card padding 50px left/right and 40–46px top. Title 24px, number orange top right (01,02,...), body 17px/27px. Operators centered in gap, x542/x1087, y429, orange 26px. Track intentionally overflows horizontally; not all five visible at once. Thin horizontal line at y658 from shell x80. Never compress into five tiny cards or wrap desktop to grid.

Label `WHY ONE CONNECTED BUSINESS PARTNER?`; H2 `Move faster,` / `with people who understand` / `your business.` Orange highlight `who understand` or equivalent fit. Track content: 01 Connected expertise + 02 Direct communication + 03 Practical support + 04 Dependable execution = 05 Growth as the goal. Each body 35–45 words maximum; keep cards same dimensions. `01` text: `Finance, travel, dispatch, hosting and technology work within one group. The result is a clearer overview of the support your business needs.` `02`: `Speak with the people responsible for your work, with fewer handoffs and clearer decisions.` `03`: `Choose services that fit your goals and day-to-day operations, rather than unnecessary complexity.` `04`: `Our teams focus on consistent processes, accountability and reliable delivery.` `05`: `Build a stronger operational foundation that can support the next stage of your business.`

Layout P:
```css
.equation-window {overflow:clip;position:relative;}
.equation-track {display:flex;align-items:center;width:max-content;gap:0;padding-inline:50px;}
.equation-card {flex:0 0 440px;min-height:360px;padding:42px 50px;border-radius:16px;background:#101929;border:1px solid #ffffff0c;}
.equation-operator {flex:0 0 104px;text-align:center;font-size:28px;color:var(--accent);}
```
Set box-sizing border-box. Motion L: capture whether pinned scroll, draggable marquee or horizontal native scroll, direction, speed and exact boundaries. P desktop pinned scrub track x=0→−(track.scrollWidth−viewportWidth), start `top top`, end `+=travel`, scrub .8; only use pin if reference confirms. Update on resize/font load. Mobile fallback native horizontal snap with reachable final card, or actual captured layout. No document horizontal overflow. Progress line must reflect actual track traversal if interactive reference. Expected start: two complete cards plus partial third; end: final outcome fully in view; operators remain between cards throughout.

## 9. A07/A08/A09 — Social, stats and gallery / screenshot 07

S: heading x82,y25 (~32px), orange CTA right x1189–1350, y29–85; same button family as header. Paper/peach wash and concentric rings behind metric strip at right center ~1130,213. Stats strip begins y188, labels orange uppercase ~13px and numerals ~64px at y226–281. Each metric width ~320px, subtle 1px vertical separators about 74px tall. First clipped label at left and repeated metric after visible three establish loop-like composition. Four unique values W; repeated clones not extra metrics. Use only confirmed company data: `CONNECTED DEPARTMENTS 5`; `ONE CONNECTED GROUP 1` (confirm); other two metrics require approved figures. Do not copy 17 projects, 24/7 or other reference claims without verification. Preview can use em dash labeled pending; release blocker for missing metrics.

Gallery top y371, image one partially cut at left through x478, second x518–972 (454 wide), third x1012 onward; gaps ~40, radius ~24. Full bleed, horizontally clipped. Seven image occurrences W, choose seven authorized original VORDECH photos (leadership portrait, collaboration, finance desk, dispatch, hosting ops, travel support, technology team), consistent crop and light. P image width 454px, height ~360px (bottom clipped screenshot, actual height L). Do not place text or overlays on gallery photos. Link heading `Follow our latest work`, right CTA actual official social profile (Instagram only if exists).

Motion L: measure stats direction, period, gap/clone width, gallery movement and whether tied to scroll or time. P separate seamless tracks with duplicated noninteractive content; linear 28s stats and 38s photos, opposite directions only if confirmed. CSS/GSAP transform over measured one-set width; repeat -1, ease none; duration must scale if observed speed is px/s. Pause offscreen and offer accessible pause for continuing motion. Reduced motion: one static set of metrics, horizontally accessible photos. Expected: no seams, no gap at loop boundary, no full-page overflow, same strip spacing and crop as screenshot.

## 10. A10 — Portfolio / screenshot 08

S: warm paper, label x80,y65, heading x80,y100, two lines ~32px, second orange. CTA x1165–1351,y116–172. Ten white geometric logo surfaces, five across two rows. Centers approximately x184,450,716,981,1247; rows y347,612. Cell center pitch ~266px. Circle diameter ~199; square 178; hexagon ~178×198; diamond ~212×212 bounding box; pentagon ~198×188. Keep geometric shape behind logo; logo itself upright (never rotate logo with diamond). Row1 circle, square, point-up hexagon, diamond, circle. Row2 pentagon, circle, square, point-up hexagon, diamond. Reference screenshot bottom clipped taskbar. Use 10 actual permitted logos from company projects/brands; no third-party logos without permission and no fabricated client relationships. If fewer approved, keep geometry with labeled preview-only placeholders until content is supplied. Title `Work we` / `stand behind`; CTA `View projects` only if valid route, otherwise approved `Explore our services` link.

```css
.logo-grid {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:64px 0;justify-items:center;}
.logo-shape {width:200px;height:200px;display:grid;place-items:center;position:relative;isolation:isolate;}
.logo-shape::before {content:"";position:absolute;inset:0;background:#fff;z-index:-1;}
.logo-shape.circle::before {border-radius:50%;}
.logo-shape.square::before {inset:11px;}
.logo-shape.hex::before {clip-path:polygon(50% 0,94% 22%,94% 78%,50% 100%,6% 78%,6% 22%);}
.logo-shape.diamond::before {clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);}
.logo-shape.pentagon::before {clip-path:polygon(50% 0,100% 37%,81% 95%,19% 95%,0 37%);}
.logo-shape img {max-width:58%;max-height:52%;object-fit:contain;}
```
P shape CSS slightly adjusts actual geometry; tune against screenshot. Motion P: subtle reveal .65s, stagger .07; hover scale 1.03 only if confirmed. No uniform rounded rectangle grid, logos on colored cards or slider replacement. Expected: airy geometric portfolio field, identical shape sequence and center alignment.

## 11. A11 — Reviews / screenshots 09 and 10 (critical)

S: dark background and muted angled wall of large testimonial cards in two lanes. Cards ~450–470px wide, ~300–320px high, 24–28px gaps, radius ~25, padding ~32px. Rows appear tilted about −3° to −4° (estimate from edge slope), overflow left/right. Text white/muted ~17–18px with ~29px leading; orange initials circle ~48px bottom beside name/role. Use verified actual reviews only. No invented testimonials, reference customer quotes or attribution. Preview use clearly labeled placeholders. Center panel x462–970 width 508, y207–533 height 326 (screenshot 09); screenshot 10 x462–970, y450–777 including browser chrome and changed scroll position. Same size and layer ordering, not necessarily fixed in viewport. Front panel radius ~26, navy near #0b1423, padding ~56px. Eyebrow x518, y254 in shot09; H2 x518,y290, ~56px, two lines, accent final word. Button centered x623–809, y432–489. Panel visually obscures background with dark edge fade. Surrounding reviews still readable but subordinate. The two screenshots show different lane positions; cannot deduce time or speed from clock timestamps.

Copy: label `REVIEWS`, H2 `What customers` / `say` (accent say), CTA `View projects` or approved alternative route. No ordinary carousel dots, star-rating strip, or generic three-card slider. Keep foreground panel independent of moving wall; do not rotate it. Dark radial fade and edge masks as required, avoid strong blur. P layout: section min-height 720–780px, center panel position absolute center or sticky only if verified; two row wrappers rotated −3deg; duplicated content with transform translation each row. P motion 36s upper / 42s lower, ease none repeat -1, opposite directions pending capture; if scroll-driven replace with measured scrub distances. Panel P opacity/y 16→0 .7s, no parallax unless measured. Pause offscreen, accessible pause control when required; duplicated cards aria-hidden and inert, real content accessible, reduced motion disables movement. Expected: foreground centered and stationary relative to observed container, reviews pass behind, full composition matches both reference states without layer jump.

## 12. A12 — Contact/footer

W public extraction confirms contact/footer after reviews. No screenshot for it. Reuse VORDECH's actual contact component and footer, capture reference layout before making any About-specific visual changes. Use real email, valid service links, accessible navigation. Do not fabricate address or availability. No redesign of global shell. Verify back-to-top, route changes and mobile menu.

## 13. Motion contract and keyframes (P until L)

All numbers below are implementation starting points only, NOT actual reference timings. Capture timeline durations, delays, easing, stagger, CSS transforms, trigger start/end, pin spacing, scrub, direction, repeat and breakpoint per animation. Use GSAP + ScrollTrigger, native CSS where appropriate. Reuse existing smooth scroll engine only if project already uses it; no extra Lenis unless reference behavior needs it and integration is verified. No simultaneous competing scroll systems.

| ID | Start → end | Duration P | Ease / stagger P | Trigger P |
|---|---|---|---|---|
| M00 loader exit | clip visible → hidden | .75s | power3.inOut | ready |
| M01 hero text | yPercent 105→0 | .85s | power3.out / .10 | loader complete |
| M02 hero media | scale 1.05→1 | 1.1s | power3.out | loader complete |
| M03 story | y16, opacity0 → rest | .65s | power2.out / .10 | top 82% |
| M04 values | y24, opacity0 → rest | .65s | power2.out / .09 | top 84% |
| M05 SVG paths | dashoffset 1→0 | .8s | power2.out | only if verified |
| M06 people reveal | yPercent100→7 | .50s | power3.out | hover/focus/tap |
| M07 equation | x0→−travel | scroll distance | none / scrub .8 | verify pin |
| M08 stats loop | x0→±one set width | 28s | none | visible only |
| M09 gallery loop | x0→±one set width | 38s | none | visible only |
| M10 logos | opacity0/y16→rest | .65s | power2.out / .07 | top 85% |
| M11 review lanes | x0→±one set width | 36s /42s | none | visible only |
| M12 review foreground | y16 opacity0→rest | .7s | power3.out | top 75% |
| M13 buttons | icon shift / tint | .20s | power2.out | hover/focus |
| M14 cursor | pointer interpolation | .16s | power3.out | fine pointer only |

For every timeline record expected frame at normalized progress 0/.25/.50/.75/1. For linear track, x = -travel × progress; for non-linear use measured easing rather than assume linear. For loops record elapsed seconds + distance and verify at seam. For pinned sections capture start, middle, final, exit, reverse. Reduced motion uses final text state, no pins/loop transforms; preserve all content and keyboard reachability. Use gsap.context/useGSAP scoped to About, cleanup on unmount, no duplicate triggers on route change, refresh after font and media layout ready. Animate transforms/opacity, not layout every frame. Use CSS responsive matchMedia or gsap.matchMedia, invalidate on refresh, kill only owned triggers.

## 14. Mandatory live capture and lock procedure

Included `tools/capture-reference.mjs` runs Playwright in network-enabled local environment. Not executed in this audit; `node --check` validates syntax only. Run from extracted bundle directory:

```bash
npm install -D playwright
npx playwright install chromium
node tools/capture-reference.mjs https://mkvision.studio/over-ons/ captures/reference
node tools/capture-reference.mjs http://localhost:3000/about captures/implementation
```

Replace localhost URL with actual route. Script records viewport screenshots, video, computed styles, loaded font families, SVG inventory, exposed GSAP timeline/ScrollTrigger values, CSS/WAAPI animations and errors. It cannot guarantee private/module-scoped GSAP is accessible, nor capture every hover state or exact scroll progress. If `gsapVersion` is null or triggers empty, use DevTools Performance/Animations and manual video analysis; do not treat absence as no animation. On live page, manually inspect DOM/source styles for each module and original animation settings only where publicly exposed; do not bypass access restrictions. Measure movement at fixed time and scroll samples; capture actual pointer hover/reverse, tap, menu and loader. Run desktop 1440×680 (similar cropped viewport) and 1440×900, 1920×1080, 1280×800, 768×1024, 390×844, 375×812, 320×740 manual. Use DPR1, zoom 100%, same browser, fonts loaded, disable browser translation unless matching screenshot copy test. Record browser version and date.

Create `measurement-lock.json` with each module's source selector, measured rect, font metrics, surfaces, breakpoints, SVG viewBox/stroke and each motion's data. Required motion keys: `id, selector, evidence, type, startState, endState, durationSec, delaySec, easing, staggerSec, triggerStart, triggerEnd, scrub, pin, repeat, direction, keyframes, mobileBehavior, reducedMotionBehavior, verified`. `null` for inapplicable, never fake missing values. Attach timestamped screenshots and video reference to evidence. Verify source SVG identity only if authorized actual source files provided; otherwise compare render to supplied reconstructions and refine geometry. Any unresolved value is labeled P, no exact-match signoff. Do not change approved screenshot layout merely because capture script cannot locate selector.

## 15. Responsive and implementation architecture

Mobile source not supplied; all breakpoints below P. 1024–1199: fluid shells ~40px, values 3 columns if text fits; 768–1023: 2 columns, people may stack or horizontal depending on live; ≤767: shell 20px, hero 16px, story one column, values single column (2 only if verified), profile cards reachable with tap, equation native horizontal snap or measured layout, stats/gallery full bleed, logo grid 2–3 columns, reviews center panel width min(90vw,508px). Use 320px test. Do not fake mobile fidelity until captured. Prevent text clipping, nested-scroll traps and unsafe area collisions. Maintain 44px hit areas, semantic headings, button/link roles, alt text and keyboard navigation.

Suggested modules: AboutPage, AboutHero, AboutStory, AboutValues, ValueIllustration, AboutPeople, ProfileCard, AboutEquation, AboutSocial, AboutMetrics, AboutGallery, AboutWork, LogoShape, AboutReviews. Reuse global header/footer. Keep data in separate typed module; no hardcoded reference identities. Keep each component manageable; scope CSS and GSAP ownership. Server-render stable content; client islands only for motion. Load hero eager with dimensions; gallery and portraits lazy with explicit aspect ratios; WebP/AVIF authorized assets, no excessive 4K payload. Preserve current routes and metadata; one H1. Do not add unnecessary dependencies.

## 16. Strict acceptance criteria / expected result

At nominal 1440 width: hero inset 58, text x115 and two lines over image; story columns x149 and x736; values exactly 3×2 412×384 with correct surfaces; portraits 409×545 and third ring tile; advantages two cards plus partial third, 440×360 and operators centered; metrics horizontal with separators; gallery full-bleed partial crops; logo grid 5×2 with exact shape sequence; reviews two angled lanes with ~508×326 center panel. No screenshot decorations from OS. Compare after matching scroll state rather than arbitrary scrollY; replace images/content masks to isolate geometry while checking text wrap and real crop separately. At same viewport targets after live lock: shell edges and card rect ≤3px deviation, gaps/radii ≤2px, font-size ≤1px, line-height ≤2px, text line count same for equivalent copy; flat surface RGB channel difference ≤5 after accounting screenshot compression. Motion duration deviation ≤50ms or 5% whichever greater; normalized keyframe position ≤5px or 2% travel; trigger boundaries ≤16px or 2% scroll distance. For source-dependent easing use captured curve not guessed name. These are QA thresholds, not a claim tests were run.

### Release checklist (all mandatory)
- [ ] Live reference desktop/mobile captured; screenshot anchors and motion data locked, no unmarked provisional values.
- [ ] Compare all 10 supplied frames and actual interactive captures; save side-by-side/diff overlays; exclude browser chrome and authorized content differences only.
- [ ] Verify hero composition, precise section order, dark/light transitions, six SVG motifs and grid placements.
- [ ] Validate all people hover/focus/tap transitions; no bio hidden from keyboard; no dummy links.
- [ ] Equation travels through all five cards and operators; correct last-card visibility; reverse scroll, resize mid-pin, route cleanup.
- [ ] Stats/gallery/reviews loops seamless at multiple repeats; no cloned accessible content; pause and reduced-motion checks.
- [ ] Portfolio all ten shape positions match; only actual authorized brand/project marks.
- [ ] Menu open/close, nested back, contact, project links, scroll-to-top and progress bar work.
- [ ] No sideways document overflow at 320/375/390/768/1024/1280/1440/1920; intentional tracks clipped locally and keyboard/touch reachable.
- [ ] No CLS from images, loader never blocks indefinitely, no hydration warnings, uncaught errors or duplicate ScrollTriggers after navigation.
- [ ] Accessibility: headings, alt text, focus, contrast, pause, reduced motion, semantic reviews; document any contrast-driven deviations.
- [ ] Performance target Lighthouse mobile ≥90 (goal, not verified), LCP ≤2.5s, CLS ≤0.1, INP ≤200ms measured where available; record conditions, optimize without removing reference motion.
- [ ] Real VORDECH content verified: team photos/names/roles, project marks, testimonials, metrics, social/contact links. Missing content stays explicitly preview-only.
- [ ] Report all remaining visual and motion differences, evidence and fixes. No “pixel perfect” or “same timing” claim before recorded comparison.

## 17. Deliverables to owner

1. Working About route, original VORDECH content/assets, unchanged unrelated routes.
2. Measurement-lock.json and motion-lock records plus reference/implementation frame captures and videos (local QA only).
3. Visual diff report with geometry/motion results by A00–A12, responsive QA, console and accessibility checks, remaining deviations and content blockers.
4. Final expected result: the same editorial progression, typography density, composition, color rhythm, vector motifs, horizontal equation, moving strips and review wall behavior as the reference, adapted to VORDECH. No generic redesign. This audit itself is a specification and visual measurement pass, not an implemented site or a completed runtime QA test.
