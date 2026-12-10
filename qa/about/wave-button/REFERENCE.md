# Wave Reveal Button — reference lock

Source: https://framer.com/m/Wave-Reveal-Button-S1VRPa.js@fuWldc87dwJ27x3jDkBQ
Marketplace: https://www.framer.com/marketplace/components/wave-reveal-button/
Captured: 2026-05-02 (module static analysis + browser attempt)

## Module-derived motion (Framer generated component)

- Interaction driver: Framer Motion layout/gesture variants (not CSS transition alone)
- Transition: `{ type: "spring", bounce: 0, delay: 0, duration: 1 }`
- Wave element: masked dual-lobe organic vector (Wave Fill), absolute
- Rest geometry (Desktop): left -84px, top -100px, width 132px, height ~123px
- Hover/pressed geometry: bottom -153px, right -53px, width calc(100% + 137px), height ~307px
- Label: default dark → hover/pressed white
- Icon: dual arrow layers swap (default / hover colors)
- Pressed: content scale ~0.95
- Direction: organic blob expands from upper-left exterior to full button coverage (not a flat horizontal wipe)

## Local lock (independent recreation — no Framer runtime)

| Param | Locked value | Notes |
|---|---|---|
| Duration | 1000ms | Matches Framer spring duration:1 |
| Ease | cubic-bezier(.17,.84,.44,1) | Bounce-0 spring approximation |
| Wave shape | Independent dual-lobe SVG path | Visual match; not copied Framer package |
| Rest | translate3d(0, 108%, 0) scale(.42) | Fully below clip |
| Hover/focus | translate3d(0, -18%, 0) scale(1.55) | Full cover, curved edge cleared |
| FG swap | color transition same duration/ease | Rest ink → reveal paper |
| Reduced motion | transition: none; instant end state | B13 |
| Press | no extra transform on About CTAs | Preserve native active |

## Browser interactive preview

- Marketplace listing loaded; Show Preview opened companion site `https://waverevealbutton.framer.website/`.
- Rest-state CDP on Framer demo: button 184×45, wave fill at left -84 / top -100 / 132×123 (matches module CSS).
- Live Framer hover transform sampling via automation: **blocked** (gesture state not driven by class toggle; screenshots blocked while IDE window hidden). **B05 = BLOCKED**.
- Local About `/about` CDP: 8× `data-wave-scope="about"`; home `0`. Active wave end-state measured as `matrix(1.05,0,0,1.05,0,-22.17)` with `transition: transform 1s cubic-bezier(0.17, 0.84, 0.44, 1)`.

## Token mapping (VORDECH)

- Lime CTA: rest `--signal` / `--about-accent`; reveal `--about-navy` / `#0f1322`; fg rest `#14170a` / `--about-ink`; fg reveal `--about-paper` / `#f1efe8`
- Secondary/outline: rest transparent; reveal `--ink` or `--about-navy`; fg swaps accordingly
- Focus: `--signal` / `--about-accent`
