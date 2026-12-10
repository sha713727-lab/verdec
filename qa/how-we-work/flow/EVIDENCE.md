# How We Work Section 01 — flow kit evidence

Route: `/how-we-work`  
Verified: 2026-12-04 against `http://localhost:3000/how-we-work`  
Viewport baseline: 1440×771 (deviceScaleFactor 1) via CDP `Emulation.setDeviceMetricsOverride`

## Token map

| Kit token | VORDECH mapping | Resolved at runtime |
| --- | --- | --- |
| `--ww-bg` | `--paper` | `#f0eee7` / `rgb(240, 238, 231)` |
| `--ww-surface` | `--surface` | site surface |
| `--ww-text` | `--ink` | site ink |
| `--ww-muted` | `--ink-muted` | site muted |
| `--ww-accent` | `--signal` | `#9cc41c` / `rgb(156, 196, 28)` |
| `--ww-on-accent` | `#191a1e` | contrast on signal |
| `--ww-border` | `--line` | site line |
| `--ww-shadow` | `--shadow-md` | site shadow |
| `--ww-heading-font` | `--font-heading` | Utendo (`fontHeading`) |
| `--ww-body-font` | `--font-body` | Panton (`fontBody`) |
| `--ww-sticky-top` | `max(86px, 5.5rem)` | computed sticky top `88px` |
| `--ww-opening-space` | `104px` | H1 top ≈104px |

CTA: label **Get Started** → `/contact`.

## Files changed / added

### Feature (new under `howWeWork`)

- `frontend/src/features/howWeWork/ui/HowWeWorkFlowSection.tsx`
- `frontend/src/features/howWeWork/ui/HowWeWorkFlowSection.module.css`
- `frontend/src/features/howWeWork/ui/howWeWorkFlowBreakpoints.css`
- `frontend/src/features/howWeWork/hooks/mountHowWeWork.ts`
- `frontend/src/features/howWeWork/hooks/buildHowWeWorkRibbon.ts`
- `frontend/src/features/howWeWork/hooks/useHowWeWorkFlowMotion.ts`
- `frontend/src/features/howWeWork/model/howWeWorkFlowCopy.ts`

### Page chrome

- `frontend/src/features/howWeWork/ui/HowWeWorkPage.tsx` — empty intro spacer replaced with `HowWeWorkFlowSection`; collage `WorkMessageScene` + `WorkMotionMount` unchanged below
- `frontend/src/features/howWeWork/ui/HowWeWorkPage.module.css` — page background `--paper` for flow canvas

### Assets

- `frontend/public/media/how-we-work/flow/svg/*` (feature + step SVGs; sample greens recolored to `#9cc41c`; no `#548d79` remains)
- `frontend/public/media/how-we-work/flow/images/*` (optional WebP)
- Kit brief / modular source: `qa/how-we-work/flow/` (`DESIGN.md`, `CURSOR-INSTRUCTIONS.md`, `how-we-work.js/css`, `qa-captures/`, `reference/`)
- **Not shipped:** `preview-theme.css`, preview footer

### Explicitly untouched

- `WorkMessageScene` / `installFastWorkScene` / tile-eraser collage V4
- `frontend/src/features/home/ui/ProcessScene.tsx`
- About / Insights / SiteHeader / SiteFooter structure

## Motion contract

- Controller: kit `mountHowWeWork` (typed), single native passive `scroll` + one RAF
- No ScrollTrigger / Lenis / ScrollSmoother on this route/section
- Geometry refresh on resize/fonts; dashoffset in RAF; reverse retracts; rail anchor `0.405 * vh`
- Reduced-motion: CSS disables entrance animations; controller draws final paths immediately
- Separate from collage RAF (`installFastWorkScene`)

## Checkpoint notes (A–G @ ~1440×771)

Measured with CDP `Runtime.evaluate` (Grok Build window minimized — **screenshots could not paint**; geometry numbers below). Tolerance per DESIGN: ±4px H / ±8–12px V.

| CP | Result | Notes |
| --- | --- | --- |
| A opening | **PASS** | H1 center x≈713 y≈104; wrap 193–1233 (~1040); cards ~508 / gap 24; card top ≈341; dot screenY ≈234; stem+upper complete; CTA `/contact` |
| B row transition | **PASS** | Upper bottom ≈124 (target 128); lower top ≈148 / bottom ≈628; both legs visible (~0.93) |
| C merge | **PASS** | Row2 bottom ≈115; process top ≈343; marker 01 mid ≈500; merge progress 1 |
| D sticky middle | **PASS** | Sticky top ≈88; step 02 center ≈451; rail drawing; markers aligned to cards |
| E sticky late | **PASS** | Sticky Δ vs D = **0**; step 03 ≈202 / 04 ≈548; rail continuous |
| F exit | **PASS** | Rail progress 1; sticky released (top negative); collage section enters viewport |
| G reverse | **PASS** | Scroll to 0; rail/merge retracted; no overflow-x; no remount flicker (`ready` stays true) |

### Additional

- **390×844 mobile:** single-column features; path parts `stem/legL/mergeL/rail` only; process `display:block`; sticky static; no horizontal overflow (`scrollWidth === 390`)
- **prefers-reduced-motion:** media emulated; all paths progress ≈1 immediately (mobile path set)
- **Collage:** `main` order = `[data-ww-flow]` then `[aria-labelledby=work-heading]` collage; work heading present
- **typecheck / lint:** `pnpm typecheck` + `pnpm lint` clean (2026-12-04)

## Blockers / tooling limits

- Browser screenshots for A–G PNG capture failed: Grok Build window hidden/minimized (`page cannot paint a frame`). Geometry acceptance was verified via CDP measurements instead of visual PNG diffs.
- Performance profile / FPS recording not captured in this pass (tooling limitation); scroll + reverse behavior confirmed via path progress state.
