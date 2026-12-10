# Service detail pages — EVIDENCE

## Preflight audit (before coding)

| Check | Result |
| --- | --- |
| Rules | `rules/` + `.cursor/rules/` — homepage design (fonts/colors/order/motion honesty), performance-security, Next baseline, feature architecture, ≤300 lines |
| Fonts | Self-hosted under `frontend/src/shared/fonts/` via `next/font/local`; CSS vars `--font-display` (Astonpoliz), `--font-heading` (Utendo), `--font-body` (Panton). No Google fonts. |
| Tokens | `--paper` `#f0eee7`, `--surface`, `--ink`, `--signal` `#9cc41c`, `--depth`, `--line` (+ dark variants in `designTokens.css`) |
| `/services` picker | Previously linked to `/contact?service=…`; retargeted to `/services/{slug}` |
| `::selection` | Confirmed absent before install (grep); now only in `selection.css` imported once via `globals.css` |
| Motion engines | Homepage keeps GSAP ScrollSmoother. Service-detail routes use package native IO + rAF only (no GSAP/Lenis on these pages) |

## Token map (service-detail root)

| Alias | Maps to |
| --- | --- |
| `--vd-display` | `--font-display` |
| `--vd-body` | `--font-body` |
| `--vd-bg` | `--paper` |
| `--vd-ink` | `--ink` |
| `--vd-dark` | `--depth` |
| `--vd-light` | `--surface` |
| `--vd-accent` | `--signal` |
| `--vd-accent-ink` | `#14170a` |
| `--vd-line` | `--line` |

Selection (app-wide): `--site-selection-bg: var(--signal)`; `--site-selection-fg: #14170a` (light + dark).

## Routes

| Slug | Title | Contact CTA |
| --- | --- | --- |
| `/services/flight-booking` | Flight booking | `/contact?service=travel` |
| `/services/truck-dispatch` | Dispatch | `/contact?service=dispatch` |
| `/services/finance-accounting` | Finance & Accounting | `/contact?service=finance` |
| `/services/technology-services` | Tech services | `/contact?service=technology` |

Invalid slug → `notFound()`. Static params via `generateStaticParams`.

Package `web-hosting/` assets + copy remapped to **Finance & Accounting** (`finance-accounting/`). No Hosting in nav/copy/routes.

## Assets

| Slug | Hero dims used | Notes |
| --- | --- | --- |
| flight-booking | 1672×941 | Package hero |
| truck-dispatch | 1672×941 | Package hero |
| finance-accounting | 826×459 | From hosting pack — **limited**; not upscaled |
| technology-services | 826×459 | Limited; not upscaled |

Alt text marks imagery as illustrative (not real VORDECH facilities).

**Production follow-up:** commission ≥2400px heroes for finance + tech.

Media path: `frontend/public/media/services/detail/{slug}/`.

## Hotel 6000 reference capture

Source: `https://www.hotel6000.ch/en` via `tools/capture-reference.mjs` (Node Playwright; Python unavailable on this machine).

Outputs: `reference-captures/` — viewports 1440×900, 1280×800, 768×1024, 390×844, 360×800; scroll samples; hover; selection; `capture-notes.json`.

### Verified from capture

- Structure-only reference (hero → editorial → discovery-style links). **No hotel brand/copy/photos shipped.**
- Capture notes: `gsap: true`, `scrollTrigger: true`, `webflow: true`, `lenis: false`. VORDECH detail pages intentionally do **not** load those libraries.
- Selection sample captured (`desktop-selection.png`). Hotel selection colors are **not** copied — VORDECH uses `--signal` / `#14170a`.
- Scroll samples show transform matrices on some nodes (carousel/parallax-like motion). Exact hotel timings **not measured** → VORDECH keeps DESIGN proposed timings (reveal ~0.85s, parallax ±4.5% / 32px cap).

### Unverified / deviations

- Several `desktop-1440-*-initial/scroll-00` frames are cookie-banner blank (~6 KB); usable evidence from `desktop-1280`, tablet, mobile, later scroll frames, and hover/selection shots.
- Pixel-perfect / hotel timing parity **not claimed**.
- No booking widget, newsletter, or hotel chrome on VORDECH pages.

## VORDECH QA (`vordech-qa-notes.json`)

Ran against production build `localhost:3010`:

- All four detail titles + CTAs correct; **no horizontal overflow**.
- Picker hrefs → four detail slugs.
- Selection computed: `background rgb(156, 196, 28)`, `color rgb(20, 23, 10)`.
- `prefers-reduced-motion: reduce` → no `.is-animating`/`.is-entering`; empty parallax shift.
- Screenshots: `vordech-*-desktop.png`, mid-scroll, finance mobile, reduced-motion, selection, services picker.

## Build

- `pnpm typecheck` — pass
- `pnpm lint` — pass
- `pnpm build` — pass; routes include `/services/flight-booking`, `truck-dispatch`, `finance-accounting`, `technology-services`

## Blockers / follow-ups

1. Finance + tech heroes limited to 826×459 — commission higher-res.
2. Prefer distinct crops later; some carousel cards reuse editorial assets (package behavior).
3. Hotel 1440 cookie blank frames — re-run capture after dismissing consent if stricter 1440 evidence needed.
