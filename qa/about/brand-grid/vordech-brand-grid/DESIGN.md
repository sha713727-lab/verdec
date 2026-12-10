# VORDECH — About Us / Brand Portfolio Grid

**Implementation contract · 02 December 2026 · v1.0**

Reference: https://mkvision.studio/over-ons/  
Scope: the geometric logo matrix shown in the supplied desktop screenshot, not the entire About page. Build this as a component inside the existing VORDECH About page; do not modify the existing navigation, other sections, typography, or global scroll system. The visual target is the reference's geometry and rhythm with VORDECH's supplied brands; do not copy MK Vision's brand assets, text or source code.

## 01 — Audit evidence and confidence

![Supplied desktop reference](reference/mkvision-desktop.webp)

The live URL was opened and its accessible page text reviewed. It confirms an About page and use of GSAP in the studio's technology description. The supplied screenshot shows the logo wall with five equally spaced columns and mixed white geometric tiles. The live text extraction does not expose the logo-grid DOM, original CSS, or animation timelines. Direct HTTP access from the local runtime also failed. Consequently, the geometry below is measured from the screenshot, while hover colors, durations, easing, scroll reveal and responsive breakpoints are explicit reconstruction targets, **not verified values from the original implementation**. Do not claim exact motion parity until an interactive side-by-side browser comparison passes. The screenshot is dated December 1, 2026; the current live page may differ.

| Property | Screenshot observation / target |
|---|---|
| Screenshot | 1440 × 900 including browser chrome and taskbar; visible site width ~1430 px |
| Grid center X | 184, 449, 715, 980, 1247 px |
| Grid center Y | ~216, 481, 746 px in screenshot coordinates |
| Column/row pitch | ~265–266 px |
| Grid width | ~1328 px, ~51 px gutters on 1430 px viewport |
| Section background | #F4F0ED (dominant sampled screenshot RGB 244,240,237) |
| Tiles | white #FFFFFF, flat, no strokes/shadows |
| Circle | ~200 × 200 px |
| Square | ~177 × 177 px, sharp corners |
| Hexagon | ~177 × 200 px, vertical sides, pointed top and bottom |
| Diamond | ~212 × 212 px bounding box |
| Pentagon | ~200 × 188 px, point upwards |
| Logo occupancy | visually centered, variable sizing; ~80–115 px for icons, ~115–145 px wide wordmarks |
| Row 1 | circle, square, hexagon, diamond, circle |
| Row 2 | pentagon, circle, square, hexagon, diamond |
| Row 3 | circle, square, hexagon, then empty slots |
| Global chrome | floating header, orange cursor dot, thin top progress bar; not part of this component |

The reference screenshot has 13 tiles; VORDECH has five supplied pairs. Render exactly five unique brands for this delivery, one complete desktop row. Do not repeat logos or invent brands to fill the reference's three rows. If genuine additional assets arrive, continue the second/third row shape sequence above. RunRacks and Dispatch are not included because no logo pair was supplied here; do not remove those departments elsewhere in VORDECH.

## 02 — Locked asset mapping

All logo files are physically included under `assets/brands/`. Use lossless WebP in the website and PNG when required for other workflows. No changes to brand typography or invented vector shapes. White variants are the supplied white artwork with RGB normalized to white, retaining its alpha design. Several white variants are stylistically different from their color counterparts; do not morph between paths or pretend they are identical silhouettes.

| Brand | Tile | Color state | Hover state |
|---|---|---|---|
| Quantara Financial | Circle | ![Quantara color](assets/brands/quantara-financial-color.png) | ![Quantara white](assets/brands/quantara-financial-white.png) |
| FlightBugs | Square | ![FlightBugs color](assets/brands/flightbugs-color.png) | ![FlightBugs white](assets/brands/flightbugs-white.png) |
| AvioSupportDesk | Hexagon | ![Avio color](assets/brands/avio-support-desk-color.png) | ![Avio white](assets/brands/avio-support-desk-white.png) |
| Oak & Rein | Diamond | ![Oak & Rein color](assets/brands/oak-rein-color.png) | ![Oak & Rein white](assets/brands/oak-rein-white.png) |
| Jump If Zero | Circle | ![JZ color](assets/brands/jump-if-zero-color.png) | ![JZ white](assets/brands/jump-if-zero-white.png) |

The supplied gold geometric knot is provisionally assigned to Jump If Zero based on the supplied five-brand set; the owner should confirm the mark before production. Brand order and external links are proposed defaults; verify ownership and destinations before publishing. Do not label these brands as customers or partners unless the actual relationship is verified. Use the accessible heading “Our brands” and optionally the existing VORDECH section heading above the grid.

![QA preview of both states](reference/logo-qa-preview.png)

### Asset processing and limitations

- Exact originals supplied by user, converted without generative redraw: alpha cleanup of near-invisible pixels, transparent padding crop, proportional Lanczos resampling, mild sharpening of small color inputs, common centered canvas and white RGB normalization.
- Output: 1200 × 1200 RGBA for symbols; 1600 × 640 RGBA for Quantara's horizontal wordmark. Both PNG and lossless WebP supplied. Every pair has matched canvas dimensions; never use `object-fit:cover` or stretch a logo.
- Small color source dimensions: Quantara 126 × 46; FlightBugs 108 × 121; Avio 476 × 412; gold knot 163 × 163. Upscaling does not recover unavailable detail. Oak & Rein is 1020 × 1020; supplied white assets are larger. For true large-format crispness, replace with approved vector/source masters when available. Avoid a fake “vector” trace and AI invented features.
- Source-to-output metadata and exact paths: `assets/brands/manifest.json`.

## 03 — Layout contract (must not improvise)

1. Place the full-width grid in normal document flow. Do not create a slider, marquee, carousel, sticky or pinned grid. No decorative borders, rounded rectangular cards, captions, drop shadows, gradients, glass or background illustrations. Use existing header if present; don't rebuild it.
2. Desktop >=1024: 5 equal tracks, container 92.22% width, max 1328 px, centered. Each track holds a centered square 212 px frame at 1440 viewport, responsive clamp 144–212 px. The visible shape is inset within that frame. Row gap up to 53 px. Default section padding 24 px top, 32 px bottom (integration default, not measurable from cropped screenshot).
3. Tablet 600–1023: 3 columns; tile frames clamp(140px,22vw,200px). Mobile <=599: 2 columns; tile frames clamp(112px,39vw,180px), 22px row gap. Last tile stays in natural reading order, not artificially centered. At width 320 no horizontal overflow. These are VORDECH responsive defaults, not measured MK Vision breakpoints.
4. Implement shape as a separate background element using `clip-path` or `border-radius`. Keep logo independent and upright. Never rotate the image with a diamond; never clip the logo with the shape. Respect logo safe area; wordmark uses 69% frame width and 43% height; icons 53% width and height. The internal image padding means actual visible artwork is approximately 47% frame width/height for symbols.
5. Use the existing VORDECH dark brand token for hover (`--vordech-brand-dark`); neutral fallback #242424. Reference's hover fill is not confirmed. No new accent color or header cursor should be introduced by this component. White artwork must remain visibly contrasted.

## 04 — Motion contract

**Default:** color logo, white tile, scale 1. White logo opacity 0, offset +5px and scale .97. No movement while idle.

**Hover / focus-in target:** only the hovered tile animates; other tiles and grid coordinates remain stable. Tile scale 1.035 over 440ms; fill white → VORDECH dark in 360ms. Color logo opacity 1 → 0 and translateY 0 → -5px, scale 1 → .97. White logo opacity 0 → 1 and translateY +5 → 0, scale .97 → 1. Opacity duration 220ms; transform duration 440ms; ease cubic-bezier(.22,1,.36,1) for movement. Use overlapping two-layer crossfade, not filters, path morphing, or image `src` swaps. Both logos stay loaded. No geometry changes or layout shifts. Hover-out reverses naturally from current computed state, including rapid re-entry.

**Scroll entry target:** each visible batch of items reveals once when at least 15% enters the viewport, with bottom margin -24px; opacity 0→1, y 24→0, scale .97→1, 600ms with 65ms stagger; no scrub or pin. Keep natural document scroll. Motion settings above are reconstruction assumptions pending live interaction QA. The supplied still does not establish exact scroll animation.

**Accessibility:** keyboard focus shows a visible outline and same alternate artwork, links have meaningful accessible names, duplicated image layers are decorative. Touch devices keep color state without a sticky hover; single tap follows link. `prefers-reduced-motion` disables travel, scale animations and transitions while preserving state contrast. No JS means all default logos remain visible. No cursor hijacking.

## 05 — Integration paths

- `brand-grid.html`: portable semantic markup fragment with all five actual asset paths, destinations and shape classes. Copy into the existing page or convert to a React component using the included manifest. Do not paste the preview's wrapper or sample body styles into production.
- `brand-grid.css`: scoped `.vb-*` styles only. Copy to project component CSS or import into the appropriate page. Set `--vordech-brand-dark` from the existing site theme; do not overwrite the rest of the theme.
- `brand-grid.js`: dependency-free IntersectionObserver reveal and focus handling. Load with `defer` or initialize on component mount; for React, clean up observers/listeners on unmount. Use only one reveal engine. Existing global smooth scroll should remain untouched.
- `preview.html`: open locally after unzipping, without a web server or CDN. It demonstrates hover and keyboard interaction, not a full page clone.
- Next.js: move `assets/brands/` into `public/assets/brands/`, use `/assets/brands/...` URLs; map entries into stable keyed `<li>` elements. Keep intrinsic image dimensions and both layers mounted. For lazy-loaded below-fold logo pairs, ensure both states are decoded before interaction; the supplied demo eagerly loads the small set.

### Optional GSAP ScrollTrigger adapter (use only if GSAP already installed)

For sites with an existing GSAP setup, replace `brand-grid.js` with the adapter below; do not use `data-motion='ready'` or run the two systems concurrently. CSS still owns hover transitions. This is a suggested implementation, not the reference site's original source. Use existing project import conventions and register the plugin once.

```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function mountBrandGrid(section) {
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const items = [...section.querySelectorAll('.vb-item')];
    gsap.set(items, { opacity: 0, y: 24, scale: 0.97 });
    const triggers = ScrollTrigger.batch(items, {
      start: 'top 90%', once: true, interval: 0.1,
      onEnter: batch => gsap.to(batch, {
        opacity: 1, y: 0, scale: 1, duration: 0.6,
        stagger: 0.065, ease: 'power3.out', overwrite: true,
      }),
    });
    const revealFocus = e => {
      const item = e.target.closest('.vb-item');
      if (item) gsap.set(item, { opacity: 1, y: 0, scale: 1, overwrite: true });
    };
    section.addEventListener('focusin', revealFocus);
    return () => {
      section.removeEventListener('focusin', revealFocus);
      triggers.forEach(t => t.kill());
      gsap.killTweensOf(items);
      gsap.set(items, { clearProps: 'opacity,transform' });
    };
  });
  return () => mm.revert();
}
```

## 06 — Strict QA acceptance checklist

| Test | Pass condition |
|---|---|
| Desktop 1440/1430 | Five equal tracks; compare pitch ~265 px at 1430, tile dimensions within 3px of target; flat white geometric silhouettes |
| Responsive 1024, 768, 390, 320 | 5/3/2 columns by breakpoint; no horizontal overflow, clipping or overlapping hit areas |
| Asset integrity | Exactly 5 unique brand pairs, 10 PNG + 10 lossless WebP, transparency preserved; original aspect ratio unchanged; white alternate matches corresponding brand |
| Hover 1–5 | Only active shape changes color; both logo states overlap in place; no white flash or logo crop; background transitions smoothly |
| Rapid hover reversal | Move between two tiles 5 times, mouse out mid-transition; no delayed swap or stuck state |
| Keyboard | Tab traverses 5 links, visible focus, active logo state; Enter opens assigned destination |
| Touch | Single tap usable, no dependence on hover and no hidden information |
| Scroll | Reveal once, no jank, no pinning, no layout movement, no hidden content if JS fails |
| Reduced motion | All items visible immediately; focus still distinguishable; no animation |
| Performance | No animation layout writes on pointermove; no new JS/CSS dependency for base component; no asset errors |
| Reference parity | Record reference and implementation at same viewport, compare hover fill, entry/exit frames, easing, timing and shape motion; revise only measured deviations. Pending reference runtime access. |

### Cursor implementation instruction

Read this file and `assets/brands/manifest.json` completely. Implement only the About Us brand matrix; preserve existing VORDECH sections and global layout. Use the provided assets, CSS geometry, animation states and accessibility behaviors. Do not invent brand logos, use mock images, add carousel controls, copy third-party content or add a new theme. First render exactly five approved pairs. Run the viewport, interaction and asset tests above. Report any failures and do not describe the reference motion as exactly replicated without a live side-by-side comparison.

## 07 — QA executed on delivered component

Chromium inline rendering of the supplied HTML/CSS/JS and actual WebP asset bytes passed at 1440, 1430, 1024, 768, 390 and 320 px. Verified column counts, all ten image loads, five visible tiles, zero horizontal overflow, no JavaScript exceptions, hover-in on all five tiles, hover-out on final tile, keyboard traversal, reduced-motion and no-JavaScript default state. Direct file/URL navigation was blocked in the test environment, so the preview was tested by embedding the same CSS, JS and image data. Actual external link navigation, touch-device behavior, full VORDECH page integration, rapid reversal stress test and exact third-party motion parity remain unverified. See `reference/qa-results.json` and the captured desktop/mobile screenshots.
