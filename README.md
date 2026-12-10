# Vordech / Verdec

Public Next.js site (`frontend/`) and corporate admin API (`Backend/`).

## Commands

### Frontend

```bash
cd frontend
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm lint
```

### Backend

```bash
cd Backend
pnpm install
pnpm db:migrate
pnpm db:status
pnpm content:inventory
pnpm content:import -- --dry-run
pnpm content:import
pnpm dev
pnpm build
pnpm test
pnpm typecheck
```

## Environment

- `frontend/.env.example` — `BACKEND_URL`, `PUBLIC_CMS_SOURCE`, existing public keys
- `Backend/.env.example` — `DATABASE_URL`, `SESSION_SECRET`, owner bootstrap keys

Missing `DATABASE_URL` / `SESSION_SECRET` / `BACKEND_URL` fails closed for the process that needs them. Do not invent credentials.

## Docker

Postgres, the API, and the site run together. Copy `.env.docker.example` to `.env` and fill in the blank values first. `SESSION_SECRET` must be at least 32 characters, and the owner password at least 12.

```bash
docker compose up --build
```

The site is at http://localhost:3000 and the API at http://localhost:4000. The API applies database migrations before it listens. Admin login is http://localhost:3000/admin/login. `COOKIE_SECURE=false` is for this local HTTP setup; set it to `true` when the site is served over HTTPS.

## Admin

- UI: `/admin` (login at `/admin/login`)
- Design authority: `rules/admin/references/approved-admin-ui.png`
- Stack decisions: `rules/STACK_SELECTION.md`
- Integration map: `admin-integration-map.md`
