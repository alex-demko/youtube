#!/bin/bash
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Installing dependencies..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
(cd "$ROOT/vite-app" && npm install --silent)
(cd "$ROOT/webpack-app" && npm install --silent)

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Starting apps..."
echo "  ⚡ Vite:    http://localhost:3001"
echo "  📦 Webpack: http://localhost:3002"
echo "  Press Ctrl+C to stop"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

(cd "$ROOT/vite-app" && npm run dev) &
(cd "$ROOT/webpack-app" && npm run dev) &

wait
