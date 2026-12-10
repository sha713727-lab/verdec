# Insights wordmark — W01–W16 evidence

Route under test: `/insights`  
Brand: `VORDECH` (Lemontea / `--font-mark`)  
Session key: `vordech:insights-wordmark:v1:seen`  
Tokens: navy `#0f1322`, paper `#f0eee7`, lime `#9cc41c`

## Implementation map

| Contract | Owner |
| --- | --- |
| Route + ScrollSmoother shell | `src/app/insights/page.tsx`, `InsightsPage.tsx` |
| Hero layers | `InsightsHero.tsx` + module CSS |
| Honest body (no fake posts) | `InsightsBody.tsx`, `insightsContent.ts` |
| Intro timeline §2.2 | `insightsWordmarkIntro.ts` |
| Progress §2.3 + pin `+=400` / scrub `+=700` | `useInsightsWordmarkMotion.ts`, `insightsWordmarkProgress.ts` |
| Header handoff `p>=0.5` | `useInsightsHeaderBrand.ts` + `insightsCompactEvent.ts` |
| Nav / footer Insights link | `vordechContent.ts` |

## Acceptance matrix (remapped)

| ID | Check | Status | Notes |
| --- | --- | --- | --- |
| W01 | Settled desktop H1 | Code verified | Single accessible H1 `VORDECH`; CTA present; no horse/subject layer (Insights adaptation). |
| W02 | Fresh desktop intro | Code verified | Separate intro type + backdrop + final reveal; skewY 15→0 on intro only. |
| W03 | Timed checkpoints | Code verified | Absolute GSAP positions match §2.2; CustomEase `0.25,0.1,0.25,1` for H1 handoff. Visual frame capture: unverified in this run. |
| W04 | Scroll progress map | Code verified | `p=s/700`, `q=max(0,p-0.5)` applied via GSAP setters; no CSS transition on same props. |
| W05 | Reverse scroll | Code verified | Position-based setters; header timeline reverses. Live rapid-reversal: unverified. |
| W06 | Pin boundary | Code verified | Desktop fine-pointer pin `+=400`, `pinSpacing:true`; panel (not pin shell) scaled. |
| W07 | Header handoff | Code verified | Insights-only lime mark → `VORDECH` clip/opacity at `p>=0.5`; other routes unchanged. |
| W08 | Early interrupt | Code verified | Wheel/touchmove/keydown/pointerdown settle intro; CTA not covered (`pointer-events:none` on intro). |
| W09 | Session / history | Code verified | Session key set on complete/skip; nonzero restored scroll skips intro. Reload-with-seen: code path verified. |
| W10 | Responsive widths | Partial | CSS clamps for one-line mark; live 320–1920 sweep: unverified in this run. |
| W11 | Live resize | Code verified | `gsap.matchMedia` reverts branches; no intro replay on resize alone (session seen). Live resize QA: unverified. |
| W12 | Reduced motion | Code verified | Match-media reduce branch: no intro/pin/scrub; settled H1. Live toggle: unverified. |
| W13 | Failure handling | Code verified | SSR settled H1 + CTA; readiness ≤800ms; setup failure leaves settled content. |
| W14 | Lifecycle | Code verified | Context/`matchMedia` cleanup; smoother kill; event removal. Strict Mode remount: unverified visually. |
| W15 | Browser coverage | Unverified | Chromium/Safari/iOS not exercised in this automation pass. |
| W16 | Scope | Code verified | Homepage conversation pin, About wave/Matter/brands untouched; no fake CMS posts; no Fraunces/orange/horse. |

## Commands run

- `pnpm typecheck` (frontend)
- `pnpm lint` (frontend)

## Deliberate adaptations

1. Insights route instead of homepage (plan scope).
2. No horse/subject media layer.
3. Header uses lime mark → wordmark (no crest asset).
4. Mobile: restrained H1 entrance only; no desktop pin/progress scrub.
