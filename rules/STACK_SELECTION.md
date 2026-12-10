# Vordech / Verdec — Stack Selection

**Authority:** This file records decisions for **this** repository. It overrides foreign footnotes from recovered rule packs (RunRacks npm/WHMCS, GreenTech Express/Drizzle, etc.).

| Concern | Decision |
| --- | --- |
| Package manager | **pnpm** `10.18.0` (match frontend lockfile policy); CI uses `--frozen-lockfile` |
| Public + Admin UI | Next.js App Router in `frontend/` — admin at `/admin/*` |
| Backend HTTP | **Fastify** + TypeScript strict in `Backend/` |
| SQL access | Parameterized **`pg`** only (no ORM) |
| Migrations | **`node-pg-migrate`** — single runner, ledger, deploy lock |
| Validation | Fastify JSON Schema + type provider |
| Auth | Backend-owned sessions: Postgres `users` / `sessions`, **argon2id**, Fastify secure cookies; invite-only admin; no public signup |
| Frontend ↔ Backend | Server-only `BACKEND_URL`; narrow BFF under `frontend/src/app/api/backend/` + `/api/auth/`; HttpOnly cookies; CSRF/origin checks |
| Styling (admin) | CSS Modules + admin tokens in `frontend/src/features/adminShell/`; no GSAP in admin |
| File limit | **300 lines** per maintained file (Backend + admin UI) |
| Money | `numeric` / `bigint` minor units + currency; never JS float |
| Flight booking | Permanently excluded from services, CMS, nav, and import |

## Conflict resolution

1. This `STACK_SELECTION.md` + Vordech `.cursor/rules/` + `NODEJS_POSTGRESQL_BACKEND_PRODUCTION_RULES.md` / `FRONTEND_BACKEND_POSTGRESQL_INTEGRATION_DESIGN.md` defaults.
2. Recovered GreenTech / RunRacks / barbarshop rule packs inform patterns only; Express, Drizzle, npm, WHMCS footnotes do **not** apply.
3. Never copy Jump If Zero production DB credentials, employees, or records into Verdec.

## Required environment keys (names only)

| Key | Owner | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Backend | App DML role connection string |
| `DATABASE_MIGRATE_URL` | Backend migrate | Optional separate migration-role URL; falls back to `DATABASE_URL` |
| `BACKEND_URL` | Frontend (server-only) | Origin of Fastify API |
| `SESSION_COOKIE_NAME` | Backend | HttpOnly session cookie name |
| `SESSION_SECRET` | Backend | Cookie / session signing material |
| `OWNER_BOOTSTRAP_EMAIL` | Backend | Invite-only first owner; fails closed if unset at bootstrap |
| `OWNER_BOOTSTRAP_PASSWORD` | Backend | First owner password; never commit |
| `MEDIA_ROOT` | Backend | Local media store root (or object-store adapter config) |
| `CONTACT_ENQUIRY_WEBHOOK_URL` | Frontend | Existing public enquiry path |
| `NEXT_PUBLIC_LINKEDIN_URL` | Frontend | Public LinkedIn only |

## Blockers recorded at Phase A

- **`DATABASE_URL` unset** in the local environment. PostgreSQL 17 service is running (`postgresql-x64-17`) but no credentials are available in-repo. Migration/import against a live DB is blocked until the operator supplies `DATABASE_URL` (and bootstrap secrets). Code, migrations, and dry-run inventory continue without a live DB.
- **Truck dispatch brand** not present in `brandsManifest.ts`. Service slug `truck-dispatch` remains public; brand link stays **unassigned/draft** until owner-approved name exists. Do not invent a domain.
