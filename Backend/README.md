# Vordech Backend

Fastify + PostgreSQL (`pg`) API for the Verdec corporate admin portal and published CMS reads.

## Commands

```bash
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

## Required environment

See `.env.example`. Missing `DATABASE_URL` or `SESSION_SECRET` fails closed at process start. Owner bootstrap requires `OWNER_BOOTSTRAP_EMAIL` and `OWNER_BOOTSTRAP_PASSWORD` when no users exist.

## Notes

- Auth: argon2id passwords, Postgres sessions, HttpOnly cookies
- Migrations: `node-pg-migrate` in `migrations/`
- Content import is idempotent via `import_ledger`; admin-edited insights are never overwritten
- Truck dispatch service brand link stays `unassigned` until an owner-approved brand exists
