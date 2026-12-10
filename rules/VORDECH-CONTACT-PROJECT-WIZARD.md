# Vordec — Contact Page + Start a Project Wizard

**Document type:** Strict implementation specification / visual contract  
**Target:** Existing Vordec website — contact route and dedicated project enquiry route  
**Reference:** User-supplied `image.webp` (1672 × 941 px, contact hero) and `image(1).webp`–`image(3).webp` (1920 × 1080 px, project wizard screenshots)  
**Priority:** Reference fidelity > existing component convenience > decorative creativity  
**Status:** Updated full specification; motion and mobile behavior are prescribed, not observed. Sections 13–21 define the mandatory three-step project wizard.

> Implement the supplied reference, not a creative interpretation. The page is a single, near-black typographic composition with a massive two-line headline, an underlined email address, and one neon-lime circular project CTA. Do not introduce a conventional contact-page template.

## 01 — Scope and non-negotiable rules

- Preserve the existing site identity and shared header behavior unless a contact-specific override is explicitly defined here. The screenshot spells the visible wordmark **Vordec**; use the existing approved logo asset, do not redesign it or substitute text. The brief also calls the project Verdec; do not perform a global rename.
- Render this page at `/contact` (or its existing canonical route). The dedicated project wizard is additionally in scope (Sections 13–21). Do not change unrelated pages, service content, theme tokens globally, header links globally, or existing assets.
- Only three business divisions: truck dispatch, finance & accounting, and technology services. No flight booking, aviation, travel, or standalone hosting division.
- Keep the project wizard on its own dedicated route; create `/start-a-project` if no existing canonical project route exists. The wizard is mandatory and must follow Sections 13–21. The contact page does not contain form fields, a modal, a map, cards, imagery, illustrations, a conventional footer block, a second CTA section, or social icon clusters.
- Use the existing routing, components, fonts and motion dependencies wherever they can achieve the screenshot. Do not install a different framework or replace the application shell.
- No extra decorative gradients, glows, shadows, glass, abstract objects, visual noise effects, decorative arrows in the hero, or additional slogans. A very subtle near-black reference texture is permissible only if the existing theme already provides it and it remains barely perceptible.
- The desktop first view must contain the header, headline, description, email, project CTA and bottom links without scrolling at the reference viewport. Do not force the same at the expense of readability on smaller or unusually short displays.

## 02 — Reference inspection and coordinate map

The uploaded raster measures **1672 × 941 px**. The table contains approximate visible-pixel bounds measured against that raster; these are not DOM boxes. Coordinates are relative to the top-left of the screenshot. The implementation must match the visible bounds after font rendering, rather than treating all bounds as CSS box dimensions.

| Element | Visible x | Visible y | Visible width | Visible height |
|---|---:|---:|---:|---:|
| Logo and mark | 64 | 30 | 194 | 32 |
| Desktop nav group | 1023 | 40 | 601 | 20 |
| Eyebrow group | 64 | 187 | 125 | 19 |
| H1 line 1 | 68 | 244 | 713 | 144 |
| H1 line 2, white word | 67 | 398 | 721 | 146 |
| H1 line 2, lime word | 825 | 398 | 433 | 146 |
| Description | 66 | 671 | 546 | 84 |
| Email text | 737 | 681 | 417 | 44 |
| Email lime underline | 734 | 739 | 422 | 3 |
| Circular CTA | 1410 | 620 | 203 | 204 |
| Bottom text links | 66 | 850 | 255 | 16 |

### Desktop composition anchors

- Left content gutter: approximately 64 px (3.83% of width). Right edge of nav: approximately 48 px from the canvas. Circle right margin: approximately 59 px.
- Logo visible top: 30 px; nav glyphs center aligned to the logo.
- Eyebrow begins at ~20% viewport height. First headline ink begins at ~26% height; second line ends at ~58% height.
- First headline line ends around 47% viewport width; second line ends around 75%. Preserve the deliberate empty right-hand field.
- CTA circle begins at ~66% viewport height and has a diameter of ~12.2% viewport width at reference size.
- Description and email sit in one horizontal lower band. The description starts at ~71% height, email at ~72%; both are visually centered against the CTA.
- Bottom links are left aligned at ~90.3% viewport height. No horizontal border or footer background break.
- Use this composition, not three equal columns, centered hero text, or a vertically stacked desktop contact card.

## 03 — Locked copy and hierarchy

Use the following case, punctuation and order. Do not add a period to the headline.

```text
Header: [Vordec logo]   Dispatch   Finance   Technology   Results   Contact
Eyebrow: [lime square] Hi  Contact

LET’S BUILD
SOMETHING SMART

Vordec helps growing businesses scale with reliable truck
 dispatch, finance & accounting, and technology services.
 Built for clarity, speed, and long-term growth.

hello@vordec.com

Start a
Project

LinkedIn ↗     Services ↗
```

The description line breaks above illustrate the reference desktop wrap; leading spaces are not part of the content. Use natural wrapping and an appropriate maximum width. Use a single H1 with two controlled desktop rows. `SMART` alone is lime. `SOMETHING` and `SMART` share a baseline. `Hi` is white and heavier than the muted `Contact` label. The CTA has two centered lines. Bottom links use a small northeast arrow, not large icons.

## 04 — Color and visual tokens

Measured reference colors are approximate because the screenshot contains compression, subtle shading and antialiasing. Use existing approved Vordec tokens if their visual output matches. If no matching token exists, use these contact-local values; do not overwrite the global palette.

```css
.contact-page {
  --contact-bg: #060606;
  --contact-ink: #fafafa;
  --contact-body: #e1e1e1;
  --contact-muted: #d0d0d0;
  --contact-lime: #c5f92e;
  --contact-on-lime: #080808;
  --contact-gutter: clamp(24px, 3.83vw, 76px);
  --contact-scale: clamp(0.72px, 0.0598086124vw, 1.16px);
}
```

`--contact-scale` is an optional pixel scaling unit (1px at 1672px width); prefer `clamp()` and fluid layout over wholesale scaling. Black fills the entire page, including the header and bottom. Use one lime accent family consistently for the logo (existing asset), eyebrow square, SMART, underline and circle. Avoid gray backgrounds, green gradients and borders around content groups. No text shadows. Preserve the high contrast.

## 05 — Typography contract

### Headline — critical

- Ultra-heavy, tall, condensed uppercase display sans. Straight, tight letterforms and a large cap height are required. No serif, slab serif, rounded geometric display, or ordinary broad bold heading.
- Inspect existing local fonts first. If the current Vordec display face fits, keep it. Otherwise a legally available Anton-like condensed heavyweight face is a starting candidate, not a confirmed identification. Verify actual glyph widths against the screenshot. Do not rely on a font name alone, use browser-rendered ink bounds.
- At 1672px, aim for ~144–146px visible capital height, ~713px first-line ink width, ~1191px total second-line ink width, and ~10px between the rows' visible ink bounds. Nominal font size is likely around 184–200px depending on font metrics. Start at `clamp(76px, 11.3vw, 220px)`, then calibrate. Use approximately `.82` line-height, `-0.035em` tracking as initial values; the visual target overrides these starting values.
- First line is exactly `LET’S BUILD`. Second is exactly `SOMETHING SMART` on desktop. Use a real typographic apostrophe (U+2019). The visible separation between the white and lime words at reference is ~37px. Keep this controlled and do not justify text to fill the screen.
- If a candidate font is slightly wider than the reference, select its condensed variation or apply a measured horizontal correction to an inner wrapper with matching layout width. Do not distort the entire page. Never use a headline screenshot instead of selectable HTML text.
- H1 margin: zero; left aligned to the content grid. Allow for real font side bearings. No gradient text or outlined characters.

### Supporting typography

| Role | Desktop target at 1672px | Treatment |
|---|---|---|
| Logo | 194 × 32px visible | Existing asset; preserve aspect ratio |
| Navigation | ~20px | Medium/semibold sans, white |
| Eyebrow Hi | ~24px | Semibold/bold |
| Eyebrow Contact | ~19px | Regular, muted |
| Description | ~22px / 31px line height | Regular sans, maximum width ~555px |
| Email | ~50px / 1.05 | Medium sans, tight tracking, no wrapping at reference |
| Project CTA | ~28px / 1.14 | Medium/semibold, dark, centered |
| Bottom links | ~20px / 1.2 | Medium sans, arrows inline |

Use existing brand body font. A neutral modern sans is the fallback direction; do not claim the exact font family can be determined from the screenshot. Keep local font assets and preload the critical display font only if not already loaded. Use metric-compatible fallbacks to minimize layout shift. Tune font metrics at the reference size before testing responsive sizes.

## 06 — Layout architecture

### Semantic structure

```html
<div class="contact-page">
  <header><!-- Existing site logo, desktop nav and mobile menu --></header>
  <main class="contact-main" id="main-content">
    <section class="contact-hero" aria-labelledby="contact-title">
      <div class="contact-eyebrow"><span aria-hidden="true"></span><strong>Hi</strong><span>Contact</span></div>
      <h1 id="contact-title" class="contact-title">
        <span class="contact-title-row"><span>LET’S BUILD</span></span>
        <span class="contact-title-row"><span>SOMETHING <span class="contact-accent">SMART</span></span></span>
      </h1>
    </section>
    <section class="contact-details" aria-label="Contact options">
      <p class="contact-description">Vordec helps growing businesses scale with reliable truck dispatch, finance &amp; accounting, and technology services. Built for clarity, speed, and long-term growth.</p>
      <a class="contact-email" href="mailto:hello@vordec.com">hello@vordec.com</a>
      <a class="contact-project" href="/start-a-project"><span>Start a<br>Project</span></a>
    </section>
    <nav class="contact-links" aria-label="More about Vordec"><!-- LinkedIn and Services links --></nav>
  </main>
</div>
```

Adapt the markup to the existing application components and routing. Keep semantic order and avoid duplicated headers. `/start-a-project` is a fallback route name: use the existing project form's canonical URL if different.

### Header

- Logo at top left; five nav links at top right, in the order shown. At reference width, nav spans ~601px with ~47–52px optical gaps between links. Header top padding ~28–30px; side gutters ~64px left / 48px right.
- Flat, transparent against the black canvas. No nav pill, divider, secondary logo, login button, hamburger on wide desktop, or prominent current-page accent absent in the reference. Mark Contact as current using `aria-current="page"`.
- If the shared header is fixed, account for its occupied height in main. Never stack a second header. Maintain existing site-wide menu mechanics.

### Main / hero

- Use CSS Grid or a controlled flex layout with a fluid minimum height. No absolute viewport positioning for text. Use explicit row spacing to align reference landmarks, while allowing content to grow naturally under font zoom and wrapping.
- On reference-like desktop (width >= 1200px, aspect >= 1.5 and sufficient height), use `min-height: 100svh` on the overall composition including header. Do not use fixed `height:100vh` or root `overflow:hidden`.
- Target eyebrow visible top ~187px, approximately 120px after visible logo bottom. Lime square ~11 × 11px, no border or rounding; gap ~12px to Hi; gap ~14px to Contact.
- Target first H1 visible top ~244px, about 38px below eyebrow ink. Use the actual cap height to calibrate this spacing. Reference H1 bottom ~544px.
- Keep a generous breathing band below the headline. The top of the circle is ~76px below headline ink; description starts ~127px below headline ink.

### Lower information band

- Grid anchored to main content width. Reference inner width ~1544px (1672 − 2 × 64). Suggested columns: `42.8% minmax(0, 1fr) auto`, no mandatory column gap (the first column has its own width cap). Use `align-items:center`.
- First column: max width ~555px at reference; three lines of body copy. Second: left anchored at x≈734px, never centered under the headline. Third: right aligned round CTA.
- Email underline spans the natural rendered email width (target ~422px); thickness 3px, lime, visible by default, about 13–15px below the bottom of text ink. Use pseudo-element or border, not a separate arbitrary-width line. Make the whole email area clickable via `mailto:`.
- Circle: `aspect-ratio:1; border-radius:50%;` diameter `clamp(154px, 12.2vw, 230px)` on wide desktop. Reference diameter ~204px. No shadow, outline, or pill shape. Center the two-line label. Use `justify-self:end`; do not place it over text or remove it from keyboard order.
- Vertically center the description and email in the circle's band. Reference circle y≈620–824px, description ink y≈671–755px, email y≈681–725px. The different natural text heights produce the offsets.

### Bottom links

- Same left content gutter; inline row with about 46–50px between links at reference. Target visible top ~850px, about 26px after circle bottom. Leave the remaining ~75px of black beneath the link text at reference size.
- No legal row, divider, copyright, service cards or extra footer block in the reference composition. If a shared global footer exists, suppress it only for this route if permitted by the site's layout conventions; do not remove required site-wide legal/accessibility functionality without approval.

### Desktop layout starting points (not final pixel guarantees)

```css
.contact-page { min-height:100svh; background:var(--contact-bg); color:var(--contact-ink); }
.contact-main { padding-inline:var(--contact-gutter); }
.contact-title { margin:0; font-size:clamp(76px,11.3vw,220px); line-height:.82; letter-spacing:-.035em; }
.contact-title-row { display:block; }
.contact-accent { color:var(--contact-lime); }
.contact-details { display:grid; grid-template-columns:42.8% minmax(0,1fr) auto; align-items:center; }
.contact-description { max-width:clamp(360px,33.2vw,610px); font-size:clamp(17px,1.32vw,24px); line-height:1.42; margin:0; }
.contact-email { position:relative; justify-self:start; font-size:clamp(29px,2.99vw,56px); line-height:1.08; text-decoration:none; padding-bottom:.30em; }
.contact-email::after { content:""; position:absolute; inset-inline:0; bottom:0; height:3px; background:var(--contact-lime); }
.contact-project { display:grid; place-items:center; justify-self:end; width:clamp(154px,12.2vw,230px); aspect-ratio:1; border-radius:50%; background:var(--contact-lime); color:var(--contact-on-lime); font-size:clamp(21px,1.67vw,31px); line-height:1.14; text-align:center; text-decoration:none; }
.contact-links { display:flex; flex-wrap:wrap; gap:clamp(24px,2.9vw,50px); }
```

Do not copy these snippets blindly: implement the row spacing and responsive rules below, then match the measured bounds using actual font metrics. Box padding and transforms must not create hidden overflow.

## 07 — Responsive contract

Only desktop is provided as a visual reference. The following tablet and mobile layouts are intentional adaptations, not claims about an existing mobile design.

| Viewport | Gutter | H1 arrangement | Lower section |
|---|---|---|---|
| >= 1440px | ~3.83vw | Two exact rows | Three aligned columns |
| 1200–1439px | 3.83vw, min 40px | Two rows, fit to width | Three columns if email fits with >=24px clearance |
| 900–1199px | 32–40px | Two rows if they fit, otherwise split SMART | Description and CTA in two columns; email below description |
| 768–899px | 32px | Two or three rows according to actual text width | Description/email left, circle right if safe |
| 375–767px | 20–24px | `LET’S BUILD` / `SOMETHING` / `SMART` | One column, left aligned; circle after email |
| 320–374px | 16–20px | Three rows, reduce size to fit longest line | One column, email scales or wraps safely |

### Wide and short desktop

- At 1440 × 900 and 1920 × 1080 retain composition, proportional left and top offsets, and one lime circle.
- For short viewports (e.g., 1366 × 650), reduce empty vertical spacing before shrinking content. Let page extend and scroll naturally if required. Never clip headline, bottom links, focus rings, or CTA.
- At <=1199px switch lower layout when real content measurements indicate a collision; do not force columns that overlap. Use grid areas so visual and DOM order remain logical.

### Mobile (reference adaptation)

- Existing compact logo top-left and accessible menu toggle top-right. Suggested logo width 136–156px, top inset 20–24px; no desktop nav squeezing.
- Eyebrow below header with 56–72px top breathing room; headline begins ~22–28px later.
- Use three explicit rows: first line `LET’S BUILD`, second `SOMETHING`, third `SMART`. Use a condensed face and roughly 50–82px nominal fluid text, then fit against the longest actual line. CSS can make `.contact-accent` a block at the mobile breakpoint while keeping a single semantic H1. For 320px, scale further if necessary. Do not truncate or cause horizontal scrolling.
- Headline line-height remains compact; preserve the oversized editorial appearance rather than a standard small page title.
- 36–48px after headline: description (16–18px, line-height 1.45–1.55). Then 24–32px gap to email (26–34px, underline 2px). Keep address fully legible; use `overflow-wrap:anywhere` only as last-resort accessibility fallback.
- Then 28–36px gap to a 132–148px circle, left aligned with content, label 20–23px. Bottom links follow 32–40px later. Maintain >=44px touch targets even where visible glyphs are smaller. Add bottom safe-area padding where relevant.
- No forced one-screen mobile composition. Vertical scrolling is correct. No horizontal scrolling, content clipped by motion masks, or hidden footer links.

## 08 — Motion design contract

**Evidence boundary:** the provided reference is a static screenshot. It cannot establish original easing, animation timing, scroll triggers, cursor physics or route-transition code. The following motion system is prescribed for implementation: subtle, editorial, precise, consistent with the screenshot and existing site. Do not present it as an extracted animation audit.

### A. Entry sequence (once per contact route entry)

Use the existing motion library (GSAP if already installed); otherwise use CSS/WAAPI. Do not add two competing animation libraries. All timing values are seconds relative to route entry; play after critical layout/fonts are ready, with an immediate static fallback if scripting fails. No blank screen/loading curtain.

| Element | Start | Duration | From → To | Ease |
|---|---:|---:|---|---|
| Header logo/nav (only if shared header mounts) | 0.00 | 0.40 | opacity .0 → 1, y −8 → 0 | power2.out |
| Eyebrow | 0.08 | 0.40 | opacity 0 → 1, y 10 → 0 | power2.out |
| H1 first row | 0.14 | 0.70 | inner translateY 105% → 0%, clipped by row mask | power3.out |
| H1 second row | 0.25 | 0.70 | same upward reveal; SMART moves with its row | power3.out |
| Description | 0.47 | 0.48 | opacity 0 → 1, y 14 → 0 | power2.out |
| Email | 0.53 | 0.50 | opacity 0 → 1, y 14 → 0 | power2.out |
| Circle | 0.56 | 0.55 | opacity 0 → 1, scale .88 → 1 | power3.out |
| Email underline | 0.70 | 0.40 | scaleX 0 → 1, origin left | power2.out |
| Bottom links | 0.70 | 0.40 | opacity 0 → 1, y 10 → 0 | power2.out |

- Finish by ~1.11s. Do not animate individual headline characters, bounce, overshoot, rotate or scrub the hero during initial entry.
- Row mask must include enough padding for apostrophe and glyph edges, with compensating layout margins if necessary. Mask only inner reveal wrapper. Never use clipping that cuts off final text.
- Keep the header stable on client-side navigation if it persists. Do not replay its entrance or move the whole page.
- Elements below the fold on mobile may use a single reveal when entering the viewport (top ~85% of viewport), only for items not already animated on entry. Do not leave links invisible and focusable offscreen; reveal immediately if focused. No duplicate animations.
- With reduced motion, disabled JavaScript, failed animation initialization, or browser back/forward restoration, content must be immediately visible and interactive.

### B. Scroll behavior

- Desktop reference is a single screen, not a scrolling sequence. Do not invent pinned sections, fake long scroll tracks, parallax, horizontal slides, smooth-scroll hijacking or additional content.
- On mobile/short desktop, natural document scroll. If an existing site-wide smooth-scrolling layer is used, maintain its accessibility and integration; do not add another one.
- Optional offscreen lower-band reveal on small screens as specified above, once only, no pinning or scrub. Trigger after layout stabilizes and clean up on route unmount.

### C. Hover, active and focus states

| Target | Hover (fine pointer only) | Timing | Keyboard / touch |
|---|---|---|---|
| Nav links | White → lime; no positional shift | 180ms ease-out | Visible lime focus outline; tap navigates |
| Email | Underline remains lime; briefly compress toward left to ~90%, then returns on leave; optional text becomes lime | 220ms ease-out | Focus underline full + visible focus ring; mailto works |
| Circle CTA | Scale 1 → 1.045; preserve lime fill, dark text | 240ms cubic-bezier(.22,1,.36,1) | Focus ring offset 5px; press scale .97 for 100ms |
| Bottom links | Text turns lime; arrow translates +3px x / −3px y | 200ms ease-out | Same visible focus indication; native link action |

- No magnetic CTA by default: it would alter reference alignment and is unverified. If the current site already has an approved magnetic component, cap the travel at 6px and ensure the hit area and focus position stay stationary; otherwise do not add it.
- Hover only inside `@media (hover:hover) and (pointer:fine)`. Touch must not require a second tap. Use native anchor semantics and avoid intercepting middle-click or modifier-click.
- Prefer transforms/opacity for motion. Do not transition layout width, height, margins, or page scrolling. Never use `transition:all`.
- Under `prefers-reduced-motion:reduce`, remove translation, scaling, animated route effects and smooth scrolling. Keep color and focus feedback without perceptible delays.

## 09 — Interaction and route mapping

| Item | Required destination / action |
|---|---|
| Logo | Existing home route |
| Dispatch | Existing truck-dispatch route |
| Finance | Existing finance-accounting route |
| Technology | Existing technology-services route |
| Results | Existing Results page or anchor, as implemented in the website |
| Contact | Current contact route |
| Email | `mailto:hello@vordec.com` |
| Start a Project | Existing separate project-form route; create `/start-a-project` if absent (creation explicitly in scope) |
| LinkedIn ↗ | Actual configured company LinkedIn URL |
| Services ↗ | Existing services overview route or section anchor |

Inspect the router and existing company links before changing destinations. Do not fabricate a LinkedIn URL, a backend, or an email delivery mechanism. If the project-form route is absent, create it as specified in Sections 13–21. If the social URL or submission integration is absent, flag the corresponding configuration blocker; do not pretend it works or use `href="#"` as a completed solution. The CTA must navigate to the project form rather than open a contact modal, submit a form, or start a phone call. Preserve existing route transitions if they do not obscure content, otherwise use normal navigation. External links follow existing policy; use `rel="noopener noreferrer"` with `target="_blank"` when applicable. Verify the displayed email and mailbox ownership with project configuration before production; the address is transcribed from the screenshot, not independently verified.

## 10 — Accessibility, implementation and performance

- One H1, one main landmark, meaningful nav labels, page title `Contact | Vordec` (match existing brand metadata conventions), and `aria-current="page"` for Contact. Existing skip-link behavior remains available.
- Accessible logo name, descriptive native links, decorative square/arrows `aria-hidden="true"`, keyboard-accessible mobile menu with expanded state and correct focus handling.
- Focus order: header → email → project CTA → LinkedIn → Services; no positive tabindex. Visible high-contrast focus states, never remove outlines without a replacement.
- Minimum WCAG AA contrast (4.5:1 normal text, 3:1 large text and UI indicators). Test actual tokens, including hover/focus. At 200% zoom, text reflows without losing content or actions.
- Use HTML text and CSS shapes, not new raster hero imagery. The reference contains no photography. Reuse the existing logo and fonts. No third-party image or font request unless already approved by the project.
- Progressive enhancement: all content visible by default; only hide inner animation layers after animation system successfully initializes. On failure or cleanup, restore styles. Avoid hydration mismatch.
- On GSAP implementations, scope timeline and triggers to the page, use `gsap.context()` or project equivalent, and revert/kill them on route unmount. No orphan global listeners, no duplicate timelines on breakpoint changes, and no unbounded RAF loop.
- Aim for stable initial geometry (CLS <=0.1), LCP <=2.5s and INP <=200ms under representative conditions. These are testing targets, not measured results. Keep font loading efficient and avoid needless dependencies.

## 11 — Verification checklist (mandatory)

Use the screenshot as the desktop visual baseline. Capture the implemented route at 1672 × 941 CSS pixels (DPR 1, no browser chrome, after font load and entry animation). Compare by overlay at 50% opacity. If the comparison fails, correct spacing/font fit rather than adding decoration. A visual comparison is a required implementation step, not something already performed by this specification.

### Reference viewport acceptance

- [ ] Near-black canvas, no additional panels, photos, gradients, borders or footer blocks.
- [ ] Logo and nav visible bounds within ~8px of screenshot coordinates.
- [ ] Eyebrow position within ~10px; square remains lime and small.
- [ ] H1 has exact two rows; first-line and second-line visible edges within ~12px; visible cap height within ~6px; row gap within ~5px. SMART alone lime. No excessive text compression or font substitution that changes the silhouette.
- [ ] Headline does not fill the entire width. Right-side negative space preserved.
- [ ] Description wraps into the reference-like three lines, email stays on one line, and underline is visibly lime and text-width.
- [ ] Description/email/circle positions within ~12px of reference; CTA diameter within ~6px and mathematically circular.
- [ ] Bottom links within ~12px of reference, same content alignment, all visible on first screen.
- [ ] No horizontal scroll; no content collision; no accidental second header or footer.

### Responsive and interaction acceptance

- [ ] Test at 1920×1080, 1440×900, 1366×768, 1366×650, 1024×768, 768×1024, 430×932, 390×844, 375×667 and 320×568.
- [ ] Test final layout with local fonts loaded, fallback fonts, 200% zoom and large text. No hidden or clipped critical content.
- [ ] Mobile menu, mailto, CTA navigation, service routes and configured LinkedIn work. Verify every link rather than assuming route names.
- [ ] Tab and Shift+Tab reach all actions; focus is visible. Enter activates links; touch works on first tap.
- [ ] Animation completes, masks do not cut final glyphs, hover does not cause layout shifts; reduced motion, back/forward and route re-entry work without stuck hidden elements.
- [ ] No console errors, unresolved assets, duplicated listeners, or hydration warnings. Run existing lint/build/test commands.
- [ ] Only contact-scoped files and necessary route integration changed; other pages and existing brand assets unchanged.

## 12 — Cursor execution order

1. Inspect existing route tree, layout shell, header/footer, brand tokens, font files, project form route and link configuration. Record actual paths; do not assume a framework or modify unrelated services.
2. Implement semantic contact composition, contact-local styles and reference copy. Start with desktop static state at 1672×941.
3. Calibrate headline font, width, cap height, and all measured anchors using a rendered screenshot overlay. Adjust only as necessary to match the reference.
4. Add responsive adaptations, route wiring and keyboard/focus behavior. Check every target viewport.
5. Add the contact hero motion contract using existing dependencies; ensure the static final frame remains identical to step 3. Implement the dedicated project wizard using Sections 13–21 before final verification.
6. Run the mandatory checklist, build and browser checks. Report changed files, screenshot comparison outcome, actual routes used, any unavailable font or unconfigured link, and any deviations from the visual contract. Do not report pass for a test not performed.

**Contact hero directive:** Preserve the supplied black-and-lime composition, extreme headline scale and negative space. The circular CTA must lead to the separate wizard specified below. Both sections of the specification are binding; do not reinterpret the contact hero as a standard contact page.

## 13 — Start a Project: reference inspection and scope (binding extension)

**This extension is mandatory.** The earlier contact hero contract remains intact. The circular `Start a Project` link navigates to the project's existing dedicated enquiry route, or creates `/start-a-project` when absent. On that route render the three-step enquiry wizard immediately, without an extra introduction, service landing page, popup, interstitial or duplicate contact hero. Use the existing Vordec header and route shell. Keep all wizard UI out of `/contact`.

Reference files supplied by the user:

- `image(1).webp` — service selection, dark rounded chips, bottom-left back and bottom-right continue.
- `image(2).webp` — budget selection, centered heading, currency caption, five budget chips and bottom-left back; no visible Continue.
- `image(3).webp` — details form, centered two-line heading, two-column four-field grid, full-width description and back/submit buttons; small View Our Work link above.

All three images are 1920 × 1080 raster screenshots including browser chrome and OS taskbar. The approximate content viewport is 1906 × 952, after excluding ~89px top browser chrome, ~40px bottom taskbar and ~14px right scrollbar. Screens are at different scroll offsets; do not treat their viewport y positions as document positions. The browser UI, scrollbar, pointer ring, activation watermark, and GreenTech logo/header colors/content are not design assets. Never replicate them. Layout geometry is derived from the images; Vordec theme, service copy, transitions, breakpoints, validation and route behavior are the prescribed adaptation.

### Reference geometry (approximate raster pixels, viewport-relative)

| Element | Step 1 | Step 2 | Step 3 |
|---|---|---|---|
| Outer panel | x 82; y 200; w 1742; h 715 | same | x 82; y 98; w 1742; extends below viewport |
| Panel radius | ~26px | ~26px | ~26px |
| Heading ink | centered; y 418–469; width ~1420 | centered; y 442–486; width ~835 | centered; y 315–413; width ~420 |
| Option/input group | centered; y 525–704; chip cluster ~880 wide | centered; y 642–680; ~500 wide | centered; x 708; y 469; width ~490 |
| Currency caption | — | centered; y 570; ~14px type | — |
| Individual chip | ~37px high; widths driven by label | ~37px high | — |
| Input geometry | — | — | ~238 × 65px each; gap 14px; radius 16px |
| Textarea | — | — | ~490 × 160px; radius 16px |
| Bottom actions | x 114 and ~1605; y 822; h 60 | x 114; y 822; h 60 | aligned with form edges; y 844; h 59 |

The figures above are visual estimates from the raster, not inspected DOM/CSS. Scale by viewport width where appropriate; judge the final composition, not literal chrome offsets. Step 1 and 2 use the same panel shell, center axis, min-height and back-button location. The reference's 16 service chips belong to GreenTech; Vordec must not copy those categories or artificially add chips to fill the rows.

## 14 — Wizard visual system and layout

### Local tokens (do not change global theme)

```css
.project-page {
  --project-bg: #060606;
  --project-panel: #141414;
  --project-text: #fafafa;
  --project-muted: #b5b5b5;
  --project-chip: #292929;
  --project-field: #242424;
  --project-border: #414141;
  --project-lime: #c5f92e;
  --project-on-lime: #080808;
  --project-error: #ff9292;
  --project-gutter: clamp(20px, 4.3vw, 90px);
  --project-radius: clamp(18px, 1.35vw, 28px);
}
```

Use approved global Vordec tokens instead when equivalent. The slightly lighter charcoal panel is deliberate: it preserves the reference's panel/background separation without importing the blue/gray theme. No teal, gradients, glows, glass, stock images, illustrative icons or drop shadows. A subtle 1px border is allowed only if needed for separation. Use existing Vordec body font in a medium weight for wizard headings (NOT the giant condensed contact display face). Keep all controls neutral until hovered/selected. Lime highlights selected choices and the primary submit action. Never make the whole panel lime.

### Desktop shell

- Existing Vordec header, flat black, logo left and existing nav right. No floating GreenTech navigation pill. Header remains stable during step changes; no remount or repeated page entrance.
- Page background near black. Panel width `calc(100% - 2 * var(--project-gutter))`, centered, no artificial max-width below 1740px. At 1920 target ~1755px wide; at 1440 target ~1316px. Panel starts after header and 64–96px of breathing space at wide desktop; adapt for short viewports. Do not encode the reference's captured scroll offset as a fixed top margin.
- Step 1/2 panel min-height: `clamp(540px, 75svh, 780px)` with natural expansion; at 1920×952 aim ~715px. Use 32–36px inner horizontal and bottom padding at reference scale. Center content block horizontally and vertically inside main available area, excluding reserved actions; allow the heading/choices group to sit slightly below visual center (as reference). No absolute pixel placement of heading or field labels. Back/Continue occupy an independent bottom action row, not inside the central chip cluster. Do not put the whole content at the top-left.
- Step 3 may grow to fit form; `min-height` same floor but no fixed height; vertical padding ~64–96px, bottom padding >=48px. Center entire form horizontally. Actions move into form width (not panel corners). On short screens, use normal vertical document scrolling. Never lock root overflow or trap scroll.
- No extra progress bars, sidebars, numeric step badges, decorative copy, dividers, promotional panels, or modal close button. Step numbers may be included in screen-reader announcements only. No wizard-specific footer inside the panel.

### Typography / controls

| Role | Wide desktop | Small screens |
|---|---|---|
| Wizard question | 46–52px, line-height 1.10, weight 500–600, tracking −.035em | 29–36px, line-height 1.14 |
| Form title | 48–52px, line-height 1.10 | 31–36px |
| Form eyebrow | 18–19px, muted | 15–16px |
| Currency caption | 14–15px, muted | 13–14px |
| Chips | 15–16px, medium, 38–44px visual height, 14–18px horizontal padding | 14–15px, >=44px touch area |
| Action label | 15–16px uppercase, medium, tracking .035em | 13–14px |
| Inputs | 16px min; labels 15–16px; 64–66px min-height | 16px; 60–64px min-height |

All chips and action buttons fully rounded (`border-radius:999px`). Chip gaps 8–12px horizontal / 8–10px vertical. Buttons are label + inset circular arrow (not an external arrow). Back arrow circle on left, Continue/Submit on right. Wide button height ~60px, arrow circle ~48px, 5–6px inset, label gap 12px, horizontal padding ~16–22px; width content-driven (~160–180px). Use a simple 18–20px stroke arrow icon, with `aria-hidden`. Default Back/Continue dark surface; Continue active and Submit use lime as primary; Back arrow circle uses slightly lighter charcoal. Submit arrow circle dark with lime arrow for contrast. Disabled controls visibly subdued, not merely transparent. No global `button` overrides.

## 15 — Step 01: service selection (mandatory first view)

Exact heading: **What can we help you build? Choose the service your project needs.**

The reference has a wide, centered heading above a compact chip cluster. At reference width allow single-line heading when it fits (max-width ~1450px); at narrower widths wrap naturally with balanced lines. Keep ~54–64px heading-to-chip gap on wide desktop, ~28–36px mobile. Options are a centered flex-wrap group, intrinsic pill widths; do not stretch into cards, a full-width dropdown, a list of checkboxes, or huge service tiles. With three choices, a single centered row is correct; do not invent extra services just to reproduce four rows.

| Stable value | Exact visible label |
|---|---|
| `truck-dispatch` | Truck Dispatch |
| `finance-accounting` | Finance & Accounting |
| `technology-services` | Technology Services |

- User's explicit requirement overrides the reference's potential multi-select behavior: **one service selection automatically advances to Step 2**. No checkbox-based multi-select, no redundant confirmation step. No flight booking, travel, aviation, standalone hosting, or unrelated GreenTech services.
- Use native buttons or accessible single-choice controls with activation via click, tap, Enter or Space. Selection turns lime with dark text immediately, then triggers the forward transition. One activation = one transition. Hover alone never selects or advances.
- Keep `GO BACK` at lower-left; from Step 1 it navigates to `/contact` (actual canonical path). Keep reference `CONTINUE` at lower-right as alternate navigation for a previously selected service (e.g. after returning from Step 2); disabled if none. The initial selection itself advances automatically; Continue is never required. If user picks the same selected chip again, advance directly as well.
- When returning from Step 2, show the previously selected pill in lime. Changing service clears the previous budget (and any stale service-specific dependent values), keeps previously typed contact details, then opens budget. Re-selecting the same service retains the budget until changed.

## 16 — Step 02: budget selection

Exact heading: **What budget range are you considering?**

Exact secondary line: `Budget currency: EUR` (reference assumption, not a confirmed Vordec pricing policy). Keep the five source tiers initially and make currency and ranges a single configuration object. Do not perform exchange-rate conversion or assume different pricing for service divisions. If the project's existing approved budget currency differs, use that configured currency and its approved ranges consistently in labels, accessibility text, state and payload. Do not silently relabel EUR values USD. The ranges are nonbinding enquiry estimates, not quotes; no payment or checkout.

| Visible pill | Stable value | EUR boundaries (for config) |
|---|---|---|
| €1k–5k | `1k-5k` | 1000 to under 5000 |
| €5k–10k | `5k-10k` | 5000 to under 10000 |
| €10k–25k | `10k-25k` | 10000 to under 25000 |
| €25k–50k | `25k-50k` | 25000 to under 50000 |
| €50k+ | `50k-plus` | 50000 and above |

Reference does not offer an under-€1k / unsure option. Preserve the supplied five options by default; flag this pricing coverage limitation for owner review before launch, especially for recurring dispatch/accounting enquiries. Do not invent mandatory billing periods or service packages. If the owner approves a no-budget/other option, add it through configuration only.

- Center heading on panel axis; ~64–76px below heading to currency caption, then ~54–60px to chips at reference width; reduce spacing proportionally at smaller widths. On desktop chips one centered row (wrap only if needed); no input slider or pricing cards.
- Selecting **any** budget immediately highlights lime and automatically opens Step 3. No Continue button in Step 2 (consistent with the screenshot). Retain lower-left Back action; returns to Step 1 with service highlighted and no form submission.
- Re-entering Step 2 shows selected budget if still valid. Clicking it again advances. Selecting another budget replaces only budget; keep existing details. Budget cannot be selected before service (guard invalid state).

## 17 — Step 03: contact details form

Match the third reference's centered narrow form, not a conventional wide CRM form. Header within panel, in order:

1. Optional `VIEW OUR WORK →` small right-aligned text link above the form (aligned to form's right edge, as the screenshot). Render only when an actual Results/work destination exists. It is not a primary action and must not submit the form; if leaving, preserve draft for current session navigation or warn on unsaved changes.
2. Centered muted eyebrow `Start a project`.
3. Centered heading (two lines at wide desktop): `Share a few details` / `about your project.`
4. Form fields (no separate service/budget repeat cards; the selections travel in the state/payload).

Form max-width `490px` at 1920 (may use `clamp(420px,25.5vw,510px)` within available space); screenshot inputs form two equal columns of ~238px, 14px gap. Heading bottom to form top ~44–52px; eyebrow to heading ~20–24px. `VIEW OUR WORK` to eyebrow ~48–58px when present. Inputs charcoal fill, no default bright outline, 16px rounded corners, padding 22–24px horizontal and ~14–18px vertical. Field text always white. Use real associated labels rendered inside field wrappers (reference appearance); labels remain visible on typing, optionally move into a small upper label position. Do not implement placeholder-only labels. Empty-state field label is visually centered or slightly upper-left as reference. No browser default white input backgrounds, huge icons or decorative borders.

| Row | Field | Type / constraints |
|---|---|---|
| 1 left | Full Name | `text`, required, autocomplete `name`, max 120 |
| 1 right | Email | `email`, required, autocomplete `email`, max 254 |
| 2 left | Company | `text`, optional, autocomplete `organization`, max 160 |
| 2 right | Phone | `tel`, optional, autocomplete `tel`, max 40; allow international numbers, +, spaces, parentheses |
| 3 full | Description | `textarea`, required, max 3000; min-height 160px; vertical resize only |

Required/optional choices above are implementation defaults, not visible in reference. Indicate required fields accessibly and show concise inline errors only when needed. Do not add fields for address, country, website, timeline, attachments, passwords, booking or payment. Trim whitespace for validation; do not strip legitimate international names or force a country-specific phone regex. Preserve entered values on invalid submission and on back/forward through steps. Ensure layout grows for validation text; no clipped error or overlap.

- Form action row `margin-top:56px` at reference, ~28–36px mobile. Left `GO BACK` returns to budget; right lime `SUBMIT` sends enquiry. No form reset on step changes. Use real `<form>` and `type=submit`, with back button `type=button`. Enter in a textarea inserts newline, not submission. Avoid auto-submission on entry.
- During sending disable only conflicting actions, show `SENDING…` in same button geometry and an accessible busy state. No duplicate requests on repeated click, Enter, or delayed response. On error, restore submit, keep all values, show concise error/retry. On confirmed server success only, replace form body with centered minimal `Thank you. Your enquiry has been received.` and a `Back to Contact` link. This is a completion state, not a fourth required input step. Clear draft after confirmed success. Do not promise a response time unless configured.

## 18 — Interaction state, routing and actual submission

```text
/contact → click Start a Project → /start-a-project (step=service)
  → activate service pill → step=budget
  → activate budget pill → step=details
  → valid details + Submit → submitting → confirmed success
                         ↘ failed → details + retained draft + retry

Back: details → budget → service → /contact
```

One route with internal step state; do not create unrelated pages or use three full-page reloads. Prefer existing router and an internal reducer/state machine. Example state contract (adapt types to project):

```ts
type Service = 'truck-dispatch' | 'finance-accounting' | 'technology-services';
type Step = 'service' | 'budget' | 'details' | 'success';
type Draft = {
  service: Service | null;
  budgetId: string | null;
  budgetCurrency: string;
  fullName: string;
  email: string;
  company: string;
  phone: string;
  description: string;
};
```

- Keep wizard state above individual step components, so transitions cannot discard draft. Use a route-scoped in-memory store or existing session draft mechanism; do not introduce persistent localStorage for contact PII. Never put name/email/phone/description into URL, analytics, browser history state or console. Keep URL stable while advancing. If project uses history entries for steps, store only a non-sensitive step indicator, validate prerequisites, handle popstate without duplicating history, and ensure browser Back goes to previous logical step. Otherwise browser Back follows normal route history; visible GO BACK always navigates previous wizard step. Do not trap browser history. On hard refresh without draft, start at service; direct route load works.
- Guard service/budget against configuration allowlists; if details is requested without valid service or budget, redirect internal state to earliest incomplete step. Prevent stale selections and impossible transitions. During motion, accept only one activation; release transition lock on animation end or cancellation with bounded fallback. Reduced-motion mode must not get stuck waiting for animation events.
- Use current contact API/server action or approved CRM/mail integration; inspect actual project. Submit payload with `service`, `budgetId`, `budgetCurrency`, `fullName`, `email`, `company`, `phone`, `description`; include stable configuration values, not just display text. Validate server-side, limit lengths and payload size, sanitize/render text safely, use project's CSRF/rate-limit/spam protections and appropriate privacy handling. Do not expose secrets in client code. No third-party tracking with PII.
- If no backend exists, mark integration blocked and implement only a clearly labeled development state or wire a real approved server endpoint as part of scope when credentials/configuration are provided. **Never** fake successful delivery, rely on console logging, mailto as submission, or invent an API/recipient. Do not hard-code email delivery to the transcribed contact address without verifying project configuration. Reuse existing privacy policy link/notice if required; do not fabricate legal copy or marketing consent. If required by actual policy, include a minimal notice in form below description; avoid extra opt-ins by default.

## 19 — Wizard animation, hover and scroll specification

These are design prescriptions, not measured original GreenTech timings. All steps must settle to the static geometry above. Use existing GSAP if available, otherwise CSS/WAAPI; no extra motion library. No scroll-triggered step changes, no parallax, no scroll pinning, no scroll-jacking, no cursor follower copied from the screenshot.

### Route entry

- On lime contact CTA hover preserve original hero motion contract. On click navigate normally, optionally use existing approved route transition (max ~350ms, no blank screen). On wizard mount panel fades `0→1`, y `12→0` over 350ms (`power2.out`); heading starts ~70ms later, inner reveal y `24→0`, opacity `0→1`, duration 420ms; options stagger by 35ms with y `8→0`, opacity `0→1`, duration 230ms. Bottom actions fade up over 250ms with delay ~180ms. Header stays fixed in place if persisted. Entire initial sequence settles within ~700ms.

### Forward/back transitions (critical)

| Phase | Forward | Backward | Duration / easing |
|---|---|---|---|
| Selection feedback | selected pill turns lime, pressed scale .97→1 | same | 100–140ms, ease-out |
| Outgoing step content | x 0→−24px, opacity 1→0 | x 0→+24px, opacity 1→0 | 160ms, ease-in |
| Swap state | replace only inner step; old content inaccessible/unmounted | same | after exit |
| Incoming heading | x +24→0, opacity 0→1 | x −24→0, opacity 0→1 | 280ms, cubic-bezier(.22,1,.36,1) |
| Incoming chips/fields | x +12→0, opacity 0→1, 25–35ms stagger | x −12→0, same | 220ms, ease-out |
| Bottom actions | fade between valid action sets, no slide across screen | same | 160–200ms |

Service/budget activation should start the exit immediately after ~80–100ms of visible selection feedback; next step usable within ~500ms. The panel itself must not move sideways or crossfade to another full-screen panel. Keep Step 1/2 shell, heading center line and bottom back anchor stable. Step 3 can grow via natural layout; never clip fields or animate fixed container heights. When advancing from a scrolled mobile view, restore wizard heading visibility only if needed, using normal focus/scroll or bounded existing scroll helper; no automatic scroll on every chip hover or keystroke. Focus new step heading (`tabindex=-1`) once mounted, and use a polite status announcement like `Step 2 of 3: Budget`; on back focus previously selected choice if possible without obscuring heading. Outgoing content must not remain focusable. Focus scroll must account for sticky header with scroll margin. Reduced motion: immediate state change and focus, no translates/stagger/smooth scroll. On unmount cancel timers, animations and locks; no hidden-state leak on rerender.

### Pointer and control states

- Chips: default charcoal/white; hover on fine pointers use lime border and slightly lighter charcoal fill (180ms); selected lime/dark text; active scale .97 (100ms). Reserve border space so no layout shift. Focus-visible outline 2px lime, offset 3px. Selected lime focus uses contrasting outer ring. Touch selection first tap; no hover dependency or cursor ring.
- Back/Continue/Submit: hover arrow circle shifts 2–3px toward direction (transform only), label remains stationary; primary lime may shift to slightly lighter lime; Back text becomes lime. 200ms ease-out. Press scale .98. Hit area stationary. Disabled Continue cannot be activated. Reduced motion removes translate/scale.
- Inputs: hover surface lightens slightly; focus outline lime 1–2px, no shadow/glow; invalid state uses error border plus text; labels remain legible. 150–180ms color transition. No animated shrinking that moves surrounding layout or causes caret jumps. Autofill must preserve contrast; no focus stealing.
- View Our Work: subtle arrow move +3px and lime text on hover, visible focus. Use real link if configured.

## 20 — Responsive wizard and accessibility

| Width | Panel gutter / padding | Content arrangement |
|---|---|---|
| >=1440px | 4.3vw / 32–36px | centered one-line questions if fit; same lower action anchors; 2-column form |
| 1024–1439px | 40–60px / 28px | centered questions wrap naturally; chips wrap if needed; form 2 columns |
| 768–1023px | 28–36px / 24px | question ~36–42px; chips centered; form 2 columns if available width >=420px |
| 375–767px | 16–24px / 20px | question 29–36px; pill wrap centered; 1-column form below 560px; actions inside panel |
| 320–374px | 12–16px / 16px | question 26–30px; chips wrap; 1-column fields; actions wrap/stack only if needed |

- Mobile header retains existing logo/menu. Wizard panel begins ~32–48px after header, radius ~18–20px. Step 1/2 min-height `min(620px, 72svh)` with natural expansion; use heading and chip cluster centered, generous ~40–56px vertical breathing space, ~28–36px heading gap; no excessively empty screen. Budget caption spacing ~28–36px both sides. Bottom row follows content with ≥36px clearance. Keep Back accessible on all steps, including keyboard open. Step 3 form width 100%, single columns below 560px; field height 60px, textarea min-height 144px. Form action row may use two compact pills side by side or stack when 320px/zoom demands; do not clip or hide Submit.
- Test short screens and mobile keyboard: document scroll and visual viewport can shrink; no fixed footer actions, no forced body lock or `height:100vh`. Safe-area padding as applicable. No horizontal scroll or overflow hidden that clips focus. At 200% zoom all fields and actions reachable.
- One H1 for the wizard route (current question); main landmark and existing skip link. Native buttons with accessible names, aria-pressed reflecting selected state where appropriate, grouped choices with accessible label, labels linked to form inputs, `aria-invalid` + described error IDs, live region for errors/sending/success. Minimum 44×44 touch targets (visual reference chips ~37px can use extra spacing/hit area; no overlaps), WCAG AA contrast on all states. Focus order follows DOM: header → heading/choices → Back/Continue or form → Back/Submit; no positive tabindex. On validation fail focus first invalid field and expose its message. No hover-only functions.

## 21 — Wizard acceptance tests and implementation order

### Mandatory functional tests

- [ ] Contact page remains visually unchanged; circle navigates to real project route. Direct navigation loads Step 1, no modal or duplicate hero. Shared header correct.
- [ ] Exactly three approved services; click each individually and confirm immediate automatic budget step, one transition per click. Keyboard and touch equivalent. No flight/travel/standalone hosting options.
- [ ] Step 1 Back returns to contact. Step 1 Continue disabled without selection; enabled on return with selection. Step 2 Back restores selected service. Changing service clears budget. Selecting same service preserves budget.
- [ ] Exactly configured five reference budget tiers by default, currency caption and payload match. Select each and confirm immediate details view. No redundant Continue on Step 2. Step 3 Back restores budget selection and typed details. Rapid repeated clicks do not skip steps or double-submit.
- [ ] Step 3 has only five reference fields, correct two-column layout desktop, single-column mobile, back/submit in proper order. Required fields, invalid emails, optional phone/company, server validation, international text and field errors tested. Values preserved after failed validation/network failure.
- [ ] Actual successful server response yields success state exactly once; errors never show false success. Verify recipient/CRM, payload values, anti-spam and privacy integration. If endpoint unavailable, report blocker and do not mark end-to-end test passed.
- [ ] Browser Back behavior documented and verified, hard refresh safe, no PII in URL/logs/history, draft reset only on successful submission or deliberate exit/reset. No hidden active buttons, no trapped focus, no duplicate listeners.

### Mandatory visual and motion tests

- [ ] Capture service/budget/details screenshots at 1920×952 CSS px (content viewport), also 1672×941, 1440×900 and 1366×768. Compare panel bounds, center axis, heading size, chip/control geometry and form widths with supplied screenshots excluding browser chrome. Target ±12px at reference scale for panel x/width, ±8px for chip/input heights and gaps; step content width may intentionally differ due to Vordec copy. Do not compare theme colors to GreenTech; verify against Vordec tokens instead.
- [ ] Step 1/2 panel stable; back button remains lower-left; Continue only Step 1; budget row centered; Step 3 heading/form centered and action row aligned to field edges. No unapproved additions. Reference form width ~490px at 1920. Step 3 work link only if configured.
- [ ] Test 1024×768, 768×1024, 430×932, 390×844, 375×667, 320×568, 200% zoom, touch and mobile keyboard. No overlapping pills, clipped text, focus rings or unreachable controls.
- [ ] Test hover, forward/back transitions, reduced motion, keyboard Enter/Space/Tab, route re-entry, aborted navigation and rapid clicks. No layout jumps, clipped glyphs, horizontal scroll or animation lock. Verify all final static states with animation disabled.
- [ ] No unrelated global design changes. Existing lint/build/tests pass; report actual checks and any differences, not assumed results.

### Cursor execution order for wizard (after contact static layout is verified)

1. Inspect existing project route, shared header, fonts/tokens, API/server action and privacy/Results links. Reuse components where they meet the contract. Create the dedicated route if absent (explicitly in scope). Keep original contact composition and navigation.
2. Implement static shell and all three step states first, including responsive rules. Match supplied geometry while using only Vordec theme/copy; verify screenshots before adding motion.
3. Implement state machine, immediate service/budget activation, alternate Continue, Go Back, keyboard focus and guarded routing. Test state preservation and invalid paths.
4. Connect real enquiry submission, validation, pending/error/success states. If configuration/credentials missing, report this instead of simulating success.
5. Implement animations and hover/focus behaviors, using existing dependencies; test reduced motion and rapid interaction.
6. Run both contact hero and wizard acceptance checklists. Deliver changed-file list, actual route, screenshots for each step desktop/mobile, integration status, actual test results and any unresolved currency or submission-policy decisions.

**Final binding directive:** Keep the original black-and-lime contact hero exactly as specified, then provide the separate reference-inspired three-step wizard: service → automatic budget → automatic details form → actual enquiry submission. Do not reduce it to a single generic contact form, add unapproved services, copy GreenTech branding, insert an extra introductory step, or require a second click to advance after selecting a service/budget. Reference geometry plus Vordec visual identity plus working state transitions are all mandatory. This document is a design/implementation contract, not evidence of completed code or a verified live backend.
