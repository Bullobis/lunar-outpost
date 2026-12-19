#!/usr/bin/env bash
# 把 web/src 打包成单文件 web/bundle.js（IIFE，可直接 file:// 打开）
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [ ! -d node_modules/three ] || [ ! -x node_modules/.bin/esbuild ]; then
  npm install --no-audit --no-fund
fi

./node_modules/.bin/esbuild web/src/main.js \
  --bundle --format=iife --minify --target=es2020 \
  --outfile=web/bundle.js

echo "OK: web/bundle.js"