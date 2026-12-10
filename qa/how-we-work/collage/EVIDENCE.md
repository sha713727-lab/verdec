# How We Work collage — evidence (V4 performance)

**Binding brief:** `qa/how-we-work/collage/DESIGN-V4-PERFORMANCE.md` (supersedes V1–V3 for runtime; visual contract frozen from approved V3 layout)  
**Route:** `/how-we-work`  
**Controller:** `frontend/src/features/howWeWork/hooks/installFastWorkScene.ts`

## Scope

| Area | Status |
| --- | --- |
| Tile geometry / overlaps / HEAD copy / z-order | Preserved (no redesign) |
| ProcessScene / home / About / Insights | Untouched |
| GSAP in howWeWork motion path | Removed |
| `elementsFromPoint` hot path | Removed |

## Runtime architecture (V4 §§8–9)

- Single owned RAF; pointer handler only enqueues coords (≤64 path points)
- Arithmetic rotated face + tail hit testing (z then DOM order); erasing blocks cascade
- One `translate3d + rotate` write per changed non-erased tile
- WAAPI outer opacity fade, 1000ms quadratic in/out keyframes
- Layout (`refreshWorkLayout`) only on width/font invalidation
- Visit reset on full scene exit → re-entry; resize does not reset erasures
- Native scroll listener only (no ScrollTrigger/Lenis for this section)

## Production verification

Build: `pnpm build` (pass) · Serve: `pnpm start -p 3001`  
Browser automation viewport: **1426×770**, DPR 1, production `/how-we-work`

### Visual

| Check | Result |
| --- | --- |
| 33 tiles + 6 fragments | Pass |
| Pose B (`stageTop≈80U`, progress≈0) | Pass — interleaved pile, media/prose z=4 |
| `translate3d` poses | Pass |
| Simultaneous scroll + sweep erase | Pass (multiple tiles → `erasing`/`erased`) |
| Leave scene + re-enter reset | Pass (`intact=33`, `erased=0`) |
| Idle transform churn | Pass (`0` while at rest) |

### Performance (automation browser)

Instrument: rAF interval sampling during 3s simultaneous B→A scroll + pointer sweeps; `PerformanceObserver` longtasks.

| Metric | Measured |
| --- | --- |
| Usable frame samples | 82 |
| p50 frame interval | ≈33.3 ms |
| p95 frame interval | ≈33.4 ms |
| max usable interval | 33.5 ms |
| longtasks >50ms | **0** |
| Input path | coords-only enqueue; no layout reads / no `elementsFromPoint` |
| Scheduler | no idle transform writes |

**Note:** Cursor’s embedded browser appears compositor-capped near **~30 Hz** (p50≈33.3ms). That is an environment ceiling, not evidence of 60Hz delivery. Section 9.5’s ≈60FPS / p95≤20ms target should be re-confirmed in desktop Chrome DevTools on a 60Hz display with extensions disabled. No section-attributable >50ms long tasks were observed during the combined interaction.

`REFERENCE_RUNTIME_UNVERIFIED` for theothersideoftruth.com source timings.  
`VIDEO_ASSET_MISSING` — poster-first media remains.

## Commands

- `pnpm typecheck` — pass
- `pnpm lint` — pass
- `pnpm build` — pass
