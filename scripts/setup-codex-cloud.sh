#!/usr/bin/env bash

set -Eeuo pipefail

log() {
  printf '[communication:codex-cloud:setup] %s\n' "$*"
}

fail() {
  printf '[communication:codex-cloud:setup] ERROR: %s\n' "$*" >&2
  exit 1
}

repo_root="$(git rev-parse --show-toplevel 2>/dev/null)" || fail "Run this script from the Communication repository."
cd "$repo_root"
repo_root="$(pwd -P)"

expected_node_major="$(tr -cd '0-9' < .nvmrc)"
expected_pnpm_version="$(sed -n 's/.*"packageManager"[[:space:]]*:[[:space:]]*"pnpm@\([^"]*\)".*/\1/p' package.json | head -n 1)"
[[ -n "$expected_node_major" ]] || fail "Could not read Node major version from .nvmrc."
[[ -n "$expected_pnpm_version" ]] || fail "Could not read pnpm version from package.json packageManager."

unset npm_config_http_proxy npm_config_https_proxy npm_config_proxy

select_node24() {
  local current=""
  if command -v node >/dev/null 2>&1; then
    current="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || true)"
    [[ "$current" == "$expected_node_major" ]] && return 0
  fi

  if [[ -d "/opt/node24/bin" ]]; then
    export PATH="/opt/node24/bin:$PATH"
    hash -r
    current="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || true)"
    [[ "$current" == "$expected_node_major" ]] && return 0
  fi

  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  if [[ -s "$NVM_DIR/nvm.sh" ]]; then
    # shellcheck source=/dev/null
    . "$NVM_DIR/nvm.sh"
    nvm use "$expected_node_major" >/dev/null 2>&1 || nvm install "$expected_node_major"
    nvm alias default "$expected_node_major" >/dev/null 2>&1 || true
    hash -r
    current="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || true)"
    [[ "$current" == "$expected_node_major" ]] && return 0
  fi

  fail "Node ${expected_node_major}.x is required (found ${current:-none}); configure Node ${expected_node_major} in the Cloud environment."
}

select_node24

if command -v corepack >/dev/null 2>&1; then
  corepack enable >/dev/null 2>&1 || true
  corepack prepare "pnpm@${expected_pnpm_version}" --activate
elif ! command -v pnpm >/dev/null 2>&1; then
  npm install --global "pnpm@${expected_pnpm_version}" --no-audit --no-fund
fi
hash -r

actual_pnpm="$(pnpm --version 2>/dev/null || true)"
[[ -n "$actual_pnpm" ]] || fail "pnpm@${expected_pnpm_version} could not be activated."

node_bin_dir="$(dirname "$(command -v node)")"
profile_begin="# BEGIN:communication-codex-cloud"
profile_end="# END:communication-codex-cloud"
for shell_profile in "$HOME/.bashrc" "$HOME/.profile" "$HOME/.bash_profile"; do
  touch "$shell_profile"
  if ! grep -Fq "$profile_begin" "$shell_profile"; then
    printf '\n%s\nexport PATH="%s:$PATH"\n%s\n' "$profile_begin" "$node_bin_dir" "$profile_end" >> "$shell_profile"
  fi
done

log "Installing locked pnpm dependencies (pnpm@${actual_pnpm})."
pnpm install --frozen-lockfile

log "Communication Codex Cloud setup complete (Node $(node -v), pnpm $(pnpm --version))."
