#!/bin/sh
set -eu
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo 'Install Node.js 24 before running the game.'
  exit 1
fi
export HOST=127.0.0.1 PORT=8087
if [ "${1:-}" = "--lan" ]; then export HOST=0.0.0.0 PORT=8080; fi
if [ "${1:-}" = "--check" ]; then export VIRAGE_CHECK=1; fi
exec node dist/server.cjs
