#!/usr/bin/env bash
# Sólo el entorno remoto de Claude. En la Mac las pruebas se ejecutan a pedido.
set -eu
[ "${CLAUDE_CODE_REMOTE:-}" = true ] || exit 0
cd "${CLAUDE_PROJECT_DIR:?}"
# Como máximo una continuación. La comprobación de la PR es independiente.
if node -e 'const input = require("node:fs").readFileSync(0,"utf8"); process.exit(input && JSON.parse(input).stop_hook_active === true ? 0 : 1)' ; then
  exit 0
fi
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
if ! env -i PATH="$PATH" HOME="$tmp" TMPDIR="$tmp" CI=true WRANGLER_SEND_METRICS=false \
    bash scripts/check.sh >"$tmp/check.log" 2>&1; then
  echo 'Falló el control rápido. Corregí la causa y repetí bash scripts/check.sh.' >&2
  tail -35 "$tmp/check.log" >&2
  exit 2
fi
