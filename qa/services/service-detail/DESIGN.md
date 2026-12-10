# VORDEC — strict service detail implementation contract

## 0. Scope and evidence
Target: all four existing Vordec service-detail routes only; global selection styling applies across the application. Preserve homepage, services listing, brand, header/footer, routing, contact form and all existing functionality. Reference: https://www.hotel6000.ch/en (public page content inspected). The Clou agency lists the project as Webflow (https://www.clou.ch/webflow). The inspected content confirms hero photo + headline + small badge, four shortcut links, large introductory statement with two images, image/text rooms section and a five-entry carousel with prev/next, alternating visual storytelling, final booking block, discovery links and footer. Live CSS, hover, scroll, animation timelines, and selection styling could not be directly observed because network access from browser runtime was unavailable. **Do not treat the proposed motion numbers or demo palette as measured reference values.** Execute `tools/capture-reference.py` locally before claiming exact fidelity. The screenshot/JSON captures are internal comparison material, not website assets. Do not reuse Hotel 6000 branding, photographs, copy, or booking UI.

## 1. Non-negotiable Rules folder first
1. Inspect the existing repository, case-insensitively locate `Rules` / `RULKES` / `rules` and read every applicable design file and font declaration. Determine existing framework, router, global CSS, theme modes, layout components, installed motion libraries and page paths. Record the actual files and fonts in a short audit report.
2. Use existing local font files and established font aliases, weights, line heights and licensing. Do not install Google Fonts, use an external font CDN, copy hotel fonts, or silently invent another typography family. Map `--vd-display`, `--vd-body`, `--vd-bg`, `--vd-ink`, `--vd-dark`, `--vd-light`, `--vd-accent`, `--vd-accent-ink`, `--vd-line` to Rules variables. Demo palette/font are preview-only; do not ship `theme.css` unchanged. If Rules are absent, stop production integration and report the exact missing files; do not fabricate them. Use the existing font loading pipeline (Next localFont if already used, or existing @font-face); avoid duplicate declarations and preload only actual used critical faces.
3. Keep existing header/footer and contact CTA behavior. Use actual routes, not demo query parameters. One shared service-detail template and typed service content. Sample copy is illustrative; validate service scope, pricing, promises and contact links with existing source data. No fabricated testimonials, metrics, airline affiliations or guarantees.

## 2. Structural and visual lock
Reference sequence translates to: hero → shortcut nav → oversized intro with asymmetric photos/copy → capabilities carousel → 2 alternating editorial stories → CTA → discovery index → existing footer. Reference also has a booking widget and newsletter; use the site's existing contact flow instead, not another form. Do not create extra generic icon grids, gradients, blobs, glass cards, mock reviews, or dashboard-style sections. Photo-led editorial hierarchy and deliberately asymmetric spacing are the priority. All dimensions below are proposed until capture-based calibration.

| Section | Desktop baseline at 1440 × 900 | Mobile at 390 × 844 |
|---|---|---|
| Header | existing component, 76px demo | existing component, 64px demo |
| Hero | full bleed, min-height 824px, lower-left title max 11ch, 5vw gutter; foreground overlay only for contrast | 85svh minus header, 20px gutter, 48–78px heading; no parallax |
| Shortcut nav | four equal cells, one active, 1px dividers | 2×2; 44px min targets |
| Editorial intro | 5vw gutter, 10vw vertical space, large max 20ch statement, 1.3:0.7 image/text grid, 8vw gap | single column; 64px vertical, 20px horizontal, 28px gap |
| Carousel | 38% width per card, 16px gap, native horizontal snapping; controls top right | 82% card width, touch scroll, visible controls |
| Alternating stories | 1:1 grids, 7vw gap, one landscape and one portrait crop | text before image for both stories, no pinned spacer |
| CTA & discovery | full-width accent block; large border-separated navigation | same hierarchy, no overflow |

Text sizes in demo are clamp-based approximations: H1 62–154px, H2 40–100px, body 16–20px, eyebrow 12px. Use Rules actual font metrics and measured reference ratios. No global max-width wrapper around the full-bleed hero. Use explicit image dimensions/aspect ratios to prevent layout shift. No arbitrary shadows, rounding, decorative badges or additional UI beyond reference and Vordec rules.

## 3. Motion implementation contract
Use one animation engine. Included demo uses native IntersectionObserver + requestAnimationFrame, not GSAP and not a claim of original library. If existing repo uses GSAP, prefer its established useGSAP/context cleanup + ScrollTrigger instead of adding a second engine. Do not introduce Lenis merely for this effect; preserve native scrolling and anchor behavior unless reference and project already require a smooth-scroll engine. Never double-bind scroll/ticker. If using ScrollTrigger, refresh after font/image loading, revert per route, use matchMedia and kill only route-owned triggers. No hidden text on failure. No split-text on selectable text; do not wrap every character or replace real text with canvas. All proposed values must be tuned with live reference captures.

| Trigger | Proposed timing | Implementation |
|---|---|---|
| First hero | 950ms ease cubic-bezier(.22,1,.36,1) | 36px upward + opacity .15→1; title remains native text; no blocking loader |
| Section entry | 850ms, same ease, threshold .12, once | transform Y36→0 and opacity .15→1, no unmounted or permanently hidden content |
| Image parallax | scroll-linked ±4.5% frame height capped 32px | overscan image 112–116%, clamp to avoid edges; rAF passive; desktop fine pointer only |
| Image hover | 800ms ease-out, scale 1→1.045 | inner image only, parent overflow hidden; no card layout shift |
| Text link | 420ms | underline scaleX, origin swaps on leave; arrow moves 3px diagonal |
| CTA | 300ms | foreground/background change with 400ms arrow movement; focus visible |
| Carousel | native snap and smooth programmatic next/prev | horizontal only, no vertical hijack, disable endpoints, keyboard scroll and touch swipe |
| Discovery row | 400ms | modest 16px padding shift, contrast maintained, no pointer-dependent content |
| Selection | native, immediate | see §4; smooth interaction, no fake timed highlight |

Do not assume scroll pinning, marquee, scrubbed text masks, cursor follower or WebGL from a text scrape. If captures show these features, document and implement them only where observed, with corresponding mobile/reduced motion behavior. Avoid fixed-height fake sticky spacers, large blur filters, scroll listeners per component, duplicated timelines, forced layouts and global overflow-x:hidden hiding defects.

## 4. Global text selection — highest priority
Install `src/selection.css` exactly once in root CSS after the real theme tokens are defined. Map `--site-selection-bg` and `--site-selection-fg` to approved Rules colors with sufficient contrast in light/dark mode; audit existing `::selection` overrides and remove conflicts. Use native `::selection` and separate `::-moz-selection`. Native highlights cannot be reliably transitioned with CSS; the smoothness comes from real uninterrupted selection, not interpolating the highlight. Do not use JS selectionchange manipulation, range wrapping, custom overlays, pointer capture, canvas, preventDefault on mouse/touch events, site-wide user-select:none, or disable copy. Test dragging over multiline headings, paragraphs, links, mixed inline markup, footer, forms, mobile long-press, keyboard Shift+Arrow and Ctrl+A/copy. Do not disable selection on inputs/textarea. Browser-native form/OS selection UI can differ; preserve it. Ensure overlays are pointer-events:none and do not intercept the selection. Same rule in all routes, including legal pages. Demo tokens have a CSS default solely as a resilience guard; production maps explicit Rules tokens and validates them. Do not promise zero errors without integration testing.

## 5. Assets
Use `assets/manifest.json` for paths and native pixel sizes. All are generated editorial illustrations, not photos of Vordec's actual facilities; do not misrepresent them as such. Two hero photographs are native 1672×941; the remaining heroes and secondary images are crops ~826×459, suitable for cards/smaller areas, not genuine 2K. Replace hosting and technology hero with separately generated/commissioned ≥2400×1350 if displayed full-bleed at desktop. Do not upscale and call it original detail. Export WebP/AVIF, no watermarks, no fake airline logos, no fake dashboard text. Preserve crop focal point in Rules-defined frames. Hero eager/fetchpriority high, below fold lazy, alt text meaningful or empty decorative, width/height set. No hotel images. Avoid repeating the same photograph within final page: demo uses repeated assets to show frame behavior; commission additional distinct service images for production.

## 6. QA release gates (must pass in actual repository)
- Capture reference at 1440×900, 1280×800, 768×1024, 390×844 and 360×800; compare screenshot geometry and record deviations. Capture hover transitions at start/100/300/600ms, scroll at section entry/mid/exit and forward/reverse, selection over multiline text. Reference script is a starting sampler, not exhaustive video. Manually compare motion durations and easing in DevTools; if CSS is inaccessible report explicitly.
- Run all four routes in production build. No hydration errors, no console exceptions, no 404 assets, no route-change listener leaks, no duplicated animations, no horizontal document overflow, no inaccessible offscreen focus. Validate existing homepage, services index, contact and legal pages unchanged except selection.
- Test keyboard, touch, reduced motion, JavaScript disabled behavior in real framework, theme switching, native selection/copy, back/forward and route transitions, viewport resize, slow network and font loading. Demo is client-rendered; production must SSR/static render service copy and media rather than shipping empty markup before JS.
- Lighthouse targets (not measured here): LCP ≤2.5s, CLS ≤0.1, INP ≤200ms at 75th percentile on real users; aim 60fps on target devices. No heavy library additions without evidence.
- Acceptance: visual and interaction review against captured reference and Rules, no critical defects, documented exact file changes. If reference differs from demo, adapt measured behavior rather than defend guessed numbers.
