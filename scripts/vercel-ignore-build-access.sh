#!/usr/bin/env bash
# Vercel Ignored Build Step: exit 0 = skip, exit 1 = build.
# Root Directory = verticals/access → invoke as:
#   bash ../../scripts/vercel-ignore-build-access.sh
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${REPO_ROOT}"
if [ -z "${VERCEL_GIT_COMMIT_SHA:-}" ]; then exit 1; fi
if [ -z "${VERCEL_GIT_PREVIOUS_SHA:-}" ] || [ "${VERCEL_GIT_PREVIOUS_SHA}" = "0000000000000000000000000000000000000000" ]; then
  exit 1
fi
CHANGED="$(git diff --name-only "${VERCEL_GIT_PREVIOUS_SHA}" "${VERCEL_GIT_COMMIT_SHA}" || true)"
if [ -z "${CHANGED}" ]; then exit 1; fi
if echo "${CHANGED}" | grep -qE '^(verticals/access/|engine/|package(-lock)?\.json$|pnpm-lock\.yaml$|yarn\.lock$)'; then
  exit 1
fi
exit 0
