# VORDECH — Insights: strict design and motion specification

**Reference:** https://decocode.cz/insights/  
**Audit date:** 3 December 2026  
**Target routes:** `/insights` + seven `/insights/[slug]` article routes  
**Revision:** 2 — complete sample images, full blog copy and mandatory pattern coverage  
**Deliverable:** strict frontend implementation contract with seven complete sample blogs and seven deterministic image sources. The companion `VORDECH-INSIGHTS-SAMPLE-PACK.zip` includes the downloaded images, individual blog files and importable JSON. This deliverable is a specification and content pack, not a built frontend.  
**Status:** desktop reference inspected interactively; layout and motion rules inspected through the loaded stylesheet and computed styles. VORDECH adaptations below are explicit design decisions.

## 1. Binding instruction

Build the VORDECH Insights page with the reference's composition, section order, scale, asymmetric article grid, scroll-linked accents and interaction vocabulary. Apply VORDECH's approved navy/paper/lime palette and Fraunces/system-sans/IBM Plex Mono typography. Treat this as a fidelity task, not permission to design another blog page.

The result must read as the same page structure immediately: three enormous stacked hero lines with an indented middle line; a sparse introduction at the lower right; a four-part strip; a light featured editorial section; a dark, staggered six-card reading index; a light manifesto; a full-width lime closing band; and a dark editorial footer.

### Order of authority

1. This request and the explicit VORDECH adaptations in this file.
2. VORDECH's approved brand identity and font families, resolved from its current `VORDECH_STRICT_DESIGN.md`.
3. Audited reference geometry and motion below.
4. Existing application conventions for routing, content, accessibility and components.

The earlier cobalt/Sora/Manrope concept is superseded by the approved VORDECH brief. Do not introduce it here. Do not let the homepage's centered, smaller headline, rounded service cards, pinned story scenes or pill navigation accidentally dictate this page's composition.

**Meaning of fidelity:** retain spatial hierarchy, section proportions, line counts, card placement and animation behavior. VORDECH colors, fonts, images, logo and copy intentionally differ. Different font outlines and content cannot produce literally identical pixels; exact visual parity must be assessed against these declared substitutions. Do not claim a completed pixel match from this document alone.

### Scope and integration

- Implement the Insights index, its seven complete article destinations and the shared-component variants they need. Use `.v-insights` as the page scope and `vi-` for its classes and tokens.
- Reuse existing VORDECH logo files, routing, navigation data and contact destinations. Add a reference-shaped Insights variant of the header/footer; keep changes scoped to the `/insights` route family.
- The Insights header uses the reference's flat full-width bar. The Insights footer uses its dark editorial layout. Use these variants on `/insights` and its seven article routes; other site routes retain their existing variants.
- Use the seven supplied sample records and full bodies as the default content. Build them immediately; do not stop to request blog text, images or extra content approval. Preserve existing published CMS records without overwriting them; put these samples in the project's seed/preview collection when such a collection already exists.
- The Insights INDEX must contain only the audited sections. No search box, category-filter pills, author avatar grid, newsletter form, pagination, carousel, pricing, testimonials or extra promotional sections. The article-detail template in Section 14 is a separate, explicit VORDECH extension.
- No rounded article cards, glass effects, soft shadows, gradient headlines, floating blobs, custom cursor, perpetual glitch, card tilt, spring bounce or generic upward reveal on every element.
- Do not reproduce DECO CODE's logo, author identity, work screenshots, performance claims, location, legal links or award ribbon as VORDECH's.

### Mandatory pattern coverage — no substitutions

Every row below is required for the sample build. The detailed values in Sections 3–9 remain binding. A builder must not treat the content pack as permission to switch to a generic blog template.

| ID | Pattern to retain | Pass condition |
| --- | --- | --- |
| P01 | Flat editorial navigation | Correct 90/76px bar, hairline, current-page treatment, specified sticky-height condition and functional mobile menu |
| P02 | Oversized typographic hero | IDEAS / WORTH / SHARING in three controlled lines, approved serif metrics, middle line indented |
| P03 | Hero entrance | Only the middle line offsets horizontally; 200ms delay + 660ms easing; no all-word scramble |
| P04 | Hero lower layout | Right-aligned pitch, left department rail, square outline action and deliberate open space |
| P05 | Hero ornaments | Clipped circle, fine rule and their exact scroll-linked drift; mobile rule relocation |
| P06 | Four-part strip | All four labels and dividers; 4/2/1-column responsive sequence |
| P07 | Section captions | Mono caption rails, muted secondary copy, base hairline and reversible accent-rule drawing |
| P08 | Featured split | Paper background, oversized three-line copy, asymmetric media split and under-image caption |
| P09 | Feature media | Supplied photo; 757/409 desktop and 4/5 phone frame; narrow 14% edge mask and single hover burst |
| P10 | Reading heading | Oversized two-line heading on navy; second line accent and entry glitch |
| P11 | Staggered index | Six records only, ordered 7/5/5/7/7/5 spans and 0/90/0/70/0/90px top margins |
| P12 | Card image geometry | Exact large/small ratios, minimum height, frame, scrim, kicker, corner arrow and inset title |
| P13 | Fitted title plates | A separately fitted navy rectangle for every title line; stepped silhouette with real text |
| P14 | Card supporting content | Department name and category below image, thin rule and short separate summary |
| P15 | Card interaction | 450ms sliced image glitch, 60ms reversed second layer, title underline and 2px arrow shift |
| P16 | Buttons and links | Square 50px-minimum buttons, 2px lift, 200ms easing, clear focus; exact meaningful destinations |
| P17 | Image entry | 200ms loaded-image fade once; no repeating whole-card fade-up |
| P18 | Statement composition | Paper plane, 1/3 split, three-bar motif, oversized three-line heading and supporting paragraph |
| P19 | Statement movement | Plain-text opacity .72→1 and short accent glitches; no per-word typing |
| P20 | Closing band | Full-width lime plane, two-line title, side paragraph and contact action |
| P21 | Closing movement | Reversible right-origin cover retraction and plus-sign scroll drift; all text remains readable |
| P22 | Editorial footer | Navy rail, wordmark/claim, four link groups, information strip, legal row and static fine ornament |
| P23 | Responsive rearrangement | Exact 851px/621px boundaries; single-column index below851px; no tablet masonry or swipe rail |
| P24 | Input parity | One primary link per card, visible keyboard focus, touch activation and Escape-close menu |
| P25 | Reduced motion and failure states | Stable final composition, readable content without JS, no hidden pictures after failure |
| P26 | Navigation behavior | Native scroll, correct anchor offsets, browser history restoration; view transitions only when supported |
| P27 | Full sample content | One feature + six distinct cards, seven local photos, seven actual article bodies and seven working routes |

The permitted identity substitutions are VORDECH colors, approved fonts, logo, navigation destinations, these sample photos and original article copy. The source logo morph, award ribbon, language controls and theme controls are excluded when VORDECH has no corresponding approved, working feature. This is an explicit adaptation, not an omission to be filled with fake controls. Source JS reconstruction and unsupported-browser fallbacks must retain the limits documented in Section 2.

## 2. Audit evidence and limits

| Evidence | Established facts |
| --- | --- |
| Live browser at 1363 × 936 CSS px, DPR 1 | Full page inspected; screenshots of hero, feature, cards, statement, CTA and upper footer; native anchor navigation, card hover and scroll-back behavior checked |
| DOM and computed styles | Component hierarchy, actual rectangles, font metrics, grid spans, image ratios, colors, sticky header and hover states |
| Browser-loaded CSSOM | Responsive breakpoints, fluid formulas, CSS keyframes, timing, scroll timelines, view-transition declarations and reduced-motion conditions |
| VORDECH brand specification | Fraunces 560 display, system body, IBM Plex Mono 400/600; navy, paper and lime; five departments |

The browser viewport reported 1363px wide; the document client width was 1348px because of a 15px scrollbar. CSS `vw` values were based on 1363px. Measurements below retain that distinction. Do not compare a scrollbar-free screenshot directly to these coordinates and treat the 15px difference as a layout bug.

The loaded stylesheet build was `app-wdG5yM7z.css`. The DOM referenced `site.3dbd425a4e.js`, but direct script inspection was blocked by the browser's URL policy. Exact JavaScript observer thresholds, lazy-loading prefetch distances and narrow-screen header algorithms were therefore not recovered. Their implementation targets are marked **reconstruction** below. No bypass or alternate script retrieval was used.

Mobile rules were read from the loaded CSS, not visually tested in a resized or physical mobile browser. Native CSS scroll timelines were supported in the audit browser. A VORDECH build, its font fitting, article destinations, real-device behavior, performance and final screenshot parity have not yet been tested.

### Reference geometry at the audited viewport

All Y values are document coordinates with scroll at zero; rounded to two decimals. These are audit evidence, not forced section heights for different VORDECH text.

| Region | X | Document Y | Width | Height |
| --- | ---: | ---: | ---: | ---: |
| Header | 0 | 0 | 1348 | 90 |
| Intro including information strip | 0 | 90 | 1348 | 902.39 |
| Hero heading box | 68.14 | 194.06 | 1211.72 | 382.31 |
| Featured section | 0 | 992.39 | 1348 | 871.67 |
| Featured heading | 68.14 | 1258.83 | 503.28 | 224.39 |
| Featured image | 606.42 | 1178.44 | 673.44 | 363.84 |
| Reading-index section | 0 | 1864.06 | 1348 | 2794.22 |
| Reading-index heading | 68.14 | 2085.11 | 1150 | 181.25 |
| Statement section | 0 | 4658.28 | 1348 | 827.98 |
| Statement heading | 397.31 | 4879.33 | 882.55 | 314.02 |
| Closing band | 0 | 5486.27 | 1348 | 483.89 |
| Footer | 0 | 5970.16 | 1348 | 777.58 |

Reference document height was approximately 6748px. A VORDECH page can differ in total height because its wording and footer links differ; preserve the component formulas and section rhythm instead of adding empty spacers to hit this number.

## 3. Brand tokens: locked mapping

Use the approved brand values below. Names are page-local aliases, not a replacement global theme.

| Reference role | VORDECH value | Usage |
| --- | --- | --- |
| Near-black field | `#0F1322` | Hero, index, footer, image title plates |
| Light paper field | `#F0EEE7` | Featured and statement sections |
| Light surface | `#F8F6F0` | Supporting light surface only where required |
| Main light text | `#F1EFE8` | Heading/body text on navy |
| Main dark text | `#191A1E` | Heading/body text on paper |
| Original orange accent on dark | `#B4DE2C` | Offset hero line, index accent, underline, decorative line |
| Original orange accent on paper | `#556E0D` | Featured/statement emphasis; readable olive on paper |
| Bright closing plane | `#B4DE2C` | Full closing band |
| Accent on closing plane | `#27346B` | Second CTA title line, dark/navy contrast |
| Secondary glitch tint | `#7F8DD6` | Short glitch overlay only; from VORDECH's approved dark-theme depth token |
| Dark muted text | `#B9BDCF` | Captions and supporting text on navy |
| Light muted text | `#6D6A60` | Captions on paper |
| Dark hairline / strong line | `#262C47` / `#343B5E` | Dividers and card image frames |
| Light hairline / strong line | `#D7D3C7` / `#C3BFB1` | Dividers on paper |

The reference's two contrasting glitch channels become lime and muted periwinkle; do not reduce them to identical lime layers. Keep the second tint transient. It is not a new general CTA or text color.

```css
.v-insights {
  --vi-navy: #0f1322;
  --vi-paper: #f0eee7;
  --vi-cream: #f1efe8;
  --vi-ink: #191a1e;
  --vi-lime: #b4de2c;
  --vi-olive: #556e0d;
  --vi-depth: #27346b;
  --vi-glitch-a: #b4de2c;
  --vi-glitch-b: #7f8dd6;
  --vi-display: "Fraunces", "Fraunces Fallback", ui-serif, Georgia, serif;
  --vi-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --vi-mono: "IBM Plex Mono", "IBM Plex Mono Fallback", ui-monospace, monospace;
  --vi-page: clamp(22px, 5vw, 92px);
  --vi-offset: clamp(0px, 16vw, 290px);
  --vi-section: clamp(85px, 9vw, 165px);
  --vi-band: clamp(85px, 8.2vw, 160px);
  --vi-gutter: clamp(14px, 1.9vw, 32px);
  --vi-header: 76px;
  --vi-fast: 200ms;
  --vi-glitch: 450ms;
  --vi-morph: 660ms;
  --vi-morph-ease: cubic-bezier(.2, .8, .2, 1);
  font-family: var(--vi-body);
  background: var(--vi-navy);
  color: var(--vi-cream);
}
@media (min-width: 851px) { .v-insights { --vi-header: 90px; } }
.vi-paper { --vi-bg: var(--vi-paper); --vi-fg: var(--vi-ink); --vi-accent: var(--vi-olive); --vi-muted: #6d6a60; --vi-rule: #d7d3c7; --vi-rule-lit: #556e0d; }
.vi-dark { --vi-bg: var(--vi-navy); --vi-fg: var(--vi-cream); --vi-accent: var(--vi-lime); --vi-muted: #b9bdcf; --vi-rule: #343b5e; --vi-rule-lit: #b4de2c; }
.vi-paper, .vi-dark { background: var(--vi-bg); color: var(--vi-fg); }
```

Set root size to 16px. Use border-box. Reset page-owned margins and list styling. Never apply a global 62.5% root reset. Rectangular content elements have **0px radius** and no box shadow. Approved logo geometry remains unchanged.

## 4. Typography and the font-substitution contract

Use **Fraunces normal variable weight 560** for all display headings and the six article face titles. Use the **existing system sans stack** for body, summaries, metadata names and footer links. Use **IBM Plex Mono 400/600** for navigation, captions, labels and buttons. Load the actual fonts from the existing project; do not import DECO CODE's Inter files.

The reference compresses Inter with tracking as tight as −.105em. Applying that to Fraunces would cause collisions. Preserve the headline line-box footprint through the explicit size compensation below, while retaining VORDECH's normal tracking of −.01em. These compensations are **VORDECH design targets**, not measurements from a rendered VORDECH page.

### Source sizes and VORDECH size compensation

Let `S` be the reference font-size formula in the second column. VORDECH size is `S × multiplier`. This preserves the reference's line-box height when multiplied by the new line-height. Use CSS custom properties and `calc()`; do not use transform-scale on live text.

| Role | Reference S | Reference line-height | VORDECH multiplier | VORDECH line-height |
| --- | --- | ---: | ---: | ---: |
| Hero | `clamp(46px, min(-8.8576px + 17.1429vw, max(60px, 11vw)), 204px)` | .85 | .8947368421 | .95 |
| Feature | `clamp(48px, 5.6vw, 102.4px)` | .98 | .9074074074 | 1.08 |
| Index section title | `clamp(48px, 7vw, 124.8px)` | .95 | .8796296296 | 1.08 |
| Statement | `clamp(44px, max(34.7552px + 2.8889vw, 8vw), 160px)` | .96 | .8888888889 | 1.08 |
| Large tile title, ≥621px | `clamp(41.6px, 5.4vw, 102.4px)` | .91 | .8921568627 | 1.02 |
| Compact/long tile title, ≥621px | `clamp(40px, 4.2vw, 83.2px)` | .98 | .9607843137 | 1.02 |
| Tile title, <621px | `clamp(35.2px, 11vw, 54.4px)` | .91 | .8921568627 | 1.02 |
| Closing band | `clamp(42px, max(21.6928px + 6.3462vw, 9.6vw), 176px)` | .84 | .8842105263 | .95 |

At 1363px, the VORDECH hero computes about **134.15px**, with a **127.44px** line box; three lines retain the audited **382.32px** heading block. Feature size is approximately **69.26px**, index **83.93px**, statement **96.92px**, large tile **65.66px**, CTA **115.70px**. These are not generic Tailwind text sizes.

Typography rules:

- Heading weight 560, tracking −.01em, normal font style. Uppercase hero, article-face titles and CTA; sentence case feature, index and statement.
- Do not use the homepage's 73.6px H1 cap. Insights needs its own display scale.
- Preserve explicit editorial line breaks on desktop. Do not squeeze titles with `scaleX`, condense the font, use negative margins between letters, or make the page horizontally scrollable.
- On narrow screens, allow line wrappers to wrap at spaces when necessary. Do not use `overflow-wrap:anywhere` as the default to break ordinary words in the middle.
- If actual approved font files differ in metrics, first adjust the planned wording/line split. A final size correction up to 5% is permitted only to eliminate a documented overflow; record the deviation. Do not silently replace the typeface.
- Font loading must complete before screenshot QA. Preserve existing Fraunces axes; do not invent italic, optical-size, softness or wonk overrides.

| Supporting role | Size / line-height / tracking |
| --- | --- |
| Hero supporting copy | `clamp(20px,1.8vw,29.6px)` / 1.28 / −.03em; system sans |
| Feature, statement and CTA paragraph | `clamp(18.4px,1.65vw,24.8px)` / 1.45 / normal |
| Standard label | `clamp(12px,.76vw,12.8px)` / 1.45 / .11em; mono uppercase |
| Header nav | 12px / 1.2 / .06em; mono uppercase |
| Button | 13.76px / 1.2 / normal; mono 600 uppercase |
| Tile name | 18.08px / 1.3 / −.04em; system sans 700 |
| Tile category | 12.16px / 1.45 / normal; system sans |
| Tile summary | 15.2px / 1.45 / normal; system sans |
| Statement side label | `clamp(16px,1.5vw,21.6px)` / 1.7 / .16em; mono uppercase |
| Footer links | 20px / 1.45 / normal; system sans |

## 5. Page structure and exact layout

Required DOM order:

```text
InsightsPage
  InsightsHeader
  main#main
    section#insights-top       Hero + four-part strip
    section#featured           Featured editorial
    section#reading-index      Heading + ordered list of six articles
    section#thinking           Statement
    section#conversation       Lime CTA
  InsightsFooter
```

Use semantic sections with heading relationships, one H1, H2 section titles and article H3s. Decorative graphics are aria-hidden. Reading order is article 1 through 6, independent of desktop offsets.

### 5.1 Header

Flat full-width navy bar, 90px tall at ≥851px, 76px below. Horizontal padding `--vi-page`; 1px bottom hairline; z-index 40. When viewport height is at least 480px it is sticky at top; below 480px it stays in normal flow to avoid occupying most of a short screen. Match the reference's slightly translucent fill using `rgb(15 19 34 / .97)`; use solid navy for reduced-transparency preference.

VORDECH logo at left, normal aspect ratio and no redraw. Reserve a compact approximately 56px-high logo area; text-wordmark fallback is IBM Plex Mono 600, 22px, within a 160px-wide footprint. Desktop navigation sits to the right with gap `clamp(15px,3vw,46px)`: **Home · Services · About · Insights · Contact**. Use existing valid local routes. Insights gets `aria-current="page"` and lime text. Each nav target is at least 48px high. Hover shows a thin lime underline at 8px offset.

The reference has language and theme controls. VORDECH's brief establishes English, not a working language switch or a page-wide alternate theme. Do not render fake CZ/EN toggles or an inert half-moon. Use the space for the existing working site controls only if present in the actual project; otherwise keep it as breathing room. No third-party awards tab.

Below 851px, hide the link row and show a labelled menu button with a 48px target. **Reconstruction:** reuse the application's accessible menu mechanics. If none exist, open a navy panel below the bar, show the five links vertically with 48px rows, close on Escape/link activation, return focus to the menu button, and keep `aria-expanded` correct. Do not invent the reference's unverified mobile hide-on-scroll algorithm; keep the header stably sticky on this route.

### 5.2 Hero and four-part strip

- Full-width navy, no hero image. Hero inner grid has rows `auto 1fr auto`, a single minmax(0,1fr) column, and relative positioning.
- At ≥851px: `min-height: min(850px, calc(100svh - var(--vi-header)))`. This is a minimum, not a fixed height that can clip content.
- Padding: `clamp(54px,7vh,100px) var(--vi-page) 46px`.
- Top rail: left eyebrow, right small index label; flex space-between, gap25px, max-width1420px. Below621px, align to start and reserve at least three label line-heights.
- H1 margin `20px 0 35px`; below851px use 70px bottom margin. Three block-level lines. Line2 has margin-left `--vi-offset`, lime text and the specified entrance animation. Other lines remain cream.
- Tail: gap30px. At ≥621px, columns `minmax(190px,1fr) minmax(300px,540px)`; pitch in column2, department line in column1 on the same row, aligned to bottom. Below621px, stack pitch then department line.
- Supporting paragraph bottom margin25px; outline CTA follows. Keep large negative space between the title and lower-right pitch at desktop.
- Department line is a small muted mono label and can wrap; do not turn it into chips.
- Decoration: a clipped 1px circle of diameter62vmax, top−26vmax/right−42vmax. Border uses the dark ornament tone. A 1px lime horizontal line has width70vw, top45%, right0, translateX21%. It passes behind the headline rather than pushing layout. Below851px remove this hero line and put a matching rule35px above the tail, aligned to the outer right edge.
- Decorative container is absolute, inset0, overflow:clip and pointer-events:none. Keep text above it.
- Four-part strip is outside the inner hero. Top border1px; padding19px `--vi-page`; gap18px; mono label style. ≥851px four columns spaced across the width; 621–850px two columns; below621px one column.

Locked VORDECH hero copy:

| Element | Text |
| --- | --- |
| Left eyebrow | PERSPECTIVES / PRACTICE / PROGRESS |
| Right label | VORDECH INSIGHTS |
| H1 line1 | IDEAS |
| H1 line2 | WORTH |
| H1 line3 | SHARING |
| Supporting copy | Practical thinking for better business decisions. |
| Button | EXPLORE THE NOTES → `#reading-index` |
| Lower label | FINANCE / TECHNOLOGY / TRAVEL / DISPATCH / HOSTING |
| Strip1 | SEVEN PRACTICAL READS |
| Strip2 | FIVE SPECIALIST DEPARTMENTS |
| Strip3 | FROM THE VORDECH TEAM |
| Strip4 | CLARITY BEFORE COMPLEXITY |

The seven count is one featured piece plus six index records. If the actual content count changes, update the count honestly; do not duplicate records to satisfy it.

### 5.3 Common section system

Standard sections use padding `--vi-section var(--vi-page)`; below621px use78px vertical. No arbitrary centered 1100px wrapper: the reference uses viewport gutters and broad content.

Each section starts with a caption rail: mono label style, flex wrap, space-between, gap6px15px, padding-bottom15px, 1px base rule. Secondary text uses muted color. Margin-bottom65px at ≥621px and45px below. The colored rule drawn above the base rule is a separate scroll-linked layer.

### 5.4 Featured editorial — paper

Caption rail: **01 / FEATURED INSIGHT** at left; **CLEARER THINKING. BETTER WORK.** at right.

At ≥851px use a 35px-gap grid with `minmax(min-content,1fr) minmax(0,1.5fr)`. The long source headline makes its min-content column wider than a simple40/60 calculation; measured source columns were503.28px and673.44px. For VORDECH, target the same visual balance by giving the copy a desktop minimum width `min(42.8%,503px)` and allowing the image the remaining width. Never let a headline force the image below45% of available inner width at1363px.

Grid margin-top−35px; copy padding-top35px. Below851px reset both and stack copy above media with35px gap.

Copy order:

1. Eyebrow **PERSPECTIVE / BUSINESS + SYSTEMS**, margin-bottom28px.
2. Fraunces heading in three desktop lines: **Clear goals.** / **Smart systems.** / **Better work.** Final line uses olive and the entry text glitch.
3. Heading margin-bottom65px.
4. Body: **The right tools and specialist support should make everyday work easier to understand, manage and improve.** Paragraph margin-bottom25px.
5. Dark rectangular button **READ THE INSIGHT**. Margin-top37px and bottom16px. Required article slug: `/insights/clear-goals-smart-systems`.

Media: the supplied `insights-feature-systems.jpg` workspace sample; aspect757/409. No floating browser decoration or rounded device-card wrapper. Use object-fit:cover. Below621px use the same supplied master with CSS object-cover at the recorded mobile focal point and a4/5 frame; a separate portrait file is not required for the sample build. Caption below image has14px top/12px bottom padding, 1px bottom border, wrap gap16px and mono labels. Caption left **BUSINESS SYSTEMS / EDITORIAL PERSPECTIVE**; right **NOTE / 01** plus arrow. Link the whole figure to `/insights/clear-goals-smart-systems`, exactly the same destination as READ THE INSIGHT.

The feature image has the narrow left-side reveal mask and the same short hover-glitch system as the index images. Do not animate the entire feature column upward.

### 5.5 Reading index — navy

Caption rail: **02 / READING INDEX** and **IDEAS ACROSS OUR DEPARTMENTS**. Two-line Fraunces H2: **Six ideas** / **worth exploring.** Second line lime, with entry glitch. Max width1150px; bottom margin70px at≥621px,45px below.

Use an ordered list with **12 equal CSS grid tracks**, column gap `--vi-gutter`; desktop row-gap also `--vi-gutter`. Below851px, every card spans12 and row-gap45px. This is a normal grid with deliberate margins, not a masonry algorithm.

| Card | Desktop span | Top margin | Image ratio |
| --- | ---: | ---: | --- |
| 1 | 7 | 0 | 5/4 |
| 2 | 5 | 90px | 7/6 |
| 3 | 5 | 0 | 7/6 |
| 4 | 7 | 70px | 5/4 |
| 5 | 7 | 0 | 5/4 |
| 6 | 5 | 90px | 7/6 |

At the audit viewport, large cards were696.05px wide, small489.78px, gap25.90px. First pair began at Y2337.36 and2427.36. Grid row sizing includes the card's title/metadata/summary and offsets: do not manually position the next row by only the image height.

Below851px reset every top margin to0 and use5/4 for every face, retaining a320px minimum face height. There are no two columns on a768px tablet.

#### Article card internals

The full card comprises image face, metadata row and short summary. It has no single enclosing background box, rounded border or shadow.

- Outer card `min-width:0`, one whole-card anchor or a correctly implemented stretched link; exactly one primary keyboard destination.
- Content stack display:flex, column, gap18px.
- Image face: relative, isolated stacking context, overflow:clip, aspect-ratio as table, min-height320px, 1px strong dark frame.
- Face padding `clamp(23px,4vw,55px)`; at1363px this is54.52px.
- Face grid areas: top `kicker arrow`, optional reserved label row, bottom `title title`; title row takes remaining space. Row gap10px, column gap12px.
- Kicker and arrow live24px from the face edge, independent of the larger title inset. Achieve this with explicit top/side positioning or the source's tag offset `24px - facePadding`.
- Background image fills face at object-fit:cover; default focal point50%50%. Keep the correct mobile crop and focal point in each content record.
- Over image: navy scrim,72% at bottom to28% at top. This is a functional text contrast layer, not a decorative multicolor gradient.
- Kicker: solid navy plate, padding4px8px, mono12px uppercase. Keep it clear of the arrow; allow wrapping when needed.
- Arrow:22px SVG, stroke2.5px, solid navy backing with4px padding, top-right24px.
- Title at bottom-left, Fraunces uppercase. Use explicit line spans with navy backgrounds sized to their individual line widths. Per-line horizontal padding .08em and left margin−.08em. Preserve the stepped silhouette; never put one large opaque rectangle behind the whole title.
- Do not set the title plate to full card width. Use fit-content or box-decoration-break:clone for wrapped text fragments. Semantic heading must still expose one coherent title.
- Wide cards use large title scale. Narrow desktop cards use the compact title scale consistently for VORDECH's serif fitting. This is a deliberate font adaptation; source used smaller type only for selected longer titles.
- Metadata row: name at left, category at right; flex wrap, gap12px, bottom padding13px,1px border.
- Summary follows with the stack's18px gap plus its own13px top margin. Do not remove this extra air: source spacing from metadata baseline to summary is visibly generous.
- Desktop summary target one or two lines. Keep summaries concise rather than increasing card chrome.

Below the six cards, add one muted mono explanatory line, margin-top32px: **PRACTICAL GUIDES AND PERSPECTIVES FROM ACROSS VORDECH.** No extra button or pagination.

### 5.6 Statement — paper

Caption rail: **03 / OUR APPROACH** and **SPECIALIST KNOWLEDGE. SHARED DIRECTION.**

At≥851px grid `minmax(130px,1fr) 3fr`, gap35px. At smaller widths, one column. The reference's large text column began at X397.31, width882.55px. Keep that approximately one-quarter-width left rail.

Left: three horizontal bars,55px wide ×29px high, with5px strokes at Y0,12,24. Top and bottom ink, center lime. This is a simple decorative motif, not the reference's logo. Mono side copy below with24px top margin: **LESS FRICTION. / MORE CLARITY.**

Right heading, three controlled desktop lines:

**Clear thinking.**  
**Connected teams.**  
**Better decisions.**

First two lines ink; third olive. Split the final two words into separately animated, aria-hidden visual overlays while keeping the accessible heading coherent. The ordinary text has the scroll-opacity effect; accent words each receive the short entry glitch, not a typing effect or a word-by-word scroll scrub.

Body below: margin50px0 1em, max-width660px. Copy: **Across finance, technology, travel, dispatch and hosting, we focus on clear requirements, practical decisions and the right specialist support for each next step.**

### 5.7 Closing band — lime

Full-width lime, padding `--vi-band var(--vi-page)`; below621px use90px vertical. Relative and overflow:clip.

At≥851px, flex wrap, align center, row gap32px/column gap56px. Left content is intrinsic but max-width100%. Right content uses448px basis, max-width100%, margin-left:auto. At narrower widths use one-column grid with32px gap. If the serif title cannot coexist with the448px side at a breakpoint, wrap naturally as the reference's flex system allows; never shrink the text into a small banner.

Left eyebrow **YOUR NEXT STEP — START A CONVERSATION**; margin-bottom `clamp(16px,1.7vw,24px)`. Two-line uppercase heading: **THINK** / **FORWARD.** First line navy, second deep blue. Second line receives entry text glitch. This page has a fixed two-line title, not a rotating word carousel.

Right paragraph, max-width364px, margin-bottom21px: **Have a business challenge in mind? Let’s connect you with the right team.** Button **DISCUSS REQUIREMENTS** links to the existing `/contact` flow; navy fill with lime text. This is a link, not a form submission.

Background plus motif:300px square, top68px, right−68px, dark at7% opacity. Use a polygon with an18%-wide central vertical/horizontal bar. It drifts upward with scroll. The full-band dark cover retracts toward the right as the band enters, revealing lime from left to right; see the motion contract.

### 5.8 Footer — navy

Reference-shaped, route-scoped editorial footer; do not import the homepage's asymmetric paper-card footer into this page. Use VORDECH content and actual destinations.

- Top border1px. Top rail padding36px `--vi-page` 0, flex wrap, gap10px25px. Left: **VORDECH / SPECIALIST TEAMS. CONNECTED SERVICES.** Right may display **LOCAL TIME HH:MM** using `Asia/Karachi` only if the project already supports live local time. Otherwise omit that slot cleanly; never show the reference studio's timezone.
- Main padding64px `--vi-page` 76px. At≥851px grid4fr8fr, gap64px40px; below851px single column.
- Brand column: approved VORDECH wordmark, no recoloring other brand marks; gap40px to a three-line system-sans claim. Copy: **Clear thinking. / Connected expertise. / One VORDECH.** Middle line lime and indented `clamp(24px,4vw,72px)`.
- Link area: four columns at≥621px, two below; gaps40px24px. Mono group title, bottom rule,12px bottom padding/8px bottom margin. Link targets min-height48px,20px system-sans text.
- Groups: **COMPANY** (Home, About, Insights); **SERVICES** (all five departments); **EXPLORE** (Our brands, How we work, only when valid anchors exist); **CONTACT** (Discuss requirements, Support, verified social profile if available).
- Four-part strip below uses actual descriptors: **FIVE DEPARTMENTS**, **SPECIALIST SUPPORT**, **ONE POINT OF CONTACT**, **BUILT AROUND YOUR NEEDS**. No invented years, certification, client counts or measured network-size claims.
- Bottom rail: actual year + VORDECH, existing Privacy/Terms links, and Back to top → `#main`. Do not link to missing legal pages or copy third-party legal content.
- Decorative clipped circle and line reuse hero geometry, but footer line sits76px from the top;144px below621px. The audited footer line is static. Do not add a scroll-drawing animation to it.
- Footer link hover:1px accent underline with.3em offset. Logo hover opacity1→.72 in200ms; no logo path morph without approved matching SVG artwork.

## 6. Complete sample content and image contract

This revision supplies **one featured article, six index articles, seven distinct photographs and seven complete article bodies**. Use them as the required default fixture. Do not substitute lorem ipsum, blank cards, icon illustrations, random image endpoints, repeated pictures, external-reference screenshots or “coming soon” article pages.

The reference's image-led scale and treatments are fixed. The selected photographs are explicit VORDECH sample-content substitutions: workstation, paperwork, aircraft, devices, freight, infrastructure and planning. They are not VORDECH client projects, offices, owned aircraft, fleet or data centers. Do not add those claims to captions or alt text. Third-party marks visible inside a sample photograph do not imply affiliation; do not redraw them as VORDECH.

### 6.1 Required article records

Use the exact order below. A slash in Display title is a deliberate line break, not a printed slash. The feature is separate from the six-card index and is not repeated in it. Full prose is embedded in Section 15 and supplied as individual files in the ZIP.

| Position | ID / department | Format | Display title | Short summary | Required destination |
| --- | --- | --- | --- | --- | --- |
| FEATURE | `feature` / Connected Services | PERSPECTIVE | Clear goals. / Smart systems. / Better work. | The right tools and specialist support should make everyday work easier to understand, manage and improve. | `/insights/clear-goals-smart-systems` |
| 1 | `finance` / Finance & Accounting | PRACTICAL GUIDE | KNOW / YOUR / NUMBERS. | Clear books make everyday business decisions easier. | `/insights/know-your-numbers` |
| 2 | `travel` / Travel Assistance | PERSPECTIVE | TRAVEL / WITH CLARITY. | Better questions lead to clearer travel choices. | `/insights/travel-with-clarity` |
| 3 | `technology` / Technology & Digital | DESIGN NOTES | ONE BRAND. / EVERY / SCREEN. | Keep the experience consistent across every screen. | `/insights/one-brand-every-screen` |
| 4 | `dispatch` / Truck Dispatch | OPERATIONS NOTES | KEEP / OPERATIONS / MOVING. | Clear handovers help keep daily operations organized. | `/insights/keep-operations-moving` |
| 5 | `hosting` / Hosting Services | PRACTICAL GUIDE | CHOOSE / THE RIGHT / FOUNDATION. | Start with the requirements your website actually has. | `/insights/choose-the-right-foundation` |
| 6 | `systems` / Connected Services | PERSPECTIVE | MAKE / COMPLEXITY / CLEAR. | Break a broad business requirement into clear next steps. | `/insights/make-complexity-clear` |

Index kicker, below-image category and display name must come from the corresponding JSON fields. Use the supplied short summary only on the index; do not substitute a long article paragraph. Article pages use the sentence-case title, full body, sample byline and reading-time metadata. Dates and author portraits are absent from the index because the inspected layout does not use them.

### 6.2 Supplied images — exact paths and crops

Copy the ZIP's `assets/insights` directory into the project's public/static asset root. Keep the paths below stable. The seven JPEG masters are real supplied files, 1600px wide, with their actual intrinsic dimensions recorded. No image generation or asset search is required to build this version.

| Record | Public path | Master size | Desktop object-position | Mobile object-position | Intended subject |
| --- | --- | --- | --- | --- | --- |
| feature | `/assets/insights/insights-feature-systems.jpg` | 1600 × 961 | `50% 50%` | `50% 50%` | Monitor and laptop on a desk with a keyboard and desk lamp. |
| finance | `/assets/insights/insights-finance.jpg` | 1600 × 1067 | `50% 48%` | `50% 48%` | Calculator, pen and financial paperwork arranged on a dark desk. |
| travel | `/assets/insights/insights-travel.jpg` | 1600 × 1067 | `50% 70%` | `50% 70%` | Passenger aircraft parked beside an airport terminal on a wet apron. |
| technology | `/assets/insights/insights-technology.jpg` | 1600 × 1067 | `60% 50%` | `60% 50%` | A scheduling interface displayed on a laptop and smartphone on a desk. |
| dispatch | `/assets/insights/insights-dispatch.jpg` | 1600 × 1200 | `80% 70%` | `80% 70%` | Freight truck travelling on a highway through a hilly landscape. |
| hosting | `/assets/insights/insights-hosting.jpg` | 1600 × 1067 | `42% 50%` | `42% 50%` | Rows of network and server equipment with cables inside a technical room. |
| systems | `/assets/insights/insights-systems.jpg` | 1600 × 1067 | `70% 45%` | `70% 45%` | Colorful planning notes arranged on a white presentation board. |

Use `object-fit: cover`. Frame ratios remain those in Sections 5 and 8; the master image's natural aspect ratio must not replace the frame ratio. Crop through CSS, never stretch. Apply the same selected source and focal point to the hover-glitch layers. Do not put baked-in text on these images; all editorial headings remain live HTML above the specified scrim and title plates.

Keep the selected photography's natural color. The navy scrim and lime/olive typography provide brand consistency. Do not add unrelated duotone effects, teal/orange filters, neon glows or a second decorative gradient. The truck is toward the right of its frame and must remain visible; the board photo needs a right-biased crop; the laptop/phone composition needs both devices readable as shapes.

### 6.3 Deterministic source URLs and credits

If only this Markdown file is passed to a builder, download each exact Image master URL to its specified local path. The ZIP already contains those files. Use local files at runtime rather than fetching from an external stock service on every visit. A temporary download failure is not permission to silently replace the subject.

| Record | Photo credit | Source page | Image master |
| --- | --- | --- | --- |
| feature | Pramod Tiwari / Unsplash | [Photo page](https://unsplash.com/photos/a-desk-with-a-laptop-and-a-monitor-QnYIGkUdc1o) | [Download 1600px master](https://images.unsplash.com/photo-1669151081163-06dfe035aa98?auto=format&fit=crop&w=1600&q=85) |
| finance | Kelly Sikkema / Unsplash | [Photo page](https://unsplash.com/photos/calculator-and-papers-in-a-folder-on-a-dark-surface-_1QHMYHNeN0) | [Download 1600px master](https://images.unsplash.com/photo-1772588627474-ae6acc69ac42?auto=format&fit=crop&w=1600&q=85) |
| travel | Sherman Kwan / Unsplash | [Photo page](https://unsplash.com/photos/a-large-jetliner-sitting-on-top-of-an-airport-tarmac-cMK3GmOXjik) | [Download 1600px master](https://images.unsplash.com/photo-1718812178582-90bd3d799a34?auto=format&fit=crop&w=1600&q=85) |
| technology | Vagaro / Unsplash | [Photo page](https://unsplash.com/photos/laptop-and-smartphone-with-scheduling-calendar-tDiKyOkmv-s) | [Download 1600px master](https://images.unsplash.com/photo-1790976158663-ccc651ef9805?auto=format&fit=crop&w=1600&q=85) |
| dispatch | Scott Horn / Unsplash | [Photo page](https://unsplash.com/photos/freight-truck-on-highway-l9U4QP8BEVk) | [Download 1600px master](https://images.unsplash.com/photo-1563380362065-5a92d7d1c3a8?auto=format&fit=crop&w=1600&q=85) |
| hosting | Kevin Ache / Unsplash | [Photo page](https://unsplash.com/photos/a-rack-of-servers-in-a-server-room-2JJ3wBHu4_0) | [Download 1600px master](https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?auto=format&fit=crop&w=1600&q=85) |
| systems | Walls.io / Unsplash | [Photo page](https://unsplash.com/photos/a-white-board-with-sticky-notes-attached-to-it-BuD00MfwvFY) | [Download 1600px master](https://images.unsplash.com/photo-1676277757211-ebd7fdeb3d5b?auto=format&fit=crop&w=1600&q=85) |

Selected photo pages were checked for free Unsplash availability on 3 December 2026. Credit and provenance are retained in `SOURCES.md` and `data/image-manifest.json`; the latter includes SHA-256 hashes and byte sizes for the exact files. See the [Unsplash license](https://unsplash.com/license). Keep this credit record with the project. The provided files are implementation samples, not a claim of exclusive ownership of the photography.

### 6.4 Delivery and loading behavior

- The downloaded JPEG masters are sufficient to render the complete sample site immediately. The existing image pipeline may generate AVIF/WebP and 480/640/900/1280/1600px derivatives; do not refer to nonexistent derivative paths before generating them.
- Set intrinsic width and height, reserve the specified aspect-ratio frame and use responsive `sizes` for the7/5 grid. Do not let loading images shift titles or metadata.
- No picture precedes the index page's typographic hero. Lazy-load feature/index images with sufficient lookahead; begin revealing only after the actual selected source loads. On article pages, the lead image may load eagerly when within the initial viewport.
- Keep captions, alt text and attribution honest. The supplied alt text describes the visible subject and does not assert that the equipment or premises belong to VORDECH.
- Do not use a missing image as a reason to hide its card. In the verified sample pack all seven paths exist; a missing path in the frontend is an integration defect to fix.

### 6.5 Importable record format

`data/insights.json` is an ordered array containing all seven complete records, including full `bodyMarkdown`. The same article bodies appear in `content/insights/*.md`. Use one canonical content source in the implementation so the copies do not diverge. Keep the JSON for an immediate seed import, or parse the Markdown files with the project's existing content loader.

```ts
type Insight = {
  id: string;
  slug: string;
  href: string;
  role: "featured" | "index";
  order: number;
  department: string;
  format: string;
  title: string;
  titleLines: string[];
  titleSize: "large" | "compact";
  name: string;
  category: string;
  summary: string;
  author: "VORDECH Editorial";
  sampleDate: "2026-12-03";
  isSample: true;
  wordCount: number;
  readingTimeMinutes: number;
  bodyFile: string;
  bodyMarkdown: string;
  seoTitle: string;
  seoDescription: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    focalPoint: string;
    mobileFocalPoint: string;
    articleFocalPoint: string;
    sourceUrl: string;
    downloadUrl: string;
    credit: string;
    licenseUrl: string;
    retrievedAt: string;
    sha256: string;
    byteLength: number;
  };
};
const featured = insights.find((item) => item.role === "featured");
const cards = insights.filter((item) => item.role === "index");
// Layout is positional, never derived from a department label:
const spans = [7, 5, 5, 7, 7, 5];
const offsets = [0, 90, 0, 70, 0, 90];
```

Keep all seven records and the supplied order. `Connected Services` is an editorial grouping, not a sixth specialist department. The hero therefore correctly says FIVE SPECIALIST DEPARTMENTS and SEVEN PRACTICAL READS.

This is original demonstration copy, not scraped reference copy, historical publication evidence or a claim of client results. The byline is a sample editorial label, not an invented individual's credentials. Keep `isSample` and `sampleDate` in the content data. Display 3 December 2026 consistently in the sample article template; do not invent older dates or fresh timestamps on every render. Apply the project's normal non-production `noindex` setting to previews. These metadata rules do not block creating the full working sample now.

## 7. Motion contract — reproduce these effects only

The inspected page uses CSS animation, CSS scroll timelines and small DOM state changes. It is not a pinned GSAP storytelling page. Root/body computed `scroll-behavior` was `auto`, and the sections remained in normal document flow.

**Use native document scrolling on `/insights`.** Do not attach Lenis, ScrollSmoother, a new wheel handler or a pin spacer. If the existing VORDECH homepage mounts a transformed smooth-scroll wrapper globally, make that wrapper route-aware and disable/dispose it for Insights. Preserve normal behavior when returning to the homepage. Do not run native CSS view timelines against a second synthetic scroll coordinate system.

### 7.1 Effect inventory

“Verified” means established by the reference's loaded CSS and/or observed interaction. “Reconstruction” means an explicit target for implementation where the script details were unavailable.

| Effect | Trigger | Properties and timing | Repeat / confidence |
| --- | --- | --- | --- |
| Offset hero word | Page entry | Middle line moves from `translateX(-offset)` to0 relative to its final margin;660ms;200ms delay; cubic-bezier(.2,.8,.2,1);fill both | Once per page entry; verified |
| Hero circle drift | Root scroll0→100svh | Y0→80px, linear, scrubbed | Reversible; verified |
| Hero fine line drift | Root scroll0→77svh | X21%→30%, linear, scrubbed | Reversible; verified |
| Section-rule draw | Caption enters view | scaleX0→1, left origin;`view()` range `entry 100% cover 57%` | Reversible; verified |
| Text glitch | Accent enters viewport | Two clipped duplicates;450ms steps(1,end);second starts60ms later and runs in reverse | `data-seen` clears offscreen in observed DOM; replay on re-entry; thresholds are reconstruction |
| Image appearance | Eligible image loads/enters | opacity0→1 in200ms ease | Loaded images remained visible after scrolling away; do not repeatedly fade them; trigger logic reconstruction |
| Featured-image edge reveal | Feature image enters | Paper-colored overlay occupying left14% of image;scaleX1→0,left origin;range `entry entry 70%` | Reversible; verified; not a whole-image wipe |
| Card/feature hover glitch | Pointer enter or link focus-visible | Two image copies sliced horizontally;450ms steps(1,end);second60ms delayed/reversed | One burst per hover/focus entry, not a loop; verified |
| Card title underline | Hover | Accent2px underline,offset.12em; no layout shift | Present while hovered; verified |
| Arrows | Hover on button/card/linked image | translate(2px,−2px),200ms ease | Reverses on leave; verified |
| Buttons | Pointer hover | Whole button translateY−2px,200ms ease | Reverses on leave; verified |
| Statement reading emphasis | Statement enters | Plain text opacity.72→1;linear;`entry 20% cover 45%` | Reversible; verified; not per-word color filling |
| Closing lime reveal | Band enters | Navy cover scaleX1→0,origin right;`entry entry 80%` | Reversible; verified |
| Closing plus drift | Band traverses viewport | Y48px→−48px,linear,full band view timeline | Reversible; verified |
| Navigation transition | Same-origin navigation, when supported | Root snapshots200ms;lead/intro group660ms with morph easing | CSS declarations verified; transition behavior not independently tested |

The hero on this specific page does not have a text-glitch attribute on every line. Animate only the middle-line offset there. Do not add a glitch to the entire H1, a character scramble, typing cursor or a word rotation.

### 7.2 Text-glitch keyframes

Keep the base text visible throughout. Pseudo-elements are decorative duplicates at inset0, same font/width/line breaks; pointer-events:none. First tint uses `--vi-glitch-a`, second `--vi-glitch-b`. On paper, an olive first tint is permitted through the section variable. The steady text remains the section's declared accent.

```css
@keyframes vi-text-glitch {
  0% { opacity: 0; }
  15% { opacity: 1; clip-path: inset(8% 0 62%); translate: -.05em 0; }
  35% { clip-path: inset(48% 0 28%); translate: .06em 0; }
  60% { clip-path: inset(70% 0 6%); translate: -.03em 0; }
  80%, 100% { opacity: 0; clip-path: inset(0 0 100%); translate: 0 0; }
}
/* Enable only inside prefers-reduced-motion: no-preference. */
.vi-glitch { position: relative; }
.vi-glitch[data-seen]::before,
.vi-glitch[data-seen]::after {
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  animation: vi-text-glitch 450ms steps(1, end) both;
}
.vi-glitch[data-seen]::before { color: var(--vi-glitch-a); }
.vi-glitch[data-seen]::after {
  color: var(--vi-glitch-b);
  animation-direction: reverse;
  animation-delay: 60ms;
}
```

If the target browser does not support the empty accessible alternative in CSS generated content, use `aria-hidden="true"` visual spans and leave the real text as the heading's accessible content. Avoid duplicate text in screen-reader output.

**Reconstruction trigger:** observe `.vi-glitch` with rootMargin `0px 0px -8% 0px`, threshold.15. Add `data-seen` only when `isIntersecting && intersectionRatio >= .15`; remove it when the target is outside the viewport, so re-entry can restart. Keep the state during small movements near the trigger to avoid flicker. Do not remove/re-add every frame or on every scroll event. Exact original observer thresholds were not available.

Implement the trigger through one shared observer, not one observer per word. Accent words in a common statement can become seen together; do not invent150ms sequential word staggering.

### 7.3 Image-hover glitch

Use the already loaded selected image as the two decorative background layers. Populate `--vi-image` from the actual `img.currentSrc` after load and update it when responsive image selection changes. Copy its focal point and object-cover crop. A stale desktop URL behind a mobile image will create a visible flash and is a failure.

```css
@keyframes vi-picture-glitch {
  0% { opacity: 0; }
  15% { opacity: 1; clip-path: inset(8% 0 62%); translate: -2% 0; }
  35% { clip-path: inset(48% 0 28%); translate: 2.5% 0; }
  60% { clip-path: inset(70% 0 6%); translate: -1.5% 0; }
  80% { clip-path: inset(30% 0 52%); translate: 1% 0; }
  100% { opacity: 0; }
}
.vi-picture::before, .vi-picture::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  background-image: var(--vi-image);
  background-size: cover;
  background-position: var(--vi-image-at, 50% 50%);
  background-repeat: no-repeat;
  background-blend-mode: multiply;
  mix-blend-mode: screen;
}
.vi-picture::before { background-color: var(--vi-glitch-a); }
.vi-picture::after { background-color: var(--vi-glitch-b); }
@media (prefers-reduced-motion: no-preference) {
  .vi-image-link:has(a:focus-visible) .vi-picture::before {
    animation: vi-picture-glitch 450ms steps(1, end) both;
  }
  .vi-image-link:has(a:focus-visible) .vi-picture::after {
    animation: vi-picture-glitch 450ms steps(1, end) 60ms reverse both;
  }
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .vi-image-link:hover .vi-picture::before {
    animation: vi-picture-glitch 450ms steps(1, end) both;
  }
  .vi-image-link:hover .vi-picture::after {
    animation: vi-picture-glitch 450ms steps(1, end) 60ms reverse both;
  }
}
```

The example assumes `.vi-image-link` is a containing element with a descendant anchor. If the whole component is itself the anchor, use its `:focus-visible` directly. Do not ship a selector that never matches your markup.

Stack order inside each isolated face: base image; glitch layers; contrast scrim; title/kicker/arrow; focus treatment. Avoid negative z-index children escaping behind the page. The original's isolated negative layers can be reproduced, but an explicit positive0/1/2/3 stack is less error-prone and visually equivalent.

On pointer leave, remove the animation condition; the picture returns to the base image. A second hover restarts one burst. After510ms both overlays must be invisible even if the pointer remains. No zoom, scale1.05, image translation, blur, tilt or darkening toggle is part of the inspected card hover.

### 7.4 Scroll-linked CSS

Use native timelines when supported, inside both feature detection and the no-reduced-motion condition. Set `animation-timeline` after any animation shorthand because shorthand can reset it. These values are measured source behavior, with VORDECH token substitution.

```css
@keyframes vi-offset-in { from { translate: calc(-1 * var(--vi-offset)) 0; } to { translate: 0 0; } }
@keyframes vi-rule-draw { from { scale: 0 1; } to { scale: 1 1; } }
@keyframes vi-cover-retract { from { scale: 1 1; } to { scale: 0 1; } }
@keyframes vi-orbit-drift { from { translate: 0 0; } to { translate: 0 80px; } }
@keyframes vi-line-drift { from { translate: 21% 0; } to { translate: 30% 0; } }
@keyframes vi-plus-drift { from { translate: 0 48px; } to { translate: 0 -48px; } }
@keyframes vi-read-in { from { opacity: .72; } to { opacity: 1; } }

@media (prefers-reduced-motion: no-preference) {
  .vi-hero-offset { animation: vi-offset-in 660ms cubic-bezier(.2,.8,.2,1) 200ms both; }
  @supports (animation-timeline: view()) and (animation-range: entry) {
    .vi-hero-art::before {
      animation: vi-orbit-drift linear both;
      animation-duration: auto;
      animation-timeline: scroll(root);
      animation-range: 0px 100svh;
    }
    .vi-hero-art::after {
      animation: vi-line-drift linear both;
      animation-duration: auto;
      animation-timeline: scroll(root);
      animation-range: 0px 77svh;
    }
    .vi-section-cap::after {
      animation: vi-rule-draw linear both;
      animation-duration: auto;
      animation-timeline: view();
      animation-range: entry 100% cover 57%;
      transform-origin: left center;
    }
    .vi-feature-mask {
      animation: vi-cover-retract linear both;
      animation-duration: auto;
      animation-timeline: view();
      animation-range: entry entry 70%;
      transform-origin: left center;
    }
    .vi-statement-title { view-timeline: --vi-statement; }
    .vi-statement-plain {
      animation: vi-read-in linear both;
      animation-duration: auto;
      animation-timeline: --vi-statement;
      animation-range: entry 20% cover 45%;
    }
    .vi-conversation { view-timeline: --vi-band; }
    .vi-conversation::before {
      animation: vi-cover-retract linear both;
      animation-duration: auto;
      animation-timeline: --vi-band;
      animation-range: entry entry 80%;
      transform-origin: right center;
    }
    .vi-conversation::after {
      animation: vi-plus-drift linear both;
      animation-duration: auto;
      animation-timeline: --vi-band;
    }
  }
}
```

This block defines motion only. Pair it with the geometry, colors and layering specified in Section5. Create the feature mask as a positioned element sharing the image's grid area and height; width14%. The rule pseudo-element is1px high, inset-inline0 and bottom−1px. The closing cover spans the entire band, stays below text, does not receive pointer events and must not block CTA interaction.

Native CSS timelines are reversible: scrolling backward restores the cover/rule state. Do not replace them with one-time `whileInView` transitions. Also do not append an extra easing tween to a linear scroll timeline.

**Unsupported-timeline fallback:** show complete rules, fully visible images/text and uncovered lime band; retain supported entry/hover effects. This matches progressive enhancement. If animation parity is required in a browser without scroll-timeline support, implement a documented single fallback adapter and test it against the same range endpoints. Never run that adapter concurrently with native timelines or represent a static fallback as identical motion.

The global reference stylesheet also defines image parallax for a separate media-band component. That component is absent from this Insights page. Do not apply its−3%→3% movement or1.08 scale to all article pictures.

### 7.5 Buttons, links and navigation

- Base button minimum height50px, padding14px20px, gap26px,1px border, inline-flex space-between/center, square corners.
- Outline button: transparent navy-context fill, cream text, muted border. Filled buttons: navy on paper/lime as described. Keep the original state contrast; do not add a new gradient on hover.
- The arrow inside buttons is.7em square, stroke2.5px. The entire button moves up2px and the arrow separately moves right2px/up2px; both200ms ease.
- Focus stays visible. Apply the matching arrow/glitch treatment to keyboard focus where meaningful; preserve a distinct outline instead of relying only on animation.
- Hero anchor and back-to-top use real hrefs. Native scroll is the baseline; add `scroll-margin-top: calc(var(--vi-header) + 24px)` to section targets to avoid hiding titles. That24px clearance is an intentional usability target, not a measured source offset.
- The reference CSS contains200ms root view transitions and a660ms intro group morph. In an existing router with transition support, give stable header and lead names and reproduce those durations. Otherwise use normal navigation; do not add an overlay loader or a simulated transition that delays the link. This navigation effect was not interactively verified in the audit.
- Do not copy the reference logo's multi-part morph. That animation depends on its own letter shapes. VORDECH keeps its approved logo; reserve any future logo animation for approved compatible artwork.

## 8. Responsive contract

The audited structural breakpoints are **621px** and **851px**, not generic640/768/1024 defaults. Header height also depends on viewport height480px.

| Property | ≥851px |621–850px |≤620px |
| --- | --- | --- | --- |
| Header |90px, desktop nav |76px, menu |76px, menu |
| Side gutters |clamp22px/5vw/92px |same |same;22px floor |
| Hero minimum height |min850px / remaining svh |natural content |natural content |
| Hero tail |2 columns |2 columns |stacked |
| Hero information strip |4 distributed columns |2 columns |1 column |
| Feature |copy + image |stacked |stacked, portrait image4/5 |
| Article index |7/5 stagger |one column |one column |
| Card offsets |90px /70px as mapped |zero |zero |
| Card face ratio |5/4 or7/6 |5/4 |5/4, min-height320px |
| Statement |1/3 column split |stacked |stacked |
| CTA |wrapping flex,448px side |stacked |stacked;90px vertical padding |
| Footer main |4/8 split |stacked |stacked |
| Footer link groups |4 columns |4 columns |2 columns |
| Section padding |clamp85px/9vw/165px |same |78px vertical |

At320px,276px of width remains with22px gutters. Ensure all headline lines, kicker plates and mobile menu fit. It is acceptable for the deliberately split title wrappers to wrap further on small screens; never truncate editorial text or create horizontal page overflow. Keep touch targets at least48px where specified. Clip only decorative layers and picture edges, never the page body to conceal layout overflow.

At wide desktops, gutters cap at92px and the content continues to grow; the reference does not cap the entire page at1440px. Typography caps provide the upper scale limit. At200% browser zoom, allow the actual CSS viewport to enter the correct responsive layout.

No mobile-only swipe carousel. No interaction that requires hovering to reveal the title, category, summary or destination. Single tap must activate a link without an intermediate hover-only state.

## 9. Accessibility, resilience and runtime requirements

- All editorial text and links must be present in server-rendered/static HTML. Images have meaningful alt text; ornamental bars, circle, plus and arrows are hidden from assistive technology.
- With JavaScript disabled, all images, titles and link states remain usable. Only add image-hiding classes after an observer/load-handler is successfully registered. A script failure must never leave the page permanently blank.
- Reduced motion: show the offset word at its final position immediately; remove glitches, translate effects, CSS scroll-linked motion, view-transition motion and opacity animation. Rules are complete, CTA uncovered, text at opacity1, images visible. Keep underline/focus contrast.
- Keyboard: include a skip link, logical tab order, visible focus ring and Escape-close mobile menu. A stretched-link outline surrounds the complete card. Use3px outline with5px offset; cream/lime on navy and ink on paper.
- Do not put nested anchors or nested buttons inside a whole-card link. Do not create two identical tab stops for the same card solely for the visible title and metadata label.
- Under forced colors, remove decorative overlay/pseudo-image effects and honor system highlight for focus. Under prefers-contrast:more strengthen hairlines and frames.
- For screen-reader-safe glitch duplication, keep one real text node and mark any duplicated visual spans as hidden. Do not announce animation state through live regions.
- Use CSS transforms/opacity/clip-path on isolated visual layers. No per-pointer-move React state updates, no canvas/WebGL dependency, no scroll handler querying every element on every frame.
- Reuse one observer for glitch eligibility and one image loading/reveal mechanism. Disconnect observers, resize listeners and route hooks on unmount. Avoid duplicate listeners after repeated navigation.
- Respect browser Back/Forward scroll restoration. A direct `#reading-index` load must land with the index visible and all nearby images eventually loaded. Do not replay the hero entrance by scrolling the user back to the top.
- Do not add fake analytics, fabricated performance counters, invented contact data or copied studio awards. Use the app's existing privacy/consent behavior.

## 10. Implementation sequence and file responsibilities

Use the project's current framework and build conventions. Do not migrate the repository or add an animation library just for this page. Equivalent component names are acceptable; visual rules are not optional.

| Component/file responsibility | Required behavior |
| --- | --- |
| `InsightsPage` route |Section order, page-scoped tokens, native-scroll integration |
| `InsightsHeader` variant |Reference bar geometry, VORDECH navigation, mobile menu |
| `InsightsHero` |Three-line title, offset motion, lower-right pitch, ornamental circle/rule, strip |
| `FeaturedInsight` |Paper split layout, image/caption, narrow reveal mask |
| `ReadingIndex` / `InsightCard` |12-track grid, precise7/5 pattern, plate titles, metadata and hover |
| `InsightsStatement` |1/3 split, quiet reading emphasis, accent words |
| `InsightsConversation` |Lime plane, reversible reveal cover, plus drift and contact link |
| `InsightsFooter` variant |Editorial dark footer with valid VORDECH links |
| `insights.css` |Scoped geometry, typography compensation, responsive rules and keyframes |
| `insights-motion` |Minimal progressive-enhancement observers and cleanup |
| `insights-content` |Import the seven complete sample records, bodies and image/focal metadata |
| `InsightArticle` route |Render every supplied body using Section 14, real links and correct metadata |

Required work order:

1. Inspect the existing repository, instructions, theme, fonts, logo and route structure. Record the exact files used for VORDECH assets and the five department labels.
2. Establish page-only tokens and the typography formulas. Render static geometry with all motion disabled first.
3. Copy all seven supplied photographs and import all seven full blog records. Build the complete index and article template. Verify line counts, image focal points and the7/5 stagger before adding effects.
4. Add the hero offset, exact keyframes, hover states, native scroll timelines and progressive-enhancement observers.
5. Check native scroll integration, reduced motion, keyboard and direct anchors.
6. Confirm all seven article routes load directly and from the cards. Capture matched viewport checkpoints, compare static geometry and motion states, then correct measured differences.
7. Deliver the frontend and a concise report listing completed checks and unresolved asset/content/browser limitations. Do not report “exact” if the page still uses placeholders or guessed behavior.

## 11. Visual and interaction acceptance criteria

### Static composition

- [ ] Correct sequence: navy hero → paper feature → navy index → paper statement → lime CTA → navy footer.
- [ ] Three stacked hero lines; middle line offset16vw up to290px; lower-right pitch; full-width four-part strip.
- [ ] Fraunces560, system body and IBM Plex Mono400/600 actually load. No accidental Inter or older Sora/Manrope theme.
- [ ] VORDECH navy/paper/lime mapping applied consistently; reference orange and neon lime are not hard-coded elsewhere.
- [ ] Correct page gutters and section padding. Hero/title line boxes follow the compensation formulas rather than arbitrary pixel guesses.
- [ ] Feature keeps the asymmetric text/image split and caption below the image. Source image ratio757/409 desktop,4/5 mobile.
- [ ] Six unique cards with spans7,5,5,7,7,5 and top offsets0,90,0,70,0,90px at desktop.
- [ ] Image plates are sharp rectangles; each title line gets its own fitted background. No generic rounded blog cards.
- [ ] Card metadata, rule and summary remain outside the face with the specified spacing.
- [ ] Statement retains its narrow left rail and oversized right text. CTA remains a broad full-width plane with a large title.
- [ ] Reference-shaped route header/footer are used without changing other VORDECH routes.
- [ ] No imported reference logo, screenshots, author copy, location, fake awards or unsupported claims.

### Motion checkpoints

| Check | Required observation |
| --- | --- |
| Hero at0ms |Middle line visually begins flush with the first line because its negative translation cancels the final margin |
| Hero at200ms |660ms horizontal offset animation begins; other lines do not fly in |
| Hero at860ms |Middle line at final offset; all text stable |
| Card hover at0/68/158/270/360/450ms |One stepped horizontal-slice burst; keyframe slices match the contract |
| Card hover after510ms |Both tinted overlays invisible; underline remains; arrow is displaced2px/−2px |
| Card hover-out and rapid re-entry |No stuck layers, stale URL or delayed repeated burst; no card movement |
| Keyboard focus on card |Visible focus, same meaningful link destination, short image effect unless reduced motion |
| Section caption scroll forward/back |Colored rule grows/shrinks with position; base hairline remains |
| Featured-image entry |Only left14% masking layer retracts; picture itself does not scale or translate |
| Statement passage |Plain text opacity moves.72→1; accent glitches briefly; no word-by-word typing |
| CTA entry at0/40/80% |Dark cover retracts toward right, gradually revealing lime from left; all content remains readable |
| Return to previously seen accent |Brief entry glitch can replay after a genuine viewport exit; it never loops while stationary |
| Reduced motion |Stable final layout and all content visible immediately |

### Viewports and usability

Test **1440×900,1363×936,1024×768,851×900,850×900,768×1024,621×900,620×900,430×932,390×844,375×812 and320×740**, plus a height below480px and200% zoom. At the851/850 and621/620 boundaries, verify the exact structural switch instead of only testing common phone sizes.

- [ ] No horizontal overflow at any tested size. Compare `scrollWidth` with `clientWidth`; do not solve overflow with a global hidden-body hack.
- [ ] Images keep reserved dimensions, correct crop and matching hover backgrounds; no layout jump after decode.
- [ ] Single tap follows every card; menu, skip link, Escape and Back to top work.
- [ ] All labels remain readable over images and on lime/paper/navy; verify actual text contrast in the rendered build.
- [ ] Browser Back/Forward, direct anchor, fast scrolling to footer and repeated route navigation do not strand hidden content.
- [ ] No duplicate observers, console errors, missing fonts/images, stale image sources or broken article/contact links.
- [ ] All seven sample article routes render their full supplied body, correct image, byline, date and derived reading time; all five departments are represented correctly.
- [ ] Exactly one feature and six ordered index records render; no duplicated seventh index card or missing feature.
- [ ] All seven local images decode; their crop positions match the manifest; responsive glitch copies use the same selected source.
- [ ] The source pages in the credits remain provenance links, never card destinations.
- [ ] No lorem ipsum, empty headings, unfinished sample article pages, invented client results or dead `#` article links remain.
- [ ] Every P01–P27 pattern passes or has an explicitly documented browser/source-evidence limitation. A skipped layout/hover pattern is a defect, not a creative interpretation.

### Comparison method and tolerances

For reference geometry, first match1363×936,100% zoom,DPR1, desktop OS theme and scrollbar behavior. Compare at identical section-relative scroll positions, not arbitrary percentages of a document whose copy has changed.

Capture: opening hero; feature at rest; index title; all three card rows; hovered card at an early glitch frame and settled state; statement; CTA before/halfway/after reveal; footer; mobile menu and single-column cards. Screenshots used during this audit are internal observations and are not bundled assets.

Use side-by-side views and a50% overlay for non-text anchors. Aim for gutter, grid-edge and frame differences within4px at the matched desktop viewport. Font glyph shapes, VORDECH wording, image content and approved logo differences are intentional and excluded from a literal pixel diff. Their line counts, hierarchy and bounding layout still require review. On a second render at the same viewport, the deterministic geometry must not shift.

For time-based effects, use animation-frame captures and allow roughly one or two60Hz frames of measurement error; evaluate the450ms/660ms durations and the60ms second-layer delay, not an invented generic300ms transition. For scroll-linked effects compare range endpoints and intermediate scroll positions instead of elapsed time.

## 12. Handoff status and remaining validation

| Item | Status / action |
| --- | --- |
| Desktop reference layout |Inspected and measured |
| Hero offset, card hover, entry text state and scroll-driven CSS |Inspected; exact CSS values documented |
| Source JS observer internals |Unavailable; reconstruction thresholds explicitly specified |
| Original mobile layout |CSS breakpoints recovered; live narrow-screen visual verification remains for the implementer |
| VORDECH brand/font family source |Resolved from the approved current brand brief |
| VORDECH typography compensation |Specified mathematically; must be rendered and checked with actual font files |
| Seven sample editorial images |Included in the companion ZIP, with local paths, dimensions, focal points, direct sources and credits in this document |
| Article bodies and route mappings |Seven complete original sample blogs included in Section 15, individual Markdown files and JSON; implement the mapped routes |
| Working VORDECH frontend and pixel/motion comparison |Not built or claimed by this deliverable |

Brand sources used: [VORDECH_STRICT_DESIGN.md](https://chatgpt.com/library?file_id=libfile_84e01ec962c88191b78aed6cbccb15fc&account_id=personal) for the approved theme and fonts; [Vordech_Website_Plan.md](https://chatgpt.com/library?file_id=libfile_95453405ab6081919e700260b1cca5c9&account_id=personal) for department context. The latter's older blue/Sora/Manrope visual proposal is superseded and must not be applied.

## 13. Copy-ready implementation prompt

> Read VORDECH-INSIGHTS-DESIGN.md completely. Inspect the existing VORDECH project and follow its framework conventions. Build `/insights` and all seven article routes using the supplied sample images and complete blog copy. Use `VORDECH-INSIGHTS-SAMPLE-PACK.zip` when available; otherwise download the exact Section 6 image URLs and use the full Section 15 articles. Do not wait for more content or replace it with placeholders. Implement every P01–P27 pattern: oversized offset hero, alternating planes, caption rails, asymmetric featured split, exact7/5 staggered six-card index, per-line navy title plates, image scrims, metadata rows, statement, reversible lime reveal band and editorial footer. Apply VORDECH navy/paper/lime, Fraunces560, system body and IBM Plex Mono with the specified metrics. Preserve native scrolling,660ms hero offset,450ms stepped text/image glitches with60ms second-layer delay,200ms micro-interactions and exact CSS scroll ranges. Reproduce every required hover, focus, scroll, entry, responsive and reduced-motion state. Use the provided image focal points and copy the image crop into glitch layers. Each card must open its own full article; use the Section 14 detail template. Do not substitute a generic blog grid, rounded cards, repeated imagery, a page builder's default animation, pinning, universal fade-up, tilt/zoom effects, search/filter pills, extra promotional sections or fake controls. Keep the route-family variants scoped and preserve existing site content. Validate static geometry before motion, then check the full viewport matrix, every P-pattern and all seven article routes. Report verified results and actual remaining differences; do not claim literal pixel identity for the declared font, photo and copy substitutions.

## 14. Required sample article-page template

**Evidence boundary:** only the reference Insights INDEX was audited. This detail template is an explicit VORDECH extension so the seven sample cards open complete, readable pages. Do not describe it as a measured reproduction of the reference's article-detail pages. It must use the same identity, geometry language, square edges and restrained motion without adding sections to the index.

### 14.1 Structure and exact rules

1. Reuse `InsightsHeader` with Insights as the active section; on a detail page use an appropriate current-section indication rather than claiming the index link is the current page. Place the usual skip link before the header.
2. Navy article introduction: page gutters from the index, top padding `clamp(48px,6vw,96px)`, bottom padding `clamp(48px,5vw,80px)`. A mono **BACK TO INSIGHTS** link points to `/insights#reading-index`; no browser-history-only back button.
3. Department and format form a wrapping mono rail, separated by a slash. Margin28px above the title. Use the sentence-case article title, one H1, Fraunces560, `clamp(40px,6.2vw,88px)`, line-height1.06, tracking−.01em, max-width1100px. Wrap naturally; do not apply the index card's uppercase forced line breaks to the article H1.
4. Summary below the H1: system sans `clamp(19px,1.65vw,24px)`, line-height1.5, max-width760px, margin-top28px. Then a wrapping mono metadata rail with author, date and calculated reading time; margin-top28px; use12px text and16px horizontal gaps. No invented author photograph, share counter or comments count.
5. Lead image: same local image as its originating card, without title plates, scrim or hover glitch because it is not a navigation control. Width `calc(100% - 2 * var(--vi-page))`, max-width1400px, centered. Desktop ratio2/1; below621px ratio4/3. Object-cover with its article focal point. Sharp edges, intrinsic dimensions and no content shift. A small photo-credit caption links to the source page.
6. Reading section: full-width paper plane, ink text; padding `clamp(56px,7vw,104px) var(--vi-page)`. Prose column max-width760px, centered. No sidebar or sticky table of contents. The article body starts immediately after the introduction/image transition.
7. Body typography: system sans18px/1.75, reduced to17px/1.75 below621px; paragraph margin0 0 1.4em. H2 Fraunces560, `clamp(27px,3vw,38px)`/1.16, margin1.65em 0 .6em. If needed, H3 system sans700,22px/1.35. Lists use1.75 line-height and24px indentation. Body links use olive with a permanent underline and visible focus.
8. Render the entire supplied body, including all subheadings and explicitly labelled illustrative examples. Do not collapse it to the summary or generate a second short version. The H1 comes from metadata; the Markdown loader must avoid rendering a duplicate body H1 from the standalone blog file.
9. After the body, show a1px divider, **BACK TO INSIGHTS** and one **NEXT INSIGHT →** link. Next-record order follows the manifest: feature→finance→travel→technology→dispatch→hosting→systems→feature. These are simple editorial links, not an extra card carousel or an advertisement.
10. Reuse the same full-width conversation band and editorial footer as the index. Keep the CTA destination on the existing VORDECH contact route.

### 14.2 Detail-page behavior

- Keep long-form reading stable. No text scramble, repeated paragraph reveals, image parallax, pinned reading panel, automatic scrolling or forced slide transitions.
- Retain shared navigation/button hover states, caption rules and the closing-band motion. Respect the same reduced-motion and static fallback rules.
- Route by the seven supplied slugs and return a real not-found state for unknown slugs. A direct visit or page refresh must resolve the article without first visiting the index.
- The Back to Insights link lands on a visible reading index with correct sticky-header clearance. Browser Back preserves the previous scroll position where the router supports restoration.
- Page title comes from `seoTitle`, description from `seoDescription`, image from the actual local lead image. Use the site's verified base URL for canonical and social metadata; do not invent a domain, share URL or actual publication history.
- Reading time is `max(1, ceil(wordCount / 200))`. Counts exclude frontmatter, photo credits and the H1; the supplied values have already been calculated from the body. They are reading estimates, not analytics.

## 15. Seven complete sample blogs — use verbatim as the initial seed

The bodies below are the complete authored sample articles. They are not topic outlines. Preserve the title, summary, slug, section order and wording on first implementation; adjust only formatting required by the existing Markdown renderer. Editorial examples are expressly fictional. Source links support the limited factual context in the finance, technology and hosting pieces; the remaining prose is original practical commentary.

### 15.1 Clear goals. Smart systems. Better work.

**Role:** featured · **Route:** `/insights/clear-goals-smart-systems`  
**Department:** Connected Services · **Format:** PERSPECTIVE  
**Author:** VORDECH Editorial · **Sample date:** 3 December 2026 · **Reading time:** 4 min · **Body words:** 630  
**Image:** `/assets/insights/insights-feature-systems.jpg`  
**Summary:** The right tools and specialist support should make everyday work easier to understand, manage and improve.

Body begins below. In the live article these subsection headings are H2; their H4 depth here only keeps this specification properly nested.

A team can have good people, useful software and plenty of activity while still struggling to answer a simple question: what happens next? An enquiry arrives in one inbox, the requirements live in a chat, and the person preparing the response is working from an older document. Everyone is busy, but the work has no clear path.

Before choosing another tool, describe that path. A useful business system begins with a specific result, a person responsible for the next action and a shared understanding of what completion looks like. Software can support those decisions. It cannot make them on the team's behalf.

#### Begin with one result

Replace a broad ambition such as improving operations with something a colleague can recognize. For example: every new enquiry should reach the right department with enough information to prepare a useful first response. This tells the team where the work begins and what a successful handover contains.

Write down what falls outside that first change as well. A new enquiry process does not need to solve every reporting, staffing and billing problem at once. A smaller boundary makes it easier to test the process and understand whether the change is helping.

#### Follow the work between people

List the stages from the customer's first message to the agreed next step. For each stage, record the information received, the decision made, the person responsible and the output passed forward. Include the awkward cases: incomplete details, an unavailable colleague or a request that touches two departments.

The handover deserves particular attention. A message saying that a customer needs help is less useful than a short record containing their goal, relevant constraints, confirmed details and outstanding questions. The receiving person should not have to reconstruct the conversation before they can act.

#### Keep one current record

Decide where the accepted information lives. It might be a shared work board, a customer record or a structured document. The format matters less than having a clear owner and a reliable way to find the latest version.

Use the same names for stages across the team. If pending means awaiting a customer response in one place and awaiting an internal review elsewhere, the label hides the next action. A short explanation beside each status can prevent that ambiguity.

#### Test the routine before adding automation

Run the process manually with a small set of ordinary requests. Notice where people ask for clarification, repeat data entry or skip a field. These moments show where the process needs a clearer question, a different responsibility or fewer steps.

An automation should have a defined input, an expected output and a person who can resolve exceptions. Start with repetitive actions that the team already understands. Keep a way to identify failures instead of assuming that a successful configuration means every future request will work.

#### An illustrative example

Imagine a small service business receiving a request for a website and ongoing hosting. One person records the business goal, existing website, intended features and target launch period. Technology reviews the build requirements; hosting reviews the operating needs. A shared note records what each team needs before a proposal can be prepared.

This is an example, not a reported VORDECH client result. Its useful detail is the handover: the customer has one conversation to follow, while each specialist receives the information needed for their part.

#### Make the next step visible

End every review by recording the next action, its owner and the date for checking progress. Keep a brief note of decisions that change the scope. Revisit the routine when the work changes rather than allowing an old process to become an obstacle.

For a first discussion with VORDECH, bring one real workflow that feels difficult to manage. A clear example gives the relevant team a practical place to start.

### 15.2 Know your numbers.

**Role:** index · **Route:** `/insights/know-your-numbers`  
**Department:** Finance & Accounting · **Format:** PRACTICAL GUIDE  
**Author:** VORDECH Editorial · **Sample date:** 3 December 2026 · **Reading time:** 4 min · **Body words:** 613  
**Image:** `/assets/insights/insights-finance.jpg`  
**Summary:** Clear books make everyday business decisions easier.

Body begins below. In the live article these subsection headings are H2; their H4 depth here only keeps this specification properly nested.

A business owner should be able to ask what has been invoiced, what has been paid and which records still need attention without searching through several message threads. That clarity starts with a routine for collecting and checking information. A polished report is useful only when the records behind it can be understood.

This guide offers a practical way to organize bookkeeping conversations. It focuses on everyday records and review habits; the accounting treatment of a particular transaction depends on the business and its reporting requirements.

#### Start with the documents

Collect sales invoices, supplier invoices, receipts and relevant account statements in a consistent location. Keep a useful connection between each transaction and its supporting document. The IRS describes supporting records such as invoices, receipts and deposit information as part of a business recordkeeping system; its guidance is written for US businesses and does not replace local requirements. [Read the source](https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep).

Choose names that someone else can follow. A date, supplier or customer name, document type and reference number are usually more useful than a folder of files named scan. Record missing documents as open questions so they remain visible during the review.

#### Give the review an owner

Decide who collects information, who records it and who answers questions about unfamiliar transactions. These may be different people. The owner or operations contact often knows the reason for a purchase, while the bookkeeping team maintains the record.

Set a review rhythm that fits the volume of activity. During each review, identify what is complete, what is waiting for clarification and what requires a specialist decision. Avoid silently guessing a category simply to remove an item from an unfinished list.

#### Compare records and resolve differences

Ask the person maintaining the books to explain how recorded activity is compared with account statements. When a difference appears, keep the question tied to the relevant date and document. Duplicate entries, missing information and timing differences need different responses.

A correction should leave a clear explanation of what changed and why. The aim is a record that another responsible person can follow later, without needing the original conversation to make sense of it.

#### Ask questions the records can answer

A useful review can begin with a short list: which customer invoices remain open, which supplier bills are approaching their agreed payment dates, and which entries still need information? Check that the period and status of a report match the question being asked.


Do not treat an amount invoiced, an amount collected and an accounting profit figure as interchangeable. Ask the accounting professional responsible for the books to explain the basis of each report and any limitations caused by incomplete records.

#### An illustrative example

Consider a small cleaning business serving several offices. The owner keeps a customer invoice register, while a colleague collects supply receipts. Before their regular bookkeeping review, they share the current registers, supporting files and a short list of unanswered questions.

If a payment cannot be matched confidently to an invoice, the team records the uncertainty and checks with the owner. They do not mark every open invoice as settled just because money reached the bank. This fictional example shows a review habit rather than a promised financial result.

#### Bring a clear starting point

For an initial conversation with VORDECH's Finance & Accounting team, describe the business activity, the system currently used, the period needing attention and the reports you want to understand. Share sample document types through the agreed secure process rather than sending sensitive records to an unverified address.

The first useful outcome is a clear picture of the work: what is available, what is missing, who can answer questions and what the next review should cover.

### 15.3 Travel with clarity.

**Role:** index · **Route:** `/insights/travel-with-clarity`  
**Department:** Travel Assistance · **Format:** PERSPECTIVE  
**Author:** VORDECH Editorial · **Sample date:** 3 December 2026 · **Reading time:** 4 min · **Body words:** 602  
**Image:** `/assets/insights/insights-travel.jpg`  
**Summary:** Better questions lead to clearer travel choices.

Body begins below. In the live article these subsection headings are H2; their H4 depth here only keeps this specification properly nested.

A useful travel enquiry starts before a list of flights. It begins with the purpose of the journey, the dates that matter and the conditions the traveller can accept. Without that context, two options can appear comparable even when one creates a difficult arrival time or an inconvenient connection.

The aim of a travel brief is simple: give the person helping you enough information to compare relevant choices and explain the differences. You do not need a long document. A short, complete note is usually easier to work with than details arriving across several conversations.

#### Separate fixed dates from preferences

Write down the departure and arrival cities, the desired travel period and any event that fixes the schedule. If you must attend a meeting on a particular morning, say so. If the departure day can move, describe the flexibility rather than leaving the other person to guess.

Distinguish an essential condition from a preference. A preferred airport, seat or departure time can be helpful context, but the team needs to know which details should rule an option out. Record the priorities in order so the comparison remains consistent.

#### Describe the whole journey

Include the number of travellers, the intended return or onward plan and any assistance that should be discussed. Ask for the information relevant to the actual itinerary, including airport changes, connection details and baggage arrangements.

When several people are travelling, nominate a contact for consolidating questions and reviewing the proposed details. Keep personal information in the agreed booking channel. A shared planning note can describe the requirements without distributing everyone's documents unnecessarily.

#### Compare the conditions beside the price

Ask for a written breakdown of what an option includes and where its conditions can be checked. Review the stated fare, service charges if applicable, baggage information, change conditions and cancellation terms for the specific offer. Treat an unanswered item as a question to resolve before a decision.

This article does not provide a live fare or an airline policy. Confirm current details with the operating airline and the booking provider for the selected itinerary. An earlier conversation or a similar journey is not a substitute for the terms attached to the actual booking.

#### Check the written details together

Before proceeding, compare the traveller details and itinerary against the information requested by the provider. Review the airports, dates, local departure and arrival times, passenger names and included services. Ask for clarification when a notation or condition is unclear.

Keep a copy of the confirmed itinerary and the relevant contact information somewhere you can retrieve it. If the journey changes, update the shared plan so that the people arranging transfers or meetings are using the same version.

#### An illustrative example

Imagine a traveller going to an industry event. The event begins on Tuesday morning, but the original enquiry only says Tuesday travel. A short follow-up establishes that arrival is needed the previous day, a checked bag is important and a very early departure is acceptable.

Those details change the brief before anyone makes a choice. This fictional scenario illustrates the value of precise requirements; it does not suggest a particular route, fare, connection time or guaranteed travel outcome.

#### Prepare the first conversation

When contacting VORDECH's Travel Assistance team, provide the route, travel window, number of travellers and your most important constraints. Explain what is fixed and what can change. Ask the team to identify any further information needed before comparing options.

A clear enquiry gives the conversation direction. The result should be a written set of choices and open questions that you can review without having to reconstruct the plan from scattered messages.

### 15.4 One brand. Every screen.

**Role:** index · **Route:** `/insights/one-brand-every-screen`  
**Department:** Technology & Digital · **Format:** DESIGN NOTES  
**Author:** VORDECH Editorial · **Sample date:** 3 December 2026 · **Reading time:** 4 min · **Body words:** 616  
**Image:** `/assets/insights/insights-technology.jpg`  
**Summary:** Keep the experience consistent across every screen.

Body begins below. In the live article these subsection headings are H2; their H4 depth here only keeps this specification properly nested.

A website should feel familiar when someone moves from a large monitor to a phone. The layout may change, but the company's language, priorities and interaction patterns should remain recognizable. Consistency comes from decisions that are shared across the site, not from making every page look identical.

Begin with the tasks a visitor needs to complete. They may be learning about a service, comparing relevant information or starting a conversation. The design should help them understand where they are and what the next action will do, whatever screen they use.

#### Define the pieces that repeat

Record the approved colors, typefaces, spacing rules, button treatments and navigation labels. Give each one a purpose. A color used for a primary action should have a clear role; a display typeface should have rules for headings rather than appearing unpredictably throughout body copy.

Document a component's states as well as its default appearance. A link can be idle, hovered or focused. A menu can be open or closed. A form can contain an error. These states are part of the design and should receive the same attention as the opening desktop screen.

#### Keep structure and language coherent

Use headings to communicate the relationship between sections. Name destinations consistently and keep meaningful navigation in a predictable place. W3C's page structure guidance explains how appropriate regions and logically organized headings help people understand and navigate content. [Read the guidance](https://www.w3.org/WAI/tutorials/page-structure/).

Visual changes should not scramble the underlying reading order. A two-column desktop section may become a vertical sequence on a phone, but its introduction still needs to precede the details that rely on it. Check the order with the content in place, not just with empty rectangles.

#### Design for the available width

A smaller screen often needs a different arrangement. A navigation row can become a labelled menu; a complex grid can become a clear sequence; supporting details can wrap onto another line. Keep the information available rather than hiding essential content to make a screenshot look cleaner.

Test the point where a composition stops fitting. A long service name, a translated label or a larger text setting can expose problems that a short placeholder misses. Use actual sample copy early, including the longest heading and the most detailed navigation item.

#### Let movement explain interaction

Motion should follow a specific event and finish in a stable state. A short hover treatment can acknowledge a link. A scroll-linked accent can reinforce a section boundary. Avoid making the visitor wait for repeated effects before they can read or act.

Document what happens when reduced motion is requested and when a browser cannot run an effect. Text, navigation and important images should remain available. The useful content must not depend on a decorative animation completing successfully.

#### An illustrative example

Imagine a company with five departments. On desktop, a broad service index gives each department a clear entry. On mobile, the same entries form a single ordered list with the same names and destinations. Their spacing changes, while the visitor's understanding of the company stays intact.

This fictional example is a design scenario, not a claim about measured conversion results. Its success can be reviewed through concrete tasks: locating a service, reading its information and reaching the intended contact route.

#### Review the whole journey

Before calling a design complete, follow one ordinary journey with a mouse, a keyboard and a touch screen. Open the menu, move between pages, return to the index and check the content at a larger text size.

For a conversation with VORDECH's Technology & Digital team, bring the current website, approved brand assets and the tasks visitors need to complete. Those inputs provide a clearer starting point than a collection of unrelated visual effects.

### 15.5 Keep operations moving.

**Role:** index · **Route:** `/insights/keep-operations-moving`  
**Department:** Truck Dispatch · **Format:** OPERATIONS NOTES  
**Author:** VORDECH Editorial · **Sample date:** 3 December 2026 · **Reading time:** 4 min · **Body words:** 602  
**Image:** `/assets/insights/insights-dispatch.jpg`  
**Summary:** Clear handovers help keep daily operations organized.

Body begins below. In the live article these subsection headings are H2; their H4 depth here only keeps this specification properly nested.

Dispatch coordination involves information moving between people throughout the day. A location changes, a document is requested or an appointment needs clarification. When updates live only in separate calls and messages, the next person must reconstruct the situation before they can respond.

A useful coordination routine makes the current position easy to find. It records what has been confirmed, what remains uncertain and who is responsible for the next action. This article focuses on communication and handovers rather than route planning or regulatory instructions.

#### Keep a current job record

Choose one place for the working record of each job. Include a clear reference, the relevant contacts, confirmed locations and appointments, document links and the latest status. Record the time of a significant update so the team can distinguish current information from an earlier plan.

Separate confirmed details from items awaiting a reply. If a requested appointment has not been acknowledged, label it accordingly. An uncertain detail should not look identical to a verified instruction simply because both appear on the same screen.

#### Name the next action

A status such as pending is incomplete without context. State what is pending, who is handling it and when the record should next be checked. This helps another coordinator continue the conversation without repeating the entire discovery process.

Use a small set of shared labels with clear meanings. Too many similar statuses make the system harder to read. A short explanation beside each label is often more useful than introducing another color that different colleagues interpret differently.

#### Make changes easy to trace

When important information changes, record the revised detail and the source of the update. Keep the relevant history instead of overwriting every earlier note. The team should be able to explain why the current plan differs from the original one.

Decide which changes need direct acknowledgement. Adding a note to a shared record does not necessarily mean the responsible person has seen it. Use the agreed communication channel and record the response when the change affects the next step.

#### Build a short handover

At a shift change, highlight active work, open questions and upcoming actions. Link back to the current record rather than creating a second competing version. The receiving person should be able to identify which items need attention first and whom to contact.

Keep the handover factual. A note saying that a contact has not replied is more useful than an assumption about why. Record an escalation contact and the agreed next check where one exists, without making commitments outside the team's authority.

#### An illustrative example

Imagine a coordinator receives a request to confirm an unloading appointment. The current record contains the original request and contact details, but no acknowledgement. The coordinator marks the confirmation as outstanding, notes the latest attempt to contact the facility and assigns the follow-up to the next shift.

The incoming colleague can see what has already happened and continue from that point. This is a fictional communication example. It does not prescribe driving hours, promise a delivery outcome or replace the carrier's operating and safety procedures.

#### Review the routine with the people using it

Ask coordinators which questions they repeatedly have to ask. Those questions can reveal a missing field, unclear responsibility or a document that is difficult to find. Adjust the process around the work instead of requiring long notes that nobody has time to maintain.

For an initial discussion with VORDECH's Truck Dispatch team, explain the existing coordination process, typical handovers and the information that is hardest to track. A specific example helps define the support required and the boundaries of responsibility before work begins.

### 15.6 Choose the right foundation.

**Role:** index · **Route:** `/insights/choose-the-right-foundation`  
**Department:** Hosting Services · **Format:** PRACTICAL GUIDE  
**Author:** VORDECH Editorial · **Sample date:** 3 December 2026 · **Reading time:** 4 min · **Body words:** 612  
**Image:** `/assets/insights/insights-hosting.jpg`  
**Summary:** Start with the requirements your website actually has.

Body begins below. In the live article these subsection headings are H2; their H4 depth here only keeps this specification properly nested.

Choosing hosting is easier when the website's requirements are written down first. A small information site, an online store and a custom application can ask different things of the service behind them. Comparing package names alone does not explain which option supports the work you need to do.

Web hosting makes website or application files available through internet-connected infrastructure. AWS's introductory explanation describes that basic role and the range of hosting arrangements. [Read the overview](https://aws.amazon.com/what-is/web-hosting/). The practical question for a business is which arrangement fits its application and who will be responsible for keeping it working.

#### Describe the website before the package

Record what the site runs on, which features it needs and where its visitors are expected to be. Note whether it contains an enquiry form, customer accounts, a store, large media files or an application connected to other services. Ask the developer to identify the technical requirements rather than assuming every host supports them.

Describe expected use with the information available. If traffic patterns are unknown, say so. An honest starting estimate is more useful than an invented figure that becomes the basis of a purchase decision.

#### Clarify the responsibilities

Ask who manages the hosting account, website updates, application settings and incident response. A service described as managed still needs a clear written scope. Determine which tasks the provider handles and which remain with the site owner or developer.

Keep business ownership of accounts and access arrangements clear. Record who can authorize changes and how a responsible colleague can regain access if the original contact is unavailable. Avoid relying on one person's private inbox as the only record of an important service.

#### Discuss recovery before it is needed

Ask what is backed up, how often copies are created, how long they are retained and who can request a restore. Clarify whether files, databases and other connected services are covered. Do not assume that the presence of a backup feature answers every recovery question.

Agree how a restoration can be checked without disrupting the live site. The useful discussion is about the process: what information is needed, who acts and how the business confirms that the restored version is the one it expects.

#### Make support and costs understandable

Review the support channels, the stated scope of assistance and the terms attached to the selected service. Ask about renewal costs, optional services, resource limits and what happens if the website's requirements change. Keep the written answers with the account records.

This guide does not rank providers or promise a particular price, performance level or availability. Compare the current terms of the actual offer with the requirements of your site, and ask the responsible technical person to explain any important mismatch.

#### An illustrative example

Imagine a business replacing a simple brochure site with a customer portal. The new application has a database, account access and a different deployment process. Reusing the existing hosting package without reviewing those needs could leave important questions unanswered.

The team prepares a short brief describing the application, access requirements, maintenance responsibilities and recovery process. This fictional example illustrates how to structure a hosting conversation; it is not a claim that a particular hosting category is always the correct choice.

#### Plan for the next handover

Keep a concise record of the chosen arrangement, account owner, renewal dates and support contacts. Ask how website data and configuration can be transferred if the business later changes its provider or technical team.

For a conversation with VORDECH's Hosting Services team, bring the existing site or application details and the responsibilities you want help managing. Clear requirements make it easier to discuss a suitable foundation without buying features that have no defined purpose.

### 15.7 Make complexity clear.

**Role:** index · **Route:** `/insights/make-complexity-clear`  
**Department:** Connected Services · **Format:** PERSPECTIVE  
**Author:** VORDECH Editorial · **Sample date:** 3 December 2026 · **Reading time:** 4 min · **Body words:** 626  
**Image:** `/assets/insights/insights-systems.jpg`  
**Summary:** Break a broad business requirement into clear next steps.

Body begins below. In the live article these subsection headings are H2; their H4 depth here only keeps this specification properly nested.

A broad business request often contains several smaller jobs. A company may ask for a better digital presence while also needing a clearer enquiry process, reliable hosting and a way to organize the information passed to its accounts team. Treating the entire request as one undivided task makes it difficult to agree on the first step.

A useful brief separates the goal, the work needed and the decisions that remain open. It should help different specialists understand their part without losing sight of the result the business wants.

#### State the problem in ordinary language

Begin with what is happening today. Describe the people involved, the task they are trying to complete and the point where it becomes difficult. Include a recent example if you can. A precise account of a repeated problem is more helpful than a list of fashionable features.

Then describe the intended change. For example, a customer should be able to find the relevant service and send an enquiry that reaches the right team. That statement can guide both the visible website and the internal handover behind it.

#### Separate facts, preferences and questions

List what is already known: existing systems, approved brand assets, available content and confirmed deadlines. Keep preferences in a separate part of the brief so they can be discussed. Mark unanswered questions openly rather than filling them with assumptions.

This distinction helps a specialist explain what can be decided now and what depends on more information. It also prevents a provisional idea from becoming an accidental commitment simply because it appeared in an early document.

#### Divide the work by responsibility

Give each work area a clear owner and a defined output. Technology may prepare a website; hosting may address its operating requirements; finance may specify the information needed for a later accounting process. The exact responsibilities should follow the agreed scope.

Record the handovers between those areas. If one task depends on another team's decision, identify the required information and who will provide it. A collection of separate task lists is not enough when the tasks rely on each other.

#### Agree on a useful first version

Choose the smallest complete result that the business can review meaningfully. Complete means that the intended journey works, even if later features are left for another stage. It should not mean a visually finished front page with empty destinations and unanswered operating questions.

Write the review criteria in plain language. A colleague should be able to follow the journey and say whether it behaves as agreed. Keep optional additions visible in a separate list so they do not quietly change the first delivery.

#### An illustrative example

Imagine a company with several specialist departments creating a compact website. The first version needs to explain the company, introduce each department, share useful articles and route enquiries to a contact process. A customer account area is discussed but is not part of that initial journey.

The team records the decision, assigns the required content and agrees how each enquiry is handled. This fictional example demonstrates a way to define scope. It does not describe a completed VORDECH engagement or claim a measured business result.

#### Keep decisions close to the work

Use a short decision log containing the question, the agreed answer, the responsible people and any effect on scope or timing. Update it when the decision changes. A clear record reduces the need to revisit the same conversation with each new person joining the work.

When approaching VORDECH, bring the goal and the part of the process that feels hardest to explain. The first conversation can identify the relevant departments, clarify the open questions and establish an understandable next step. A useful brief turns a large request into work that people can discuss, review and carry forward.

## 16. Sample asset gallery and package handoff

The previews below identify the exact supplied sample photographs. The actual website must crop them into the prescribed frames and add the specified live text, plates and scrims. A preview is not a screenshot of the finished VORDECH page.

### Connected Services — feature

![Monitor and laptop on a desk with a keyboard and desk lamp.](https://images.unsplash.com/photo-1669151081163-06dfe035aa98?auto=format&fit=crop&w=1600&q=85)

Pramod Tiwari / Unsplash · [Source](https://unsplash.com/photos/a-desk-with-a-laptop-and-a-monitor-QnYIGkUdc1o) · Local path: `/assets/insights/insights-feature-systems.jpg`

### Finance & Accounting — finance

![Calculator, pen and financial paperwork arranged on a dark desk.](https://images.unsplash.com/photo-1772588627474-ae6acc69ac42?auto=format&fit=crop&w=1600&q=85)

Kelly Sikkema / Unsplash · [Source](https://unsplash.com/photos/calculator-and-papers-in-a-folder-on-a-dark-surface-_1QHMYHNeN0) · Local path: `/assets/insights/insights-finance.jpg`

### Travel Assistance — travel

![Passenger aircraft parked beside an airport terminal on a wet apron.](https://images.unsplash.com/photo-1718812178582-90bd3d799a34?auto=format&fit=crop&w=1600&q=85)

Sherman Kwan / Unsplash · [Source](https://unsplash.com/photos/a-large-jetliner-sitting-on-top-of-an-airport-tarmac-cMK3GmOXjik) · Local path: `/assets/insights/insights-travel.jpg`

### Technology & Digital — technology

![A scheduling interface displayed on a laptop and smartphone on a desk.](https://images.unsplash.com/photo-1790976158663-ccc651ef9805?auto=format&fit=crop&w=1600&q=85)

Vagaro / Unsplash · [Source](https://unsplash.com/photos/laptop-and-smartphone-with-scheduling-calendar-tDiKyOkmv-s) · Local path: `/assets/insights/insights-technology.jpg`

### Truck Dispatch — dispatch

![Freight truck travelling on a highway through a hilly landscape.](https://images.unsplash.com/photo-1563380362065-5a92d7d1c3a8?auto=format&fit=crop&w=1600&q=85)

Scott Horn / Unsplash · [Source](https://unsplash.com/photos/freight-truck-on-highway-l9U4QP8BEVk) · Local path: `/assets/insights/insights-dispatch.jpg`

### Hosting Services — hosting

![Rows of network and server equipment with cables inside a technical room.](https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?auto=format&fit=crop&w=1600&q=85)

Kevin Ache / Unsplash · [Source](https://unsplash.com/photos/a-rack-of-servers-in-a-server-room-2JJ3wBHu4_0) · Local path: `/assets/insights/insights-hosting.jpg`

### Connected Services — systems

![Colorful planning notes arranged on a white presentation board.](https://images.unsplash.com/photo-1676277757211-ebd7fdeb3d5b?auto=format&fit=crop&w=1600&q=85)

Walls.io / Unsplash · [Source](https://unsplash.com/photos/a-white-board-with-sticky-notes-attached-to-it-BuD00MfwvFY) · Local path: `/assets/insights/insights-systems.jpg`

### Package contents

| Path in ZIP | Purpose |
| --- | --- |
| `DESIGN.md` | This complete strict specification, sample blog bodies and source gallery |
| `assets/insights/*.jpg` | Seven downloaded 1600px-wide sample photographs |
| `content/insights/*.md` | Seven full articles with frontmatter; one file per required slug |
| `data/insights.json` | Seven ordered records with complete body text, routes, SEO fields and image metadata |
| `data/image-manifest.json` | Exact image paths, intrinsic dimensions, focal positions, sources, credits and hashes |
| `SOURCES.md` | Source audit, image provenance and editorial source links |
| `README.md` | Import instructions and completion checklist |

**Completion gate for the future frontend:** all P01–P27 patterns, all seven articles, all seven decoded images, exact grid order, matching image/glitch crops, functional contact and navigation links, tested responsive transitions and reduced-motion states. The current package's files and mappings have been checked; a rendered frontend and screenshot/motion comparison remain the implementing builder's work.
