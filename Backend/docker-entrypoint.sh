#!/bin/sh
set -eu
node --import ./scripts/load-env.mjs \
  ./node_modules/node-pg-migrate/bin/node-pg-migrate.js \
  up --migrations-dir migrations
exec node dist/src/index.js
