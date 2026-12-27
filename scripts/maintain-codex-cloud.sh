#!/usr/bin/env bash

set -Eeuo pipefail

log() {
  printf '[communication:codex-cloud:maintenance] %s\n' "$*"
}

fail() {
  printf '[communication:codex-cloud:maintenance] ERROR: %s\n' "$*" >&2
  exit 1
}

repo_root="$(git rev-parse --show-toplevel 2>/dev/null)" || fail "Run this script from the Communication repository."
cd "$repo_root"
repo_root="$(pwd -P)"

unset npm_config_http_proxy npm_config_https_proxy npm_config_proxy

export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [[ -s "$NVM_DIR/nvm.sh" ]]; then
  # shellcheck source=/dev/null
  . "$NVM_DIR/nvm.sh"
  nvm use "$(tr -cd '0-9' < .nvmrc)" >/dev/null 2>&1 || true
elif [[ -d "/opt/node24/bin" ]]; then
  export PATH="/opt/node24/bin:$PATH"
fi
hash -r

if ! command -v node >/dev/null 2>&1 || [[ "$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || true)" != "24" ]]; then
  log "Node 24 not active; running full setup."
  exec bash scripts/setup-codex-cloud.sh
fi

if ! command -v pnpm >/dev/null 2>&1; then
  log "pnpm not active; running full setup."
  exec bash scripts/setup-codex-cloud.sh
fi

# A cached node_modules may belong to a different revision. Let pnpm
# reconcile it against the selected workspace without rewriting its lockfile.
log "Checking locked dependencies."
pnpm install --frozen-lockfile

log "Communication Codex Cloud maintenance complete."
