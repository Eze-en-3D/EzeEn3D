#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
node --check site.js
node --check public/modelos/visor.js
npm test
npm run check
