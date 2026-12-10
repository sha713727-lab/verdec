# Vordech frontend

Next.js App Router application governed by [`../rules/NEXTJS_FRONTEND_PRODUCTION_RULES.md`](../rules/NEXTJS_FRONTEND_PRODUCTION_RULES.md).

## Stack

- Next.js 16 (Cache Components), React 19, strict TypeScript
- pnpm (`packageManager` pinned)
- CSS Modules + design tokens
- Self-hosted fonts via `next/font/local`

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm fonts:subset
```

## Typography

Initial route loads Panton (body), Utendo (heading), and Astonpoliz (display) as latin-subset woff2 files. Deferred faces (Big Noodle Titling, Champagne Limousines, Lemontea, Aliens and Cows, Eight One) live in `src/shared/config/deferredFonts.ts` and must not be imported from the root layout.
