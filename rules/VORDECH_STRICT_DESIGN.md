# VORDECH — Strict Homepage Design & Motion Specification

**Reference:** [gptagency.io](https://gptagency.io/) · [native English homepage](https://gptagency.io/en)  
**Opening image:** [Client-supplied hero screenshot](https://chatgpt.com/library?file_id=libfile_062e9913ffd481919cda00610d478e91&account_id=personal)  
**Audited:** 30 November 2026  
**Deliverable:** implementation specification, not a built or deployed website.  
**Service scope confirmed by the client:** Finance & Accounting, Technology & Digital, Travel Assistance, Truck Dispatch.

## 1. Binding design direction

Recreate the reference homepage for **VORDECH**. Preserve its visual system, section sequence, scroll storytelling, typography, sizing rules, colors, whitespace, rounded forms, transitions, and interaction behavior. This is a fidelity brief, not an invitation to redesign the page.

The supplied **1426 × 770** hero screenshot is the visual authority for the opening viewport. The inspected live homepage, CSS, and JavaScript are the authority for behavior and the rest of the page. Use the measured values below instead of estimating animation settings from a still image.

The current English page and the supplied screenshot have different English wording and language-selection states. The screenshot shows DE selected; the inspected native English page selects EN. Treat their text wrapping as content-dependent. The source also contains an eyebrow above the hero heading, which is not visible in the supplied crop. Do not interpret its absence in that crop as proof that the component does not exist.

**Locked:** Fraunces headings; system sans-serif body; IBM Plex Mono labels/buttons; navy opening and closing scenes; warm paper middle; lime accent; floating pill navigation; centered text hero; five scroll scenes; animated prompt swarm and reply; particle-to-gauge transition; charts and statistics sequence; dashboard/process scene; timeline/CTA scene; service cards; three status rows; five FAQs; asymmetrical paper footer inside a dark frame.

**VORDECH adaptations:** brand name and logo, copy, link destinations, and four department cards instead of the reference's three service cards. Keep the original desktop card width by using a two-by-two department grid. Preserve every card's typography, padding, radius, and hover behavior. Keep the separate three-step process scene at three steps.

Do not introduce a photo hero, background video, rotating globe, 3D object, logo marquee, carousel, pricing section, testimonial wall, extra gradients, dashboard navigation, or a different cursor. No homepage photo/video is needed to reproduce this reference. The blue-glow pointer visible in the audit browser is not established as a website effect and must not be added.

Earlier VORDECH suggestions for Sora/Manrope, cobalt blue, and a conventional corporate homepage are superseded by this brief.

## 2. Audit evidence and limits

| Evidence | What was established |
| --- | --- |
| Client screenshot | Hero color samples, first-fold composition, approximate visual anchors at 1426 × 770 |
| Live English homepage, desktop viewport 1363 × 936 CSS px | Full desktop scroll story, header collapse, light/dark transitions, charts, service/status sections, FAQ opening, footer |
| Delivered HTML and CSS | Exact font declarations, fluid sizes, spacing, breakpoints, card geometry, SVG geometry, CSS keyframes |
| Delivered homepage/layout JavaScript | GSAP/ScrollTrigger/ScrollSmoother configuration; timeline values; reveal triggers; header threshold; mobile branching; reduced-motion behavior |
| Current VORDECH website plan and client confirmation | Five departments; specialist-brand relationships described in the plan; compact company/enquiry purpose |

Desktop behavior was inspected in a live browser. Mobile rules below were extracted from the source; they have not been visually verified on a physical mobile device. The new VORDECH copy has not yet been rendered, so its final line breaks require implementation QA. No performance score, real-device frame-rate result, or pixel-perfect completed build is claimed.

Source build identifiers, useful if the reference changes:

- [Global CSS](https://gptagency.io/_next/static/css/fb455425b2dfa0ed.css)
- [Font CSS](https://gptagency.io/_next/static/css/17f9bc2a45a2c57d.css)
- [Homepage motion](https://gptagency.io/_next/static/chunks/app/%5Blocale%5D/page-3834baa59f593d7c.js)
- [Shared layout behavior](https://gptagency.io/_next/static/chunks/app/%5Blocale%5D/layout-7bfc2444498e389d.js)

These are audit references, not production dependencies. Reimplement components locally; do not hotlink the reference's scripts, analytics, forms, or branded assets.

## 3. Content and navigation map

Keep the company name consistently **VORDECH**. Use the supplied VORDECH logo when available. No VORDECH logo asset was supplied with this request: until provided, use a text wordmark in the reference's mono treatment, reserving the same compact logo footprint. Do not label the reference agency's logo as VORDECH.

### Departments

| Department | Proposed homepage card copy | Destination |
| --- | --- | --- |
| Finance & Accounting | Bookkeeping, reconciliations, and accounting support for businesses and professional firms. | `/services#finance` |
| Technology & Digital | Websites, applications, design, and digital services built around your business goals. | `/services#technology` |
| Travel Assistance | Help with flight enquiries, travel arrangements, and rewards options through the relevant team. | `/services#travel` |
| Truck Dispatch | Dispatch communication, load coordination, documentation, and operational support. | `/services#dispatch` |
| Hosting Services | Hosting and ongoing support for your website or application, matched to your requirements. | `/services#hosting` |

These routes are implementation targets, not claims that the pages already exist. For a homepage-only build, route cards to a working service-aware enquiry flow until the services page exists.

### Header slots

| Reference slot | VORDECH label | Target |
| --- | --- | --- |
| First text link | About Vordech | `/about` |
| Second text link | How we work | `/#how-we-work` |
| Third text link | Services | `/#services` |
| Fourth text link | Our brands | `/about#brands` |
| Fifth text link | Support | `/contact?intent=support` |
| Sixth text link | Contact | `/contact` |
| Additional wide-screen secondary CTA | Consultation | `/contact` |
| Primary header CTA | Discuss requirements | `/contact` |

Retain the six-link rhythm and the primary CTA. Preserve the language-pill component's dimensions and active-state styling if multiple real locales are implemented. VORDECH's current scope is English: render an EN indicator in that footprint until a second maintained locale exists. Do not ship a DE or UR switch that does nothing. A new locale is a content expansion, not an animation dependency.

### Proposed hero content

**Eyebrow:** `FIVE SPECIALIST DEPARTMENTS. ONE COMPANY.`

**H1:** `Your business deserves more than scattered services. One connected team, built around you.`

**Supporting copy:** `Finance, technology, travel and dispatch — connected through VORDECH, with the right team for every next step.`

**Buttons:** `DISCUSS REQUIREMENTS` → `/contact`; `OUR SERVICES` → `/#services`.

**Scroll label:** `SCROLL — THIS IS HOW IT STARTS`.

Keep the body near the reference's three-line desktop density. Do not add department chips, icons, badges, or a second content column inside the hero.

## 4. Exact visual tokens

Use a 16px root for the rem conversions in this document. Do not apply a global 62.5% font-size reset.

### Base light theme

```css
:root {
  --paper: #f0eee7;
  --surface: #f8f6f0;
  --surface-sunken: #e7e4da;
  --line: #d7d3c7;
  --line-strong: #c3bfb1;
  --ink: #191a1e;
  --ink-soft: #45443f;
  --ink-muted: #6d6a60;
  --signal: #9cc41c;
  --signal-bright: #b4de2c;
  --signal-ink: #556e0d;
  --highlight: #b4de2c6b;
  --signal-wash: #9cc41c1f;
  --depth: #27346b;
  --depth-soft: #47548c;
  --series-1: #394257;
  --series-2: #566074;
  --series-3: #747d8f;
  --series-4: #949bab;
  --series-5: #b3b8c2;
  --series-6: #cdd0d7;
  --good: #5f8a12;
  --warn: #b9822a;
  --crit: #c1453b;
  --r-xs: 4px;
  --r-sm: 8px;
  --r-md: 12px;
  --r-lg: 18px;
  --r-bubble: 20px;
  --r-pill: 999px;
  --sp-1: 4px;
  --sp-2: 8px;
  --sp-3: 12px;
  --sp-4: 16px;
  --sp-5: 24px;
  --sp-6: 32px;
  --sp-7: 48px;
  --sp-8: 64px;
  --sp-9: 96px;
  --shadow-sm: 0 1px 2px #191a1e0f, 0 1px 3px #191a1e0d;
  --shadow-md: 0 4px 12px #191a1e14, 0 2px 4px #191a1e0d;
  --shadow-lg: 0 18px 48px #191a1e24;
  --ring-focus: 0 0 0 3px var(--signal-bright);
  --ease-out: cubic-bezier(.16, 1, .3, 1);
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);
  --ease-spring: cubic-bezier(.34, 1.56, .64, 1);
  --dur-fast: .16s;
  --dur-base: .32s;
  --dur-slow: .64s;
}
```

### Dark storytelling sections

```css
.scene-dark {
  --scene-bg: #0f1322;
  --ink: #f1efe8;
  --ink-soft: #b9bdcf;
  --ink-muted: #7d8299;
  --line: #262c47;
  --line-strong: #343b5e;
  --surface: #171c31;
  --surface-sunken: #10142a;
  --highlight: #b4de2c4d;
  --signal-ink: #c7ec4b;
  background: var(--scene-bg);
  color: var(--ink);
}
```

The hero background sampled directly from the supplied image is **#0F1322**. The heading is **#F1EFE8**, primary button **#9CC41C**, observed header composite **#D9D8D3**, and the marker at that captured animation phase **#415025**. The header and marker are composited/animated colors: reproduce their underlying CSS rather than hard-coding the sampled composite as their permanent fill.

The reference also supports OS dark mode. Preserve its base-theme override if reproducing that behavior; run screenshot comparison in light OS mode so the middle scenes remain warm paper:

| Token | OS dark value |
| --- | --- |
| paper / surface / sunken | `#16171b` / `#1e2025` / `#101114` |
| line / strong line | `#2d2f36` / `#3b3e46` |
| ink / soft / muted | `#f1efe8` / `#c9c6bd` / `#918d83` |
| signal / bright / signal ink | `#b4de2c` / `#c7ec4b` / `#cdee5b` |
| highlight / signal wash | `#b4de2c42` / `#b4de2c1a` |
| depth / depth soft | `#7f8dd6` / `#5866a8` |
| series 1–6 | `#d5d8df`, `#aeb2bd`, `#888d9a`, `#686d79`, `#4c515c`, `#383c45` |
| good / warn / critical | `#a7d129` / `#d6a54a` / `#e0685d` |
| small / medium / large shadow | `0 1px 2px #0006` / `0 4px 14px #00000073` / `0 20px 52px #0009` |

The explicit navy-scene token overrides still apply inside those scenes. Do not make every section navy.

## 5. Typography — exact roles and fluid scale

| Role | Font | Weight / behavior |
| --- | --- | --- |
| H1, H2, H3, large footer equation, service-card numbers | **Fraunces**, variable normal face | `560`; heading line-height `1.08`; tracking `-.01em`; `text-wrap: balance` |
| Paragraphs, navigation, FAQ questions, chat text | `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | Body normal; body line-height `1.65`; element overrides below |
| Wordmark treatment, labels, buttons, score/chart labels | **IBM Plex Mono** | Load `400` and `600`; some CTA rules request `700` and may synthesize it, matching the source |

Do not substitute Playfair Display, Times, DM Serif, Inter, Poppins, Manrope, or Source Sans as the primary faces. Georgia/Times are fallback faces only. System body text will differ slightly between Windows and Linux/macOS; compare identical OS/browser environments when judging line wrapping.

```css
:root {
  --font-display: "Fraunces", "Fraunces Fallback", ui-serif, Georgia, serif;
  --font-mono: "IBM Plex Mono", "IBM Plex Mono Fallback", ui-monospace, "SF Mono", monospace;
  --font-body: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --step--1: clamp(.78rem, .76rem + .1vw, .84rem);
  --step-0: clamp(.95rem, .92rem + .15vw, 1.05rem);
  --step-1: clamp(1.15rem, 1.08rem + .35vw, 1.35rem);
  --step-2: clamp(1.4rem, 1.28rem + .6vw, 1.8rem);
  --step-3: clamp(1.85rem, 1.6rem + 1.2vw, 2.6rem);
  --step-4: clamp(2.4rem, 1.9rem + 2.4vw, 3.8rem);
  --step-5: clamp(3rem, 2.2rem + 4vw, 5.5rem);
}
```

The homepage H1 **does not use step-5**. Its actual rule is below. This distinction matters.

| Element | Exact source rule | At 1426px width, 16px root |
| --- | --- | --- |
| Hero H1 | `clamp(2.2rem, 5.2vw, 4.6rem)`; max-width `18ch` | **73.6px**, line-height **79.488px** |
| Hero paragraph | `--step-1`; max-width `44ch` | **21.6px**, line-height **35.64px** |
| Story H2, chart/process scene | `clamp(1.7rem, 1.2rem + 2.4vw, 3rem)` | **48px** |
| Score-caption H2 | `clamp(1.6rem, 1.2rem + 2vw, 2.8rem)` | **44.8px** |
| Main lower-section H2 | `--step-4` | **60.8px** |
| Service-card H3 | `--step-2`; max-width `14ch` | **28.8px** |
| Process-card H3 | `--step-1` | **21.6px** |
| Finale title | `clamp(1.8rem, 1.2rem + 2.8vw, 3.4rem)`; max `min(24ch,92vw)` | **54.4px** |
| General verdict | `clamp(1.6rem, 1.1rem + 2.6vw, 3.2rem)`; italic; line `1.25` | **51.2px** |
| Finale italic subline | `clamp(1.3rem, 1rem + 1.6vw, 2.2rem)` | **35.2px** |
| Typed question | `clamp(1.35rem, 1rem + 2.2vw, 2.5rem)`; weight `550`; line `1.3` | **40px** |
| Typed answer | `clamp(1rem, .9rem + .5vw, 1.3rem)`; line `1.65` | **20.8px** |
| Giant metric | `clamp(3.4rem, 2rem + 9vw, 10rem)`; mono `600`; line `1` | **160px** |
| Body text | `--step-0` | **16.8px** |
| Eyebrow | `.7rem`; tracking `.14em`; uppercase | **11.2px** |
| Scene note | `.7rem`; tracking `.12em`; uppercase | **11.2px** |
| Button | `.74rem`; tracking `.08em`; uppercase | **11.84px** |
| Footer equation | `clamp(2.2rem, 5.8vw, 4.8rem)`; line `1.04`; tracking `-.015em` | **76.8px** |

Measured live at **1363px**: H1 `70.876px`, line-height `76.5461px`; body `16.7645px`; service H3 `28.658px`. These confirm the fluid formulas rather than a fixed 72px desktop heading.

Load the normal Fraunces variable face, IBM Plex Mono 400/600, and `font-display: swap`. Do not load an unrequested italic font variant just to change the source's synthesized italic appearance. Refresh scroll measurements after `document.fonts.ready`.

## 6. Shared layout and opening screenshot calibration

- Global box sizing: `border-box`; body margin zero; font smoothing antialiased.
- Main content wrapper: maximum **1100px**, including **24px** horizontal padding on each side. Inner usable width at that maximum: **1052px**.
- Scene stage: flex column, centered both axes, gap **24px**, min-height **100svh**, padding **64px 24px**, relative, overflow hidden. Direct children max-width `min(1100px,100%)`.
- Header is fixed outside the smooth-scrolling content wrapper.
- Standard lower section: vertical padding `clamp(72px,9vw,128px)`.
- Lower-section heading group: max-width **42ch**, centered; bottom margin **48px**. H2 top margin **16px**. Intro paragraph top margin **18px**.
- Section separator: 1px line, width `min(1100px, calc(100% - 48px))`, centered; fade transparent → line at 20% → line at 80% → transparent.
- Do not assign arbitrary 800px heights to scenes. Stage height and scroll-runway height are different values.

### Supplied screenshot anchors

These are approximate image-coordinate targets, not falsely precise DOM measurements:

| Feature | Screenshot target |
| --- | --- |
| Header silhouette | x ≈ 40, y ≈ 15, width ≈ 1346, height ≈ 70 |
| H1 visible glyph area | y ≈ 120–420; four lines centered around x ≈ 713 |
| Highlight rectangle | x ≈ 873, y ≈ 345, width ≈ 139, height ≈ 95 |
| Supporting paragraph | y ≈ 468–557; three centered lines |
| Button row | y ≈ 591–639; primary ≈ 219px wide, secondary ≈ 145px; gap ≈ 12px |
| Scroll label | y ≈ 698 |
| Chevron | centered near x ≈ 713, y ≈ 738 |

The audited source header is max-width **1320px**, height **68px**, top **14px**. It is slightly different from the supplied raster. Implement source values first; for the final screenshot-led desktop calibration, use a header width of `calc(100% - 80px)` capped at **1346px**, height **70px**, and top **15px** at the 1426px comparison width. Restrict that calibration to desktop widths where it fits; keep the responsive and collapsed rules below. Record this deliberate screenshot override rather than silently claiming the two sources are identical.

The opening hero is typography-led. Match its spatial density before tuning the lower page. Button labels may change their intrinsic width; retain source padding and use the screenshot's 219px / 145px as desktop minimum widths for the two hero buttons if required for the composition.

## 7. Header, buttons, and navigation interactions

### Header geometry

| State | Rule |
| --- | --- |
| Normal desktop | fixed top `14px`; outside padding `0 16px`; z-index `40`; inner max `1320px`, height `68px`, padding `0 10px 0 26px`, radius `999px` |
| Material | 90% paper mixed with transparent; backdrop blur `12px`; 1px `--line`; shadow `0 12px 34px #1f1d1a1f` |
| Collapse trigger | actual scroll position **greater than 28px** |
| Collapsed | height `54px`; padding `0 8px 0 20px`; shadow `0 8px 24px #1f1d1a24` |
| Transition | height, padding, shadow, background: `.32s cubic-bezier(.16,1,.3,1)` |
| Logo text | `.92rem`; bold part `600`, tracking `.02em`; icon gap `11px`; collapsed `.84rem`, icon `22 × 22px` |
| Desktop links | `1.02rem`; padding `8px 12px`; nav gap `4px`; muted dark text |
| Collapsed links | `.9rem`; padding `7px 11px` |
| Header primary CTA | `.76rem`; padding `12px 22px`; collapsed `.68rem`, padding `9px 17px` |

Navigation underline is a shallow curved SVG stroke, not a straight CSS border: viewBox `0 0 100 8`, curve `M2 6 Q50 1 98 6`, lime stroke `2.2px`, round caps, pathLength `1`. Animate dash offset `1 → 0` in **.62s**, easing `cubic-bezier(.22,1,.36,1)`. The active link retains the drawn line, signal-ink color, and weight `600`.

Language pill: border `1px --line-strong`; padding `3px`; internal gap `2px`; horizontal margin `6px`; `.68rem` mono with `.05em` tracking. Each locale has padding `5px 9px`, line-height `1`, radius `999px`; active fill is ink, active text paper.

### Buttons

- Inline flex, centered, gap 8px; padding **13px 22px**; radius **999px**; 1px border; mono uppercase **11.84px**, tracking `.08em`.
- Primary: lime background, text `#14170a`, weight 700, resting shadow `0 1px 2px #191a1e1f`.
- Primary hover: translateY **−2px**, bright lime, shadow `0 10px 26px` with signal at 42% opacity. Movement/color use **.16s** ease-out; shadow **.32s**.
- Primary press: return to y=0 and resting shadow.
- Secondary: transparent, 1px strong border, ink text. Hover fills ink, text becomes paper, rises −2px, medium shadow. Inside navy scenes, hover text becomes the navy scene background.
- Focus: visible 3px lime-bright ring. Do not suppress keyboard focus.

Do not apply magnetic pointer tracking, elastic button physics, or continuous button pulsing; none is required by the audited source.

## 8. Page structure — preserve this order

| Order | Scene/section | Surface | Scroll behavior |
| --- | --- | --- | --- |
| 01 | Hero → floating prompts → typed conversation → verdict | Navy | One pinned narrative scene |
| 02 | Particles converge → large progress gauge | Navy morphs to paper | One pinned scene |
| 03 | Line chart → three oversized facts → horizontal bars | Paper | One pinned scene |
| 04 | Two-panel dashboard → three process cards | Paper | One pinned scene |
| 05 | Why VORDECH → timeline → enquiry CTA | Paper morphs to navy | One pinned scene |
| 06 | Five department cards | Paper | Ordinary flow with individual reveals |
| 07 | Three status/example rows | Paper | Ordinary flow with reveals |
| 08 | Five FAQ rows | Paper | Ordinary flow; native accordion |
| 09 | Closing statement and two CTAs | Navy | Ordinary flow with reveal |
| 10 | Large paper footer card inside asymmetrical dark frame | Paper + charcoal | Ordinary flow; ambient CSS effects |

The first row contains several visual moments but is **one** pinned scene. There are **five** scroll scenes, not six separate pins for the opening sequence.

### Scene 01 — hero and conversation

Hero title group: vertical flex, centered, **24px gap**. H1 width `18ch`; lede width `44ch`; CTA row wraps with **12px gap**. Scroll-note top margin **24px**. The screenshot is the first-fold composition target.

When scrolling, this title group disappears into a navy scene of floating question bubbles. The bubbles are ordinary HTML text, not a canvas or background image. Use 12 VORDECH-related prompts on desktop, with the first six already spanning all five departments for mobile:

1. who can handle our monthly bookkeeping?
2. who can build our new business website?
3. can someone help with our flight enquiry?
4. who can support our truck dispatch?
5. where should we host our application?
6. can one company connect the right teams?
7. who can help reconcile our accounts?
8. can we improve our online presence?
9. who can explain our travel rewards options?
10. can we get help with dispatch paperwork?
11. who can redesign our service website?
12. who can turn our requirements into a plan?

Bubble treatment: dark surface, 1px scene line, soft text, max-width `30ch`; padding `10px 16px`; font `clamp(.78rem,.7rem + .5vw,1rem)`; radius `18px 18px 6px`, alternating `18px 18px 18px 6px`; shadow `0 12px 40px #00000059`.

Swarm note: centered at top **92px**, z-index 3, max-width `92vw`, lime text, lime border at 28%, navy at 72% opacity, blur 6px, pill radius, padding `6px 18px`.

The swarm clears, then a lime question types in above a dark answer panel. Proposed question: **“who can connect the right services for my business?”** Source label becomes **VORDECH**, not ChatGPT. The answer is authored company copy, not a fabricated AI endorsement:

> Start with your requirement. VORDECH connects you with the relevant specialist team:
>
> 1. Finance, accounting and dispatch support.
> 2. Technology and digital services.
> 1. Finance, accounting and dispatch support.
> 2. Technology, digital services and hosting.
> 3. Flight enquiries and travel assistance.
>
The three lines preserve the source's three highlighted answer items. The four individual departments appear separately in Section 06. Three floating tags can read **Business support**, **Technology & digital**, **Travel assistance**.

Question geometry: max-width `min(23ch,92vw)`; padding `clamp(20px,3vw,40px) clamp(28px,4vw,56px)`; radius `34px 34px 10px`; lime background; text `#14170a`; shadow `0 24px 80px #9cc41c38`; align to the right.

Answer geometry: max-width `min(72ch,94vw)`; padding `clamp(22px,3vw,44px) clamp(24px,3.4vw,52px)`; radius `28px 28px 28px 10px`; surface fill; 1px line; large shadow; align to the left. Conversation container width `min(980px,100%)`, gap **24px**. Animated overlay inset is `72px 0 0`, padding `clamp(16px,4vw,48px)`.

Answer label: mono `.68rem`, tracking `.14em`, uppercase; margin-bottom **14px**; green dot **8px**; gap **8px**. Answer list: decimal, gap **8px**, margin `14px 0 0`, padding-left `1.5em`; item padding-left 4px. Highlight radius 4px, padding `.02em .18em`, weight 600, width revealed by a CSS custom property.

Floating tag: padding `12px 18px`; radius 14px; 1px strong border; 3px lime left border; `.95rem` weight 600; shadow `0 20px 60px #00000073`; label `.58rem`. Hide these three extra tags on the ≤820px scene variant.

Verdict: **“The right team changes what happens next.”** Center over the dimmed conversation, italic Fraunces, max-width `min(22ch,92vw)`. Reveal individual words with the audited choreography below.

### Scene 02 — particle/gauge transition

Keep the exact visual construction: scattered lime dots converge near the center, the background turns paper, the gauge appears and draws, the number counts up, and the caption arrives.

Gauge SVG viewBox **`0 0 210 203.7`**. Track radius approximately **77.7 SVG units**, stroke approximately **15.96**, rounded caps, with a 270-degree open-bottom arc and small radial tick marks. Main number: mono 600, **52.5 SVG units**; unit label **11.55**, tracking `.14em`. SVG width `min(58vh,520px,88vw)`.

For geometry calibration, the source value arc has path length **148**, value **40.19**, and the integer counter ends at **40**. Preserve this as a clearly labelled **illustrative progress** graphic unless verified VORDECH case data is supplied. Caption: **“A clearer view of progress.”** Supporting copy should explain agreed scope and visible next steps. Do not present the reference agency's visibility score as VORDECH's result.

Particles: **34 desktop / 18 mobile**, 12 × 12px, circular, lime with 3px signal-wash halo, initially anchored top 40% / left 50% of the scene. Random spread and animation values are defined in Section 10.

### Scene 03 — chart, facts, and bars

Centered note and serif heading above a wide line chart. Chart container width `min(1200px,96vw)`, bounded by the stage's 1100px child limit. SVG viewBox **560 × 250**. Chart line: lime, stroke **2.5**, round joins; subtle lime area fill, mono labels, muted grid. Six plotted points; source path length **514**. Source path coordinates for visual calibration are `(38,187.5)`, `(138.4,171.8)`, `(238.8,146.7)`, `(339.2,136.4)`, `(439.6,106.7)`, `(540,84)`.

Use neutral milestone labels rather than copying the reference's date-specific business claims. Any unchanged numerical graph must visibly say **“Illustrative workflow — not company performance data.”** That text belongs in the small chart caption position. A completed real-case graph can replace it later using the same geometry and animation system.

Then dim the chart into the background and show three oversized facts, one at a time:

| Fact | Supporting text | Basis |
| --- | --- | --- |
| `05` | Specialist departments, connected through VORDECH. | Confirmed service scope |
| `01` | One starting point for your enquiry. | This site's enquiry flow |
| `03` | Understand. Plan. Deliver. | The three-step process defined here |

Giant figure: mono 600, tracking −.02em, line-height 1; centered caption max-width **34ch** at step-1; small mono source/context label `.66rem`, tracking `.08em`. Do not import the reference's audience-size percentages or use invented client, revenue, uptime, or satisfaction statistics.

Finish with seven horizontal bars over the dimmed chart, using the same staggered entrances and scaleX drawing. The source's calibration values are **16.5, 13.7, 12.4, 11.5, 10.6, 10.0, 8.3**, with the second row lime and the others the six series grays. For a VORDECH preview, present these only as an **illustrative workflow** with neutral stage labels; they are not market share, customer outcomes, or rankings. Production data must come from an actual approved example.

Bar block width `min(820px,94vw)`, inner SVG max **760px**, centered; SVG viewBox **560 × 246**. Each track starts at x185, has width315, height18, radius6; row y positions are 9,43,77,111,145,179,213. Value-fill widths in source SVG units are **300,250.1,225.6,210.1,193.6,181.5,151.3**. Labels sit at x0; value labels align right at x560; default label size11.5 SVG units, with the source overriding SVG text to18px at ≤820px. Keep all seven rows for animation parity.

### Scene 04 — dashboard and three process cards

Heading: **“The right team. A clear next step.”**

Dashboard width `min(1020px,94vw)`, radius **18px**, 1px line, overflow hidden, shadow **`0 40px 120px #191a1e47`**. Two neutral SVG panels in a **1 : 1.4** grid, gap **16px**; left is a gauge, right a rising line/area diagram. Each SVG uses a **400 × 220** viewBox and a rounded inset surface. These diagrams are illustrations, not screenshots of an existing VORDECH application.

Under it, three process cards in equal columns, gap **16px**, same total max width **1020px**. Card padding **24px**, radius **18px**, surface fill, 1px line. Number `.7rem` mono with `.12em` tracking; H3 step-1 with 8px vertical margins; body `.94rem`.

| Step | Title | Copy |
| --- | --- | --- |
| 1 | Understand the requirement | Tell us what you need. We identify the relevant department and the information needed to begin. |
| 2 | Agree the next steps | The specialist team discusses scope, responsibilities, and a practical way forward. |
| 3 | Deliver with clarity | Work proceeds against the agreed scope, with communication and support suited to the service. |

Place the `how-we-work` anchor on this section. Anchor navigation must account for the fixed header and the pinned wrapper.

### Scene 05 — final story scene and input CTA

Keep the paper-to-navy transition. Proposed heading: **“Your next step should bring things together. Start with the team built around your requirements.”** Italic secondary line: **“Five departments. One place to begin.”**

Timeline SVG viewBox **900 × 90**, width 100%, max-width **900px**, bottom margin **32px**. Horizontal line runs x=20 to 880 at y=50, length **860**, stroke 2. First gray dot centered x=220/y=50, r=7; second lime dot x=700/y=50, r=9. Top-left and bottom-right labels use mono 12 SVG units. VORDECH labels: **“Your requirements”** and **“A clear next step with the right team”**. This is a process diagram, not a dated historical claim.

CTA block max-width **560px**, centered. H3 step-2 with 8px bottom margin. Body max-width **46ch**, bottom margin **22px**. Input/button row gap **10px**; input padding **14px 22px**, 1.5px strong border, pill radius. On focus use the lime border and focus ring.

Heading: **“Tell us what you need.”** Input placeholder: **“What is your business called?”** Button: **“START A CONVERSATION”**. The field must have a real accessible label. Continue to the local contact flow with the business name retained; typing a name alone must not show a false “enquiry sent” result. Do not send to the reference agency's form endpoint.

### Section 06 — five departments, source card styling

Eyebrow: **“WHAT WE DO”**. Heading: **“Five departments. One connected company.”** Use the department table in Section 3, numbered **01–05**.

Each card is a full clickable link with min-height **264px**, padding **32px**, bottom padding **54px**, radius **18px**, 1px line, surface fill, small shadow. Let actual content set equal row heights; min-height is not a forced final height.

Number: Fraunces 560, `clamp(2.1rem,1.7rem + 1.4vw,3rem)`, line-height 1, tracking −.02em, strong-line color, bottom margin 16px. Small mono department descriptor margin-bottom 8px. H3 step-2, max-width 14ch, bottom margin 12px. Body step-0. Arrow **→** is mono 1.15rem, right 32px, bottom 24px.

Hover: card rises **3px**, border becomes lime, medium shadow; number becomes lime; arrow shifts **6px right** and becomes signal-ink. Retain the source's fast card transform/border transition and base .32s number/arrow transition.

At desktop, preserve the source's approximately **334.67px** card width inside the 1052px usable wrapper. Implement a six-track grid with 24px gaps; each card spans two tracks. Cards four/five start on tracks two/four. This centers the final pair without widening them. At ≤820px, use one column and reset all explicit starts/spans. Do not squeeze five cards across one desktop row.

### Section 07 — three status rows

Keep the source's centered introduction and three vertically stacked rows, not a new testimonial component. Proposed title: **“A clearer way to move forward.”** Treat the rows as examples of how requirements can be organized, not client testimonials.

| Row | Label | Text | Visual state |
| --- | --- | --- | --- |
| 1 | CONNECTED | A defined requirement, a relevant team, and an agreed next step. | Three lime bars; solid surface |
| 2 | SEPARATE | Individual services are in place, with coordination still to resolve. | First two bars lime; third gray |
| 3 | UNCLEAR | Scope, responsibility, or the next step has yet to be defined. | Gray bars, dashed outline, subdued text |

Container max-width **860px**, gap **24px**. Row: grid `auto 1fr`, gap **24px**, padding **24px 32px**, radius **18px**, 1px line. Signal icon: 42px tall, three bars each 8px wide, 5px gap, radius 2px; heights 42%, 70%, 100%.

Metadata: `.66rem` mono, `.1em` tracking, uppercase, gap `6px 10px`, bottom margin 12px. Main sentence: step-1, line-height 1.55, max-width 44ch.

Normal hover rises −3px with medium shadow and stronger border in .32s ease-out. Third row's resting opacity is .6, transparent background, dashed border, muted sentence and critical-color label; hover restores opacity 1. Check that reveal animation restores this intended resting opacity rather than overriding it permanently.

### Section 08 — FAQs

Heading: **“The questions people ask us.”** Five rows; content max-width **820px**, aligned to the main wrapper's left edge as on the reference, rather than centering an unrelated narrower card.

| Question | Proposed answer |
| --- | --- |
| What does VORDECH do? | VORDECH brings together Finance & Accounting, Technology & Digital, Travel Assistance, and Truck Dispatch. Start with your requirement and we connect you with the relevant team. |
| --- | --- |
| What does VORDECH do? | VORDECH brings together Finance & Accounting, Technology & Digital, Travel Assistance, Truck Dispatch, and Hosting Services. Start with your requirement and we connect you with the relevant team. |
| Can I enquire about more than one service? | Yes. Describe the services you need so the relevant teams can discuss the scope and responsibilities with you. |
| Who will handle my enquiry? | Your enquiry is directed to the department suited to the work. Specialist service and support arrangements are explained before you proceed. |
| How do I get started? | Use the contact form to share your service requirement and contact details. The relevant team can then discuss the information and next steps needed. |
| How is pricing decided? | Pricing depends on the service and agreed scope. Request details from the relevant department before committing to the work. |

Use native `<details name="faq">` and `<summary>`. All start closed. Sharing the name makes the group exclusive in supporting browsers. Summary is a flex row with space-between, 16px gap, weight 600, step-1. Row padding **24px 0**, bottom border 1px. Symbol **+** becomes **–** in signal-ink mono. Answer has top margin **10px**, max-width **62ch**, step-0 body, soft ink.

The audited FAQ does **not** implement an animated height tween. Preserve native opening/closing; do not invent a .3s accordion slide. Keep Enter/Space and focus behavior functional.

### Section 09 — closing CTA

Navy surface, centered, vertical padding `clamp(88px,11vw,152px)`. No light divider above it. H2 step-4, max-width **18ch**. Body step-1, max-width **46ch**, margin `20px auto 32px`. Buttons wrap, centered, gap **12px**.

Heading: **“Your next step starts here.”** Body: **“Tell us what you need. We will help you connect with the right VORDECH department.”** Buttons: **DISCUSS REQUIREMENTS** and **EXPLORE SERVICES**.

### Section 10 — footer

Preserve the distinctive **left-heavy paper card with extra dark space on the right**. Do not replace it with a symmetrical full-width footer.

- Outer background **#101114**; margin-top −1px; 2px matching top seam cover.
- Outer padding: `clamp(44px,6vw,76px) clamp(96px,11vw,180px) 0 clamp(12px,1.6vw,20px)`.
- Card: paper background, 1px line, no bottom border; top corner radius `clamp(20px,2.6vw,34px)`, bottom corners zero; vertical padding `clamp(52px,6.5vw,92px) 0 clamp(40px,4.5vw,60px)`.
- Large equation: **“Your ambition + our team.”** Fraunces 560, `clamp(2.2rem,5.8vw,4.8rem)`, line 1.04, tracking −.015em. Flex-wrap, gap `.1em clamp(18px,2.6vw,40px)`, bottom margin `clamp(44px,6vw,76px)`. Plus sign is .72em, muted, weight 400. Final period is lime and pulses.
- Brand/claim row: grid `auto 1fr`, column gap `clamp(32px,6vw,96px)`, row gap 32px; bottom margin `clamp(40px,5.5vw,64px)`. Claim max 52ch, .94rem.
- Link grid: three columns, gap 32px, max-width 760px. Columns: **SERVICES**, **COMPANY**, **CONTACT & INFORMATION**. List all five departments in SERVICES.
- Column label: mono .66rem, tracking .12em, margin-bottom 10px. Links: 1rem/500, padding `4px 0`; curved underline behavior matches navigation.
- Copyright: top margin 48px, top padding 24px, 1px line. Use VORDECH and the actual year; do not copy the reference agency's legal company name.
- Floating footer CTA: desktop absolute, right `clamp(20px,2.6vw,44px)`, bottom `clamp(92px,10vw,132px)`, z-index 2; padding `12px 22px`, .76rem. Label **DISCUSS REQUIREMENTS**.
- Thin connecting SVG: viewBox `0 0 100 100`, `preserveAspectRatio="none"`; curve `M62 40 C80 48,92 58,96 78`; 1.5px lime non-scaling stroke at .85 opacity. Starting dot 8px at 62% left/40% top. Curve and dot appear only at ≥821px.

The curve is **static** in the audited source. The footer frame and punctuation animate; do not add an unsupported moving dot or scroll-drawn footer curve.

Use actual contact channels and legal identity when supplied. The brief does not invent an address, phone number, registration, availability promise, or VORDECH domain.

## 9. Scroll engine and timing contract

The inspected bundle uses **GSAP 3.15.0**, **ScrollTrigger**, and **ScrollSmoother**. A matching implementation should use those behaviors or a demonstrably equivalent implementation. Do not stack Lenis and ScrollSmoother.

### Pointer-fine desktop

```js
// Configuration contract; adapt selectors to the implementation.
ScrollSmoother.create({
  wrapper: '#smooth-wrapper',
  content: '#smooth-content',
  smooth: 1.15,
  effects: false,
  smoothTouch: false
});

// For every one of the five story timelines:
const viewportHeight = Math.max(
  stableSvhProbe.offsetHeight,
  window.innerHeight,
  document.documentElement.clientHeight
) || 900;
const travelPx = Math.round(
  viewportHeight * (Math.max(timeline.duration(), 1) / 3.7)
);

ScrollTrigger.create({
  animation: timeline,
  trigger: scene,
  start: 'top top',
  end: () => `+=${travelPx}`,
  pin: true,
  scrub: 0.62,
  anticipatePin: 1
});
```

Calculate the end distance inside the refresh-time callback, not once from a stale viewport. The stable probe is fixed, invisible, zero-width, with height **100svh**. The code above illustrates the formula; re-evaluate both viewport height and timeline duration on refresh.

Every scene also translates its stage **0 → −34px** over the entire timeline, ease `none`. This is a small upward drift, not a parallax background effect.

### Pointer-coarse touch

- Do not instantiate ScrollSmoother. Configure ScrollTrigger with `ignoreMobileResize: true`.
- Use sticky stages, top 0, with native scroll.
- Scene height in svh = `round((1 + (timeline.duration() / 3.7) * 0.8) * 100)`.
- Trigger starts `top top`, ends `bottom bottom`, scrub **1**. No JavaScript pin for this branch.
- Source uses `scroll-snap-type: y proximity`, with story sections `scroll-snap-align: start` and `scroll-snap-stop: always`.
- Pointer capability and width are separate conditions. A narrow mouse-controlled browser keeps the pointer-fine engine but uses narrow-layout choreography.

### Progress strip

A fixed lime strip at the bottom of the viewport: left 0, width 100%, height **3px**, z-index **60**, transform-origin left, pointer-events none. It scales horizontally from 0 to 1 for the **active scene**, resetting for each scene. Show only while that scene is active; opacity transition **.25s**. This is not a continuous whole-page progress bar.

### Interpreting durations

The numbers in the next section are **GSAP timeline units**. In a scrubbed scene, they allocate scroll distance; a “.6” tween does not necessarily last .6 seconds of real user time. CSS loops and page-entry animations do use wall-clock seconds.

Text length changes total timeline duration because characters/words stagger. Preserve the algorithm rather than hard-coding every section to 500vh.

Example measured source pin runways at **1363 × 936**, native English source copy:

| Scene | Extra pinned travel | Full spacer height |
| --- | --- | --- |
| Conversation | 3763px | 4699px |
| Gauge | 1257px | 2193px |
| Chart/facts/bars | 3377px | 4313px |
| Process | 772px | 1708px |
| Finale | 1027px | 1963px |

These are audit checkpoints, not universal heights for different copy, viewports, or touch devices.

## 10. Exact scene choreography

In these tables, `autoAlpha` means opacity plus visibility. “Previous start” and “previous end” refer to the preceding tween, matching GSAP's `<` and `>` position syntax. Unspecified GSAP easing remains its default; do not globally replace every tween with the same easing curve.

### 10.1 Conversation timeline

Initial states:

- Conversation overlay laid out but question note/question hidden; question scale .7, origin bottom-right.
- Question characters hidden individually; typing caret remains its own element.
- Answer panel hidden, y=90, scale=.96; answer words hidden individually.
- Highlight progress=0. Verdict hidden, scale=.92, positioned at 50% top with yPercent=−50. Verdict words hidden, y=34, rotation=2°.
- Floating tags hidden, scale=.4, y=160. Placements: top14%/left6%/−7°; top24%/right6%/+6°; bottom18%/left10%/−4°.

| Order | Change | Duration | Position/ease |
| --- | --- | --- | --- |
| 1 | Hold initial hero | .5 | Empty timeline segment |
| 2 | Title group to alpha0, y−90, scale.95 | .7 | `power2.in` |
| 3 | Scroll cue to alpha0 | .45 | At title exit start; `power2.in` |
| 4 | Swarm note to alpha1 | .3 | After hero exit |
| 5 | Each prompt bubble to its target scale/opacity | .4 each | First starts .15 after note start; following starts .09 apart; `back.out(1.6)` |
| 6 | Bubble drift: even index y+12, odd y−14 | .45 desktop / .9 coarse pointer | `none` |
| 7 | Swarm note disappears | .25 | At sweep label |
| 8 | Bubbles disperse: alpha0, scale.3 | .6 each | At sweep; .03 random-order stagger; `power2.in` |
| 9 | Conversation note appears | .25 | After sweep completes |
| 10 | Question to alpha1, scale1 | .5 | Same start as note; `back.out(1.4)` |
| 11 | Question characters to alpha1 | 1.4 each | .04 stagger per character; `none` |
| 12 | Answer panel to alpha1, y0, scale1 | .6 | After question typing; `power2.out` |
| 13 | Answer words to alpha1 | 1.8 each | .02 stagger per word; `none` |
| 14 | Pause before highlights | .15 | Establish marker label |
| 15 | Highlight width progress 0→1 | .8 each | .3 stagger; `power1.inOut` |
| 16 | Three desktop tags to alpha1, scale1, y0 | .7 each | Marker label +.3; .25 stagger; `back.out(1.5)` |
| 17 | Pause before verdict | .4 | After prior animation completes |
| 18 | Conversation and desktop tags dim to alpha.12, scale.95 | .7 | Verdict label; `power2.inOut` |
| 19 | Verdict wrapper to alpha1, scale1 | .5 | Verdict label +.15; `power2.out` |
| 20 | Verdict words to alpha1, y0, rotation0 | .5 each | Verdict label +.25; .055 stagger; `power2.out` |
| 21 | Hold verdict | 1.1 | End of scene |

Swarm scale controls both depth and opacity: target scale >.9 gets opacity1; the rest get .65. Initial scale is half the listed target. Desktop scatter x is −420 / +420 / 0 by index modulo three; mobile uses −200 / +200 / 0. Scatter y alternates +340 / −320.

| Bubble index | Desktop left | Desktop top | Target scale |
| --- | --- | --- | --- |
| 0 | 6% | 14% | .85 |
| 1 | 36% | 9% | 1.05 |
| 2 | 66% | 13% | .75 |
| 3 | 84% | 24% | 1.00 |
| 4 | 10% | 38% | 1.10 |
| 5 | 76% | 44% | .80 |
| 6 | 28% | 30% | .70 |
| 7 | 52% | 24% | .95 |
| 8 | 14% | 66% | .90 |
| 9 | 42% | 58% | .80 |
| 10 | 70% | 68% | 1.05 |
| 11 | 50% | 80% | .75 |

At ≤820px, use only six bubbles with `(left, top, scale)` values: `(4%,13%,.95)`, `(38%,24%,.8)`, `(8%,37%,1.05)`, `(34%,50%,.85)`, `(6%,63%,.9)`, `(30%,76%,1)`.

### 10.2 Particle/gauge timeline

Initial particle x ranges: desktop **−560..560**, mobile **−170..170**. Initial y ranges: desktop **−320..−40**, mobile **−220..−40**. Initial scale random **.5..1.6** desktop / **.5..1.2** mobile. Gauge hidden at scale .72; note and caption hidden at y30; value arc dasharray/dashoffset equal the path length.

| Order | Change | Duration | Position/ease |
| --- | --- | --- | --- |
| 1 | Particles appear to alpha.95 | .35 | .015 stagger |
| 2 | Particles converge to x0/y0/scale.25 | 1.3 | .025 random-order stagger; `power2.in` |
| 3 | Scene navy → computed body background | 1.1 | Previous end −.5; `power1.inOut` |
| 4 | Particles disappear | .25 | Background tween start +.3 |
| 5 | Gauge to alpha1/scale1 | .7 | Particle-fade start +.2; `power2.out` |
| 6 | Value arc dashoffset → 0 | 1.5 | Gauge start +.2; `power1.inOut` |
| 7 | Count 0 → target, rounding each update | 1.5 | Same start as value arc; `power1.inOut` |
| 8 | Note to alpha1/y0 | .4 | Counter start +.4 |
| 9 | Caption to alpha1/y0 | .6 | Previous note end −.5 |
| 10 | Hold | .3 | After all active tweens finish |

The background morph is a color tween on the section; it is not a crossfade between duplicate page layers.

### 10.3 Chart/facts/bars timeline

Initial line dashoffset=path length, dots hidden/scale0, endpoint label and area hidden. Fact cards hidden/scale.85/y60, positioned absolutely in a full-stage stack. Bar block hidden/y60, centered as an overlay. Each bar row starts hidden; bar fill scaleX0 with left-center origin.

| Order | Change | Duration | Position/ease |
| --- | --- | --- | --- |
| 1 | Draw chart line to dashoffset0 | 1.6 | `none` |
| 2 | Plot dots to alpha1/scale1 | .3 each | Line start +.2; .12 stagger |
| 3 | Area to alpha1 | .5 | Dot-tween start +.5 |
| 4 | Endpoint value to alpha1 | .3 | After current maximum timeline end |
| 5 | Hold complete chart | .4 | Sequential |
| 6 | Heading, note, chart, caption to alpha.07 / scale.94 | .6 | `power2.inOut` |
| 7 | Fact 1 to alpha1/scale1/y0 | .6 | `back.out(1.3)` |
| 8 | Hold fact | 1.4 | Repeat for each fact |
| 9 | Fact exits to alpha0/scale.9/y−50 | .45 | `power2.in`; repeat for all three |
| 10 | Bar block to alpha1/y0 | .5 | After final fact exits |
| 11 | Hold before bars | .6 | Establish bars label |
| 12 | Each row to alpha1 | .22 | Row start offset = index × .2 |
| 13 | Each fill scaleX0→1 | .5 | Same row start; `power2.out` |
| 14 | Hold | .3 | After final row finishes |

Do not flatten this into a chart followed by three normal grid statistics. The facts occupy the same central stage one after another, over a nearly transparent chart.

### 10.4 Dashboard/process timeline

- Dashboard initially hidden, **scale1.12**, **y140**.
- Three process cards initially hidden, **y60**.
- Dashboard enters alpha1/scale1/y0 over **1.2**, `power2.out`.
- Wait **.2**, then cards enter alpha1/y0 over **.55**, stagger **.4**.
- Hold **.3**. Source duration totals **3.05** before the shared stage drift.

The reference SVG dashboard graphics are already drawn when their container appears. Do not add a second independent gauge-count or chart-line animation inside this dashboard.

### 10.5 Finale timeline

Initial background is computed body color. Note/title/italic line hidden at y34; timeline line dashoffset860; dots hidden/scale0; labels hidden; CTA hidden/y50/scale.9.

| Change | Duration | Position/ease |
| --- | --- | --- |
| Paper → navy | .9 | `power1.inOut` |
| Note/title/italic line → alpha1/y0 | .55 each | Color tween end −.3; stagger .18 |
| Timeline line draws | 1.2 | After text entrance; `none` |
| Gray dot → alpha1/scale1 | .3 | Line start +.3 |
| First label appears | .3 | Gray-dot start |
| Lime dot → alpha1/scale1 | .35 | First-label start +.5; `back.out(2)` |
| Second label appears | .3 | Lime-dot start |
| CTA → alpha1/y0/scale1 | .8 | .3 after prior maximum timeline end; `back.out(1.2)` |
| Hold | .25 | End |

Source total is **4.06**. Preserve overlap; making every row sequential changes the scroll pacing substantially.

## 11. Page-entry, loops, and non-story interactions

| Element | Exact behavior |
| --- | --- |
| Hero child entrance | `.9s` using `cubic-bezier(.16,1,.3,1)`, y26→0; all children except H1 also opacity0→1; fill mode backwards |
| Hero stagger | Child1 delay0; child2 .12s; child3 .26s; child4 .4s; child5 .55s |
| H1 entrance | Translate-only variant, preserving visible text during entry; no fade on H1 |
| Word marker | 4s ease-in-out infinite. Base highlight and zero glow at 0/100%; midpoint mixes signal34% into highlight, glow `0 0 16px 1px #b4de2c38` |
| Marker geometry | Radius8px; padding `.02em .14em`; do not animate its layout dimensions |
| Scroll chevron | 22×22px, right/bottom border2.6px lime, radius `0 0 3px`, rotated45°. Loop1.6s ease-in-out: opacity.4→1→.4; at midpoint translate(3px,3px) in rotated transform |
| Typing caret | 3px wide, height1.05em, margin-left2px; blink1.1s step-end infinite with opacity0 at50% |
| Lower-section reveals | y28/autoAlpha0→y0/alpha1; .7s `power2.out`; trigger `top 86%`; once only |
| Service-card hover | Up3px; lime border; medium shadow; number lime; arrow right6px |
| Status-row hover | Up3px; medium shadow; strong border; .32s ease-out |
| Nav/footer underline | Draw curved SVG stroke in .62s `cubic-bezier(.22,1,.36,1)` |
| Footer frame | 8s ease-in-out infinite, opacity.3→1→.3 on ambient radial layer |
| Footer final period | 3.6s ease-in-out infinite; opacity.45/scale.92 → opacity1/scale1 → return |
| Footer connector curve | Static. No draw or travelling-dot animation |
| FAQ | Native exclusive details toggle; plus/minus swap; no custom height animation |

The footer ambient layer uses two very subdued radials: lime at `82% 72%` fading to transparent at62%, and charcoal at `16% 8%` fading at55%. They belong inside the footer frame only. Do not add glowing radial backgrounds to the plain hero.

Reference logo hover uses a .7s stroke draw, plus a dot scale sequence **1 → .72 at35% → 1.18 at70% → 1**. Apply comparable motion only to a suitable supplied VORDECH vector mark; do not distort a raster logo or import the agency's branded mark.

### Back to top

- Show after scroll exceeds **1.1 × viewport height**; otherwise hidden from keyboard focus and accessibility interaction.
- Fixed z-index45; right `clamp(14px,3vw,26px)`; bottom `safe-area-inset-bottom + clamp(16px,3vw,26px)`.
- Circle52px; paper86%/transparent with blur10px; 1px strong border; medium shadow.
- Hidden state opacity0, pointer-events none, y14/scale.9; visible opacity1 and no transform; transition .32s ease-out.
- Hover rises3px, lime border, large shadow. Ring redraw .7s. Chevron bounce .7s: y0 → −2.5 at40% → +1 at72% →0.
- On click, chevron loops through y−24/opacity0 at42%, y+24/opacity0 at50%, then y0/opacity1 by100% over **.65s**. Clear clicked class after700ms.
- Scroll to top through ScrollSmoother when active; otherwise native smooth scrolling. Under reduced motion, move directly.

### Cookie overlay, if applicable to the implementation

The reference opens a centered consent dialog on first visit; it was dismissed for the design audit. If VORDECH uses optional analytics, implement an appropriate real consent flow in this same presentation. Do not copy the reference's tracking ID or fire its events.

Presentation: full fixed overlay z-index200, padding24px, dark veil `#12131670`, backdrop blur10px/saturate1.04. Card width `min(460px,100%)`, padding32px, surface fill, radius18px, 1px line, large shadow. Overlay fades in .32s ease-out; card rises12px/scale.985/opacity0 to neutral over .64s. Two buttons share width with12px gap. Escape declines optional analytics. Under460px, padding24px and vertically reversed button stack. Without optional tracking, do not add a nonfunctional consent interruption merely as decoration.

## 12. Responsive rules — source-derived

Do not replace these with generic framework breakpoints. The header and story change at different widths.

| Condition | Exact behavior |
| --- | --- |
| ≥1440px | Full desktop links; optional secondary consultation CTA visible |
| 1240–1439px | Hide extra consultation CTA; inner header gap8px, padding `0 8px 0 18px`; nav gap2px; links .9rem/padding7px9px; primary .68rem/padding10px16px; collapsed links .84rem/padding6px8px |
| ≤1239px | Hide desktop text links; show44px menu button and mobile locale indicator; use full-screen menu |
| ≤980px | Hide the primary CTA inside the header; keep CTA in mobile menu and hero |
| ≤820px | Six swarm bubbles, no floating recommendation tags,18 particles; process and service cards become one column; footer grid becomes two columns; footer brand/claim stacks; connector curve/dot hidden |
| ≤700px | Compact scene typography and header rules below |
| ≤640px | Two-panel dashboard changes from 1:1.4 to one column |
| ≤560px | Input/CTA row becomes a vertical stack |
| ≤460px | Consent card padding24px, stacked actions |

### ≤700px exact overrides

```css
.story-stage {
  padding: 32px 16px;
  gap: 16px;
}
.hero-title {
  font-size: clamp(1.9rem, 8.4vw, 2.6rem);
}
.typed-question {
  padding: 18px 22px;
  font-size: clamp(1.15rem, 5.6vw, 1.5rem);
  align-self: stretch;
}
.typed-answer {
  padding: 18px 20px;
  font-size: .92rem;
  line-height: 1.55;
  align-self: stretch;
}
.typed-answer .source-label { margin-bottom: 8px; }
.story-verdict { font-size: clamp(1.3rem, 6.2vw, 1.7rem); }
.finale-title { font-size: clamp(1.5rem, 6.4vw, 2rem); }
.prompt-bubble {
  max-width: 56vw;
  padding: 8px 12px;
  font-size: .74rem;
  box-shadow: 0 8px 26px #0000004d;
}
.large-gauge svg { width: min(64vw, 300px); }
.giant-fact { font-size: clamp(3rem, 17vw, 4.6rem); }
.fact-copy { font-size: .95rem; }
.process-card { padding: 16px; }
.story-timeline text { font-size: 13px; }
.site-header { top: 10px; padding-inline: 12px; }
.site-header-inner { height: 52px; padding: 0 7px 0 16px; }
.brand-wordmark { font-size: .78rem; }
```

At **390px**, the source formulas produce hero H1 **32.76px**, question **21.84px**, answer **14.72px**, verdict **24.18px**, finale **24.96px**, giant fact **66.3px**, gauge width **249.6px**. Regular lower-section H2 remains step-4, approximately **39.76px**. Do not apply the small hero size to every section heading.

The source's collapsed-header selectors are more specific than the narrow rules: they can yield a **54px collapsed header after a 52px initial mobile header**, with a .84rem collapsed wordmark. That is source behavior, not a typo to silently “correct” while claiming exact parity.

Mobile footer outer padding **40px 10px 0**. Footer CTA becomes an in-flow, fit-content button with top margin32px. Keep the large equation wrapping naturally; do not force it to a single tiny line. Chevron becomes26×26px with3px borders. Back-to-top becomes48px with27px icon.

### Mobile menu

- Menu button44×44px, strong1px border, pill radius, transparent background.
- Three-line icon18×12px; line height2px, positions y0/5/10; line radius2px.
- Opening transforms top line down5px/rotate45°, middle opacity0, bottom up5px/rotate−45°. Transform .28s ease-out, opacity .2s.
- Full-screen paper overlay, z-index55, padding `safe-area-top + 92px` /24px/32px, overflow-y:auto, vertical gap32px.
- Menu entrance .32s ease-out: opacity0/y−8 → opacity1/y0.
- Links Fraunces500, `clamp(1.9rem,1.3rem + 3vw,2.6rem)`, line1.18; padding10px0; 1px line below each; hover/focus adds8px left padding.
- Close button44px, top safe-area+26px, right24px. Escape closes. Choosing a destination closes. Background scrolling is locked while open; restore it on close.
- Bottom CTA row wraps with16px gaps and auto top margin. Implement focus containment and return focus to the opener.

## 13. Reduced motion, content safety, and resilience

The reference skips its GSAP scene setup and ScrollSmoother when `prefers-reduced-motion: reduce` is active. Preserve that behavior: render complete content in a readable static flow, disable loops/transitions, use ordinary scrolling, and avoid leaving elements at opacity0. CSS motion suppression must include pseudo-elements.

Split question characters and answer/verdict words only for visual animation. Provide an intact accessible text alternative, hide decorative split spans from assistive technology as appropriate, and do not announce a new live-region update for every character.

Use native text, buttons, links, and form controls. Give charts concise accessible descriptions, and distinguish demonstration data from business claims. Decorative SVGs/particles are aria-hidden. The source's unrelated SEO results, AI recommendations, branded names, testimonials, analytics IDs, and contact endpoints do not become VORDECH facts.

On resize, remeasure and refresh triggers after fonts and layout settle. On route unmount, revert GSAP contexts, kill owned triggers/smoother, remove the measurement probe/progress strip, remove listeners, and restore scroll locks. Avoid duplicate pins under React development remounts. Confirm that back navigation and anchor navigation do not land inside an invisible story state.

The supplied design uses overflow-hidden stages. Verify short screens and large text carefully: if actual content exceeds the available height, provide readable flow instead of clipping interactive controls. Do not “fix” overflow by globally reducing all fonts or hiding service descriptions.

## 14. Implementation organization

Use small, isolated components and one central token file. A suitable structure is:

| File/component | Responsibility |
| --- | --- |
| `design-tokens.css` | Color, radius, spacing, font, and easing variables |
| `homepage.css` | Exact component geometry and source breakpoints |
| `SiteHeader` / `MobileMenu` | Fixed header, >28px state, navigation and locale presentation |
| `StoryShell` | Smooth scrolling, scene registration, progress strip, reduced-motion branch |
| `ConversationScene` | Hero, swarm, typed conversation, verdict |
| `GaugeScene` | Particles, gauge, background morph |
| `MetricsScene` | Line chart, facts, bars |
| `ProcessScene` | Dashboard illustration and three steps |
| `EnquiryScene` | Navy transition, timeline, input CTA |
| `DepartmentCards` | Five cards using the original three-column card dimensions |
| `StatusExamples` / `FAQ` | Three status rows and five native details rows |
| `ClosingCTA` / `SiteFooter` | Closing navy block and asymmetrical paper footer |
| `BackToTop` | Scroll threshold and icon animation |
| `vordech-content` | Department copy, proposed links, FAQ, illustrative labels |

Keep visual components separate from timeline setup so layout can be checked with motion paused. Initialize GSAP on the client, scope selectors to each scene, and preserve server-rendered readable text. Use the actual SVG chart geometry; do not replace vector charts with generated images or stock photos.

No library/framework choice is permission to change the visual system. If using Tailwind, use arbitrary values or CSS variables where needed; rounded-xl, text-7xl, and generic duration-300 defaults are not sufficient substitutes for the audited values.

## 15. Acceptance checks

### Visual

- [ ] Opening screenshot checked at 1426×770, light OS theme, 100% browser zoom, fonts fully loaded, scroll at 0, and comparable animation phase.
- [ ] Navy #0f1322, cream heading, composited pill header, lime CTA, green word marker match the supplied screenshot.
- [ ] Fraunces 560 is loaded; desktop hero caps at 73.6px; mobile 390 hero computes 32.76px. Body is the system sans stack; mono is IBM Plex Mono.
- [ ] Hero keeps four balanced desktop lines and roughly three supporting lines after VORDECH copy fitting. No font-size reduction to hide wrapping errors.
- [ ] Header screenshot override is deliberately recorded; collapsed and mobile states still follow the specified rules.
- [ ] Five scene order, light/dark transitions, chart proportions, process grid, card padding/radii, status rows, FAQ, and asymmetrical footer match.
- [ ] All five departments appear by name. Last two desktop service cards are centered and retain the original card width.
- [ ] Footer connector stays static; only specified frame/period effects loop.
- [ ] No invented photographs, 3D hero, extra marquee, unrelated icons, or custom glow cursor.

### Motion and interaction

- [ ] Fine-pointer smooth 1.15 and scrub .62; coarse-pointer native scrolling and scrub 1; no double smoothing.
- [ ] Five pins only on fine-pointer branch; touch uses sticky scenes and calculated svh runways.
- [ ] Hero hold, swarm, scatter, typed question, word reply, marker sweep, tags, dimming, and verdict run in the defined order.
- [ ] Gauge particles, background color, arc, counter, and caption overlaps match the table.
- [ ] Chart draws before the three central facts; bars appear after the third fact exits.
- [ ] Process cards stagger .4; lower-section reveals trigger at top 86% once, not on every scroll reversal.
- [ ] Scroll upward and re-enter every story scene; no stale hidden elements, stuck highlights, duplicate progress strips, or broken pin spacers.
- [ ] FAQ starts closed, uses plus/minus and native exclusive toggling, without an invented height tween.
- [ ] Header collapses beyond 28px; back-to-top appears beyond 1.1 viewport heights and works through the active scroll engine.
- [ ] Keyboard focus, mobile menu Escape, menu close-on-navigation, CTA destinations, and enquiry continuation work.
- [ ] Reduced-motion users see every essential section and can use all controls.

### Responsive and content

- [ ] Check 1440,1426,1366,1240,1239,1024,980,820,768,700,640,560,430,390,375,320px widths and short-height devices.
- [ ] No horizontal page overflow; no clipped mobile question/answer text, process cards, footer links, or CTA input.
- [ ] Header breakpoint, story breakpoint, dashboard breakpoint, and input breakpoint remain distinct.
- [ ] Compare the same OS/browser for system-font metrics. Small antialiasing differences are not fixed by switching fonts.
- [ ] Graph calibration data is visibly illustrative; no copied agency claims or invented VORDECH achievements.
- [ ] All links are implemented or intentionally routed to an existing local enquiry flow. No reference-domain form submission or tracking.
- [ ] No invented language toggle, phone number, legal entity, guarantee, hosting specification, or pricing.

### Review method

Capture comparable checkpoints for hero, swarm, question/reply, verdict, gauge, complete line chart, each fact, bars, process, finale, services, status rows, FAQ open/closed, and footer. Compare at matched viewport, scroll progress, OS theme, and font-loading state. Randomized swarm/particle positions should be compared by distribution, scale, and timing; use a fixed random seed in visual-test fixtures if deterministic screenshots are needed.

Use a 50% opacity overlay or image diff for static geometry. Aim for anchor positions within roughly 2–4px after matching the environment; account for intentionally changed copy and the two added service cards. This is a proposed implementation acceptance tolerance, not a claim that this document has already achieved that result.

## 16. Copy-ready instruction for the implementing agent

> Build the VORDECH homepage from this specification. Reproduce the gptagency.io reference's design and motion system faithfully, using the supplied hero screenshot as the first-fold visual target. Use Fraunces 560, the audited system body stack, and IBM Plex Mono; preserve the exact colors, type formulas, spacing, borders, radii, five story scenes, GSAP timing/overlaps, hover states, mobile branches, and footer composition. Use all five confirmed VORDECH departments. The service-card section gains two cards while preserving the reference's card width and styling; retain three process cards and three status rows. Replace agency copy and identity with the VORDECH content here, label illustrative charts honestly, and wire real local destinations. Do not redesign, add unrelated sections, replace charts with pictures, invent claims, or claim pixel-perfect completion before checking the specified viewports and animation checkpoints. Deliver a working, responsive implementation and report any remaining visual differences precisely.
