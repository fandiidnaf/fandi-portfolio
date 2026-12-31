#!/usr/bin/env bash
# Core agent-agnostic verification entrypoint for fandi-portfolio (Strict tier).
# Usage: scripts/loop/verify.sh [fast | commit | full | status]
set -euo pipefail

MODE="${1:-fast}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
cd "$REPO_ROOT"

DEFAULT_MAX_ATTEMPTS=3

if [ "${LOOP_SKIP:-0}" = "1" ] && [ "$MODE" != "status" ]; then
  echo "[loop] WARN: verification skipped via LOOP_SKIP=1 (CI will still enforce full checks)" >&2
  exit 0
fi

# Collect changed files relative to repo root
list_changed_files() {
  local scope="$1"
  if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    return 0
  fi

  if [ "$scope" = "staged" ]; then
    git diff --name-only --cached --diff-filter=ACMRD 2>/dev/null || true
    return 0
  fi

  {
    if git rev-parse --verify HEAD^{commit} >/dev/null 2>&1; then
      git diff --name-only --diff-filter=ACMRD HEAD 2>/dev/null || true
    else
      git diff --name-only --cached --diff-filter=ACMRD 2>/dev/null || true
    fi
    git ls-files --others --exclude-standard -- . ':(exclude).agy-profile' 2>/dev/null || true
  } | sort -u
}

is_relevant_fast_file() {
  local f="$1"
  case "$f" in
    .agy-profile|*.md|docs/*|*.txt|*.pdf|*.png|*.jpg|*.jpeg|*.webp|*.gif|*.ico)
      # Still wake up if compliance assets are touched or deleted
      case "$f" in
        public/app-ads.txt|public/google0f28e4ba386520d1.html) return 0 ;;
        *) return 1 ;;
      esac
      ;;
    *)
      return 0
      ;;
  esac
}

is_lintable_file() {
  local f="$1"
  case "$f" in
    *.ts|*.tsx|*.js|*.jsx|*.mjs|*.cjs)
      [ -f "$f" ] && return 0
      return 1
      ;;
    *) return 1 ;;
  esac
}

print_review_reminder() {
  local scope="$1"
  command -v python3 >/dev/null 2>&1 || return 0
  git rev-parse --is-inside-work-tree >/dev/null 2>&1 || return 0

  python3 - "$scope" <<'PY'
import re
import subprocess
import sys

scope = sys.argv[1]

def git_out(args):
    p = subprocess.run(["git", *args], capture_output=True, text=True)
    return p.stdout if p.returncode == 0 else ""

if scope == "staged":
    numstat = git_out(["diff", "--cached", "--numstat"])
    untracked = []
else:
    numstat = git_out(["diff", "--numstat", "HEAD"])
    untracked = [
        line.strip()
        for line in git_out(["ls-files", "--others", "--exclude-standard", "--", ".", ":(exclude).agy-profile"]).splitlines()
        if line.strip()
    ]

logic_re = re.compile(r"^(src/|scripts/loop/|\.github/|next\.config\.ts$|vercel\.json$|eslint\.config\.mjs$)")
sensitive_re = re.compile(r"^(next\.config\.ts$|vercel\.json$|src/data/cv\.ts$|src/data/profile\.ts$|\.github/|scripts/loop/)")

logic_lines = 0
logic_files = set()
sensitive_hits = set()

for line in numstat.splitlines():
    parts = line.split("\t")
    if len(parts) < 3:
        continue
    added, deleted, path = parts[0], parts[1], parts[2]
    if not logic_re.search(path):
        continue
    logic_files.add(path)
    if sensitive_re.search(path):
        sensitive_hits.add(path)
    if added.isdigit():
        logic_lines += int(added)
    if deleted.isdigit():
        logic_lines += int(deleted)

for path in untracked:
    if not logic_re.search(path):
        continue
    logic_files.add(path)
    if sensitive_re.search(path):
        sensitive_hits.add(path)
    try:
        with open(path, "r", encoding="utf-8", errors="ignore") as fh:
            logic_lines += sum(1 for _ in fh)
    except OSError:
        pass

reasons = []
if logic_lines >= 80:
    reasons.append(f"{logic_lines} logic lines (>= 80)")
if len(logic_files) >= 3:
    reasons.append(f"{len(logic_files)} logic files (>= 3)")
if sensitive_hits:
    sample = ", ".join(sorted(sensitive_hits)[:3])
    reasons.append(f"sensitive path(s): {sample}")

if reasons:
    print(f"[loop] review recommended: {'; '.join(reasons)} — run fresh-context review using scripts/loop/review-prompt.md")
PY
}

run_eslint_on_files() {
  local label="$1"
  shift
  if [ "$#" -eq 0 ]; then
    echo "[loop] PASS: $label (no lintable files changed)"
    return 0
  fi
  if [ -x "$REPO_ROOT/node_modules/.bin/eslint" ]; then
    bash "$SCRIPT_DIR/compact.sh" "$label" -- "$REPO_ROOT/node_modules/.bin/eslint" "$@"
  elif command -v bunx >/dev/null 2>&1; then
    bash "$SCRIPT_DIR/compact.sh" "$label" -- bunx --no-install eslint "$@"
  else
    echo "[loop] ERROR: eslint binary not found; run 'bun install'" >&2
    return 1
  fi
}

run_typecheck() {
  local label="$1"
  if [ -x "$REPO_ROOT/node_modules/.bin/tsc" ]; then
    bash "$SCRIPT_DIR/compact.sh" "$label" -- "$REPO_ROOT/node_modules/.bin/tsc" --noEmit
  elif command -v bun >/dev/null 2>&1; then
    bash "$SCRIPT_DIR/compact.sh" "$label" -- bun run typecheck
  else
    echo "[loop] ERROR: tsc/bun not found" >&2
    return 1
  fi
}

run_status() {
  echo "Loop Engineering status (tier: Strict)"
  echo "  repo: $REPO_ROOT"
  echo "  max_attempts: ${LOOP_MAX_ATTEMPTS:-$DEFAULT_MAX_ATTEMPTS}"
  echo "  hooksPath: $(git config --get core.hooksPath 2>/dev/null || echo '<not set>')"
  for tool in bash python3 jq git bun node; do
    if command -v "$tool" >/dev/null 2>&1; then
      echo "  tool $tool: OK"
    else
      echo "  tool $tool: MISSING"
    fi
  done
  for bin in eslint tsc next; do
    if [ -x "$REPO_ROOT/node_modules/.bin/$bin" ]; then
      echo "  local bin $bin: OK"
    else
      echo "  local bin $bin: MISSING"
    fi
  done
  echo "  overrides: LOOP_SKIP=${LOOP_SKIP:-0} LOOP_ALLOW_SUPPRESS=${LOOP_ALLOW_SUPPRESS:-0} LOOP_ALLOW_TEST_REMOVAL=${LOOP_ALLOW_TEST_REMOVAL:-0} LOOP_ALLOW_SECRET_FP=${LOOP_ALLOW_SECRET_FP:-0} LOOP_VERBOSE=${LOOP_VERBOSE:-0}"
}

case "$MODE" in
  status)
    run_status
    ;;

  fast)
    CHANGED="$(list_changed_files working)"
    RELEVANT_FILES=()
    LINT_FILES=()
    NEED_TYPECHECK=0

    while IFS= read -r f; do
      [ -n "$f" ] || continue
      if is_relevant_fast_file "$f"; then
        RELEVANT_FILES+=("$f")
      fi
      if is_lintable_file "$f"; then
        LINT_FILES+=("$f")
        case "$f" in
          *.ts|*.tsx|*.mts|*.cts) NEED_TYPECHECK=1 ;;
        esac
      fi
      case "$f" in
        tsconfig.json|next.config.ts) NEED_TYPECHECK=1 ;;
      esac
    done <<< "$CHANGED"

    if [ "${#RELEVANT_FILES[@]}" -eq 0 ]; then
      exit 0
    fi

    RC=0
    bash "$SCRIPT_DIR/anti_gaming.sh" --mode fast || RC=1
    if [ "${#LINT_FILES[@]}" -gt 0 ]; then
      run_eslint_on_files "eslint (changed)" "${LINT_FILES[@]}" || RC=1
    fi
    if [ "$NEED_TYPECHECK" -eq 1 ]; then
      run_typecheck "typecheck (tsc --noEmit)" || RC=1
    fi
    if [ "$RC" -eq 0 ]; then
      print_review_reminder working
    fi
    exit "$RC"
    ;;

  commit)
    SCOPE="working"
    if git rev-parse --is-inside-work-tree >/dev/null 2>&1 && ! git diff --cached --quiet --ignore-submodules -- 2>/dev/null; then
      SCOPE="staged"
    fi

    CHANGED="$(list_changed_files "$SCOPE")"
    LINT_FILES=()
    while IFS= read -r f; do
      [ -n "$f" ] || continue
      if is_lintable_file "$f"; then
        LINT_FILES+=("$f")
      fi
    done <<< "$CHANGED"

    RC=0
    bash "$SCRIPT_DIR/anti_gaming.sh" --mode commit || RC=1
    if [ "${#LINT_FILES[@]}" -gt 0 ]; then
      run_eslint_on_files "eslint ($SCOPE)" "${LINT_FILES[@]}" || RC=1
    fi
    run_typecheck "typecheck (tsc --noEmit)" || RC=1
    if [ "$RC" -eq 0 ]; then
      print_review_reminder "$SCOPE"
    fi
    exit "$RC"
    ;;

  full)
    RC=0
    bash "$SCRIPT_DIR/anti_gaming.sh" --mode full || RC=1
    bash "$SCRIPT_DIR/compact.sh" "typecheck" -- bun run typecheck || RC=1
    bash "$SCRIPT_DIR/compact.sh" "lint" -- bun run lint || RC=1
    bash "$SCRIPT_DIR/compact.sh" "build" -- bun run build || RC=1
    exit "$RC"
    ;;

  *)
    echo "Usage: $0 [fast | commit | full | status]" >&2
    exit 2
    ;;
esac
