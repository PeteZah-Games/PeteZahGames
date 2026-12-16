#!/usr/bin/env bash
set -eu

cd "$(dirname "$0")"

node -e '
  const major = Number(process.versions.node.split(".")[0]);
  if (major < 22) {
    console.error("Node.js 22 or newer is required.");
    process.exit(1);
  }
'

if [ ! -x node_modules/.bin/vite ]; then
  echo "Dependencies are missing. Run 'npm install' first." >&2
  exit 1
fi

export NODE_ENV=development
export PORT="${PORT:-8080}"
export VITE_PORT="${VITE_PORT:-3000}"
export TOKEN_SECRET="${TOKEN_SECRET:-$(node -e 'process.stdout.write(require("node:crypto").randomBytes(32).toString("hex"))')}"
export TMDB_API_KEY="${TMDB_API_KEY:-local-development-placeholder}"

exec npm run start:dev
