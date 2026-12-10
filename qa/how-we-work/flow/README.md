# VORDECH — How We Work / Section 01

## Start here
Open `PREVIEW.html` directly in Chrome/Edge. It contains all demo CSS, JS and SVG images inline and needs no internet, server, package install or build step. Scroll through the four feature cards and sticky four-step journey, then scroll back up. The separate `index.html` and `src/` are the modular reference implementation; run `python -m http.server 8000` from this directory to use them through localhost.

## Package contents
- `DESIGN.md`: the full strict reference audit and implementation contract.
- `CURSOR-INSTRUCTIONS.md`: integration prompt and mapping requirements.
- `PREVIEW.html`: self-contained interactive preview, not production theme.
- `index.html`, `src/how-we-work.css`, `src/how-we-work.js`: modular markup, scoped layout and native scroll-driven SVG controller. `src/preview-theme.css` is for standalone preview only.
- `assets/svg/`: four editable feature compositions, four process diagrams, standalone sample vector portrait, and connector schematic. The actual ribbon is calculated from DOM geometry at runtime, not imported as a fixed image.
- `assets/images/`: high-resolution WebP exports of the same illustrations, optional raster alternatives. Feature art is 1476×972; step graphics 488×240; portrait 560×660. SVG is the preferred scalable format.
- `reference/`: five screenshots supplied by the user, internal QA only; not production assets.
- `qa/`: Chromium automated checkpoint captures, script and measured results.

## Preview versus production
The actual VORDECH repository, rules folder, fonts, logo, palette, and contact URL were not provided. The standalone preview therefore uses a clearly isolated sample palette/system font and a functional jump to its preview footer. In production map the exact existing tokens/fonts, replace the sample V mark with the actual brand symbol, recolor original editable SVGs to the theme, and connect the CTA to the verified existing route. Do not ship preview-theme.css or the preview footer. Use SVG sources, not hardcoded screenshots.

The consultation portrait is an original stylized vector sample, not a photograph. The photo-generation attempt did not complete and external photo retrieval was blocked. Replace this layer with a licensed or generated photographic portrait if the photographic reference treatment is mandatory. No sample person is represented as an actual employee.

Preview adjustments: to match the supplied viewport screenshot's card top (335px), standalone opening space is 98px and branch space 149px; DESIGN.md's independent heading/spacing numbers sum to 346px, so screenshot card position takes precedence in preview. The supporting sticky copy uses “From the first brief,” instead of “From the first conversation,” to keep a three-line desktop heading with the sample font. Resolve typography against real project rules. The preview uses exact scroll anchoring without damping to minimize lag; no GSAP dependency. The optional icon bounce and hover art zoom are disabled. The timeline is not scroll-hijacked. Sample art colors are authorable, not verified VORDECH brand colors.

## QA scope
22 measured checks in Chromium headless with the HTML/CSS/JS and SVGs inlined because localhost navigation was blocked by the test environment. Checkpoints include desktop opening, row transition, merge, sticky, exit, reverse, seven additional viewport sizes and reduced motion. See `qa/results.json` for actual coordinates and screenshots. This is not verification of the production framework, real device interaction, performance frame rate, exact live Fruitful motion or actual project theme. The source MD documents those remaining acceptance tests. All assets are local and the preview requires no external URLs.
