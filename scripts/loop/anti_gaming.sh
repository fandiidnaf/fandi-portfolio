#!/usr/bin/env bash
# Strict anti-reward-hacking, secret-scanning, and portfolio policy checker.
# Usage: scripts/loop/anti_gaming.sh --mode [fast|commit|full]
#
# Strictly separated override flags:
#   LOOP_ALLOW_SUPPRESS=1      allow newly added lint/type suppressions only
#   LOOP_ALLOW_TEST_REMOVAL=1  allow skipped tests or net assertion deletions only
#   LOOP_ALLOW_SECRET_FP=1     last-resort override for verified secret false positives
#                              (NEVER disabled by SUPPRESS or TEST_REMOVAL flags)
set -euo pipefail

MODE="fast"
while [ "$#" -gt 0 ]; do
  case "$1" in
    --mode)
      MODE="${2:-}"
      shift 2
      ;;
    --mode=*)
      MODE="${1#--mode=}"
      shift
      ;;
    *)
      echo "[loop] ERROR: unknown argument: $1" >&2
      exit 2
      ;;
  esac
done

case "$MODE" in
  fast|commit|full) ;;
  *)
    echo "[loop] ERROR: invalid mode '$MODE' (expected fast|commit|full)" >&2
    exit 2
    ;;
esac

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "[loop] WARN: not inside a git work tree; skipping diff-based anti-gaming checks" >&2
  exit 0
fi

if ! command -v python3 >/dev/null 2>&1; then
  echo "[loop] ERROR: python3 is required for anti_gaming.sh" >&2
  exit 1
fi

REPO_ROOT="$(git rev-parse --show-toplevel)"
cd "$REPO_ROOT"

verify_commit() {
  local ref="$1"
  [ -n "$ref" ] || return 1
  case "$ref" in
    0000000000000000000000000000000000000000) return 1 ;;
  esac
  git rev-parse --verify "${ref}^{commit}" >/dev/null 2>&1
}

resolve_full_base() {
  local explicit="${LOOP_BASE_SHA:-${GITHUB_BASE_SHA:-}}"
  local head_sha
  head_sha="$(git rev-parse --verify HEAD^{commit} 2>/dev/null || true)"

  if [ -n "$explicit" ]; then
    if verify_commit "$explicit"; then
      local explicit_sha
      explicit_sha="$(git rev-parse --verify "${explicit}^{commit}")"
      if [ "$explicit_sha" = "$head_sha" ]; then
        printf '%s' "__EMPTY__"
      else
        printf '%s' "$explicit_sha"
      fi
      return 0
    else
      echo "[loop] WARN: explicit base SHA '$explicit' is invalid/all-zero/unreachable; trying fallbacks" >&2
    fi
  fi

  local candidate=""
  if [ -n "${GITHUB_BASE_REF:-}" ]; then
    candidate="origin/${GITHUB_BASE_REF}"
    if verify_commit "$candidate"; then
      printf '%s' "$candidate"
      return 0
    fi
  fi

  if candidate="$(git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}' 2>/dev/null || true)"; then
    if [ -n "$candidate" ] && verify_commit "$candidate"; then
      printf '%s' "$candidate"
      return 0
    fi
  fi

  for candidate in origin/main main; do
    if verify_commit "$candidate"; then
      printf '%s' "$candidate"
      return 0
    fi
  done

  if [ "${CI:-false}" = "true" ] || [ -n "${GITHUB_ACTIONS:-}" ]; then
    if verify_commit "HEAD~1"; then
      echo "[loop] WARN: no remote base resolved in CI; falling back to HEAD~1...HEAD" >&2
      printf '%s' "HEAD~1"
      return 0
    fi
    echo "[loop] WARN: single-commit CI checkout with no resolvable base; skipping diff scan" >&2
    printf '%s' "__EMPTY__"
    return 0
  fi

  printf '%s' "__DIRTY__"
}

DIFF_CONTENT=""
SCAN_UNTRACKED=0
INCLUDE_NEXT_CONFIG_DEBT_WARN=0

if [ "$MODE" = "fast" ]; then
  if verify_commit HEAD; then
    DIFF_CONTENT="$(git diff -U0 --diff-filter=ACMR HEAD -- . ':(exclude)bun.lock' ':(exclude)*.tsbuildinfo' 2>/dev/null || true)"
  else
    DIFF_CONTENT="$(git diff -U0 --cached --diff-filter=ACMR -- . ':(exclude)bun.lock' ':(exclude)*.tsbuildinfo' 2>/dev/null || true)"
  fi
  SCAN_UNTRACKED=1
elif [ "$MODE" = "commit" ]; then
  if ! git diff --cached --quiet --ignore-submodules -- 2>/dev/null; then
    DIFF_CONTENT="$(git diff -U0 --cached --diff-filter=ACMR -- . ':(exclude)bun.lock' ':(exclude)*.tsbuildinfo' 2>/dev/null || true)"
  else
    if verify_commit HEAD; then
      DIFF_CONTENT="$(git diff -U0 --diff-filter=ACMR HEAD -- . ':(exclude)bun.lock' ':(exclude)*.tsbuildinfo' 2>/dev/null || true)"
    fi
    SCAN_UNTRACKED=1
  fi
else
  INCLUDE_NEXT_CONFIG_DEBT_WARN=1
  BASE_REF="$(resolve_full_base)"
  case "$BASE_REF" in
    __EMPTY__)
      DIFF_CONTENT=""
      ;;
    __DIRTY__)
      echo "[loop] WARN: no remote base resolved locally; scanning working-tree changes" >&2
      if verify_commit HEAD; then
        DIFF_CONTENT="$(git diff -U0 --diff-filter=ACMR HEAD -- . ':(exclude)bun.lock' ':(exclude)*.tsbuildinfo' 2>/dev/null || true)"
      fi
      SCAN_UNTRACKED=1
      ;;
    *)
      DIFF_CONTENT="$(git diff -U0 --diff-filter=ACMR "${BASE_REF}...HEAD" -- . ':(exclude)bun.lock' ':(exclude)*.tsbuildinfo' 2>/dev/null || true)"
      ;;
  esac
fi

UNTRACKED_LIST=""
if [ "$SCAN_UNTRACKED" -eq 1 ]; then
  UNTRACKED_LIST="$(git ls-files --others --exclude-standard -- . ':(exclude).agy-profile' ':(exclude)bun.lock' ':(exclude)*.tsbuildinfo' 2>/dev/null || true)"
fi

DIFF_TMP="$(mktemp "${TMPDIR:-/tmp}/loop-diff-XXXXXX")"
UNTRACKED_TMP="$(mktemp "${TMPDIR:-/tmp}/loop-untracked-XXXXXX")"
trap 'rm -f "$DIFF_TMP" "$UNTRACKED_TMP"' EXIT
printf '%s\n' "$DIFF_CONTENT" >"$DIFF_TMP"
printf '%s\n' "$UNTRACKED_LIST" >"$UNTRACKED_TMP"

python3 - "$MODE" "$DIFF_TMP" "$UNTRACKED_TMP" "$INCLUDE_NEXT_CONFIG_DEBT_WARN" <<'PY'
import os
import re
import sys

mode, diff_path, untracked_path, warn_debt_flag = sys.argv[1:5]
warn_debt = warn_debt_flag == "1"

allow_suppress = os.environ.get("LOOP_ALLOW_SUPPRESS") == "1"
allow_test_removal = os.environ.get("LOOP_ALLOW_TEST_REMOVAL") == "1"
allow_secret_fp = os.environ.get("LOOP_ALLOW_SECRET_FP") == "1"

if allow_suppress:
    print("[loop] WARN: LOOP_ALLOW_SUPPRESS=1 active (lint/type suppressions only; secret scan still active)", file=sys.stderr)
if allow_test_removal:
    print("[loop] WARN: LOOP_ALLOW_TEST_REMOVAL=1 active (test skip/assertion deletions only; secret scan still active)", file=sys.stderr)
if allow_secret_fp:
    print("[loop] WARN: LOOP_ALLOW_SECRET_FP=1 active (secret scan false-positive override — use sparingly!)", file=sys.stderr)

SUPPRESS_RE = re.compile(
    r"(eslint-disable(?:-next-line|-line)?|@ts-ignore|@ts-nocheck|@ts-expect-error|"
    r"#\s*noqa|#\s*type:\s*ignore|//nolint|#\[allow\()"
)
TEST_SKIP_RE = re.compile(
    r"(\.(?:skip|only)\s*\(|\bit\.todo\s*\(|\bxit\s*\(|\bxdescribe\s*\(|"
    r"@pytest\.mark\.skip\b|\bt\.Skip\s*\(|#\[ignore\])"
)
ASSERT_RE = re.compile(r"\b(expect|assert|assertEqual|assertTrue|assertFalse|assertThrows)\s*\(")

# High-signal secret patterns (never disabled by LOOP_ALLOW_SUPPRESS or LOOP_ALLOW_TEST_REMOVAL)
SECRET_PATTERNS = [
    ("AWS access key", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("GitHub token", re.compile(r"\bgh[pousr]_[A-Za-z0-9_]{36,}\b|\bgithub_pat_[A-Za-z0-9_]{22,}\b")),
    ("OpenAI/Anthropic API key", re.compile(r"\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{20,}\b")),
    ("Google API key", re.compile(r"\bAIza[0-9A-Za-z_-]{35}\b")),
    ("Slack token", re.compile(r"\bxox[baprs]-[0-9A-Za-z-]{10,}\b")),
    ("Private key block", re.compile(r"-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----")),
    (
        "Hardcoded secret assignment",
        re.compile(
            r"""(?i)\b(?:api_?key|secret|access_?token|private_?key|password)\s*[:=]\s*['"][A-Za-z0-9+/=_\-]{16,}['"]"""
        ),
    ),
]
PLACEHOLDER_RE = re.compile(
    r"(?i)(example|placeholder|your_|dummy|changeme|replace_me|process\.env|NEXT_PUBLIC_|xxxx|<.*>)"
)

EXCLUDED_REPO_RE = re.compile(r"(?i)\b(flutter-blueprint|agyx|agy-profiles)\b")
# Construct phone regex from segments so the literal number never appears in source
PHONE_RE = re.compile(r"(?:\+?62|0)[\s.\-]?857" + r"[\s.\-]?0872" + r"[\s.\-]?6068")

BINARY_EXTS = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".pdf",
    ".woff", ".woff2", ".ttf", ".eot", ".mp4", ".webm", ".zip",
}

def is_binary_path(path: str) -> bool:
    return os.path.splitext(path)[1].lower() in BINARY_EXTS

def is_code_path(path: str) -> bool:
    return os.path.splitext(path)[1].lower() in {
        ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".sh", ".py",
    }

def is_policy_target(path: str) -> bool:
    return path.startswith("src/") or path in {"next.config.ts", "vercel.json"}

def is_test_path(path: str) -> bool:
    return bool(re.search(r"(\.test\.|\.spec\.|/__tests__/)", path))

def is_anti_gaming_self(path: str) -> bool:
    return path == "scripts/loop/anti_gaming.sh"

added_by_file = {}
removed_by_file = {}

with open(diff_path, "r", encoding="utf-8", errors="replace") as fh:
    cur_file = None
    cur_line = 0
    for raw in fh:
        line = raw.rstrip("\n")
        if line.startswith("+++ "):
            target = line[4:].strip()
            if target == "/dev/null":
                cur_file = None
            else:
                cur_file = target[2:] if target.startswith("b/") else target
            continue
        if line.startswith("@@ "):
            m = re.search(r"\+(\d+)", line)
            cur_line = int(m.group(1)) if m else 0
            continue
        if cur_file is None or is_binary_path(cur_file):
            continue
        if line.startswith("+") and not line.startswith("+++"):
            added_by_file.setdefault(cur_file, []).append((cur_line, line[1:]))
            cur_line += 1
        elif line.startswith("-") and not line.startswith("---"):
            removed_by_file.setdefault(cur_file, []).append(line[1:])

# Include untracked text files (fast/commit/dirty local modes)
with open(untracked_path, "r", encoding="utf-8", errors="replace") as fh:
    for raw in fh:
        rel = raw.strip()
        if not rel or is_binary_path(rel) or not os.path.isfile(rel):
            continue
        try:
            with open(rel, "r", encoding="utf-8", errors="strict") as tf:
                for idx, content in enumerate(tf, start=1):
                    added_by_file.setdefault(rel, []).append((idx, content.rstrip("\n")))
        except (UnicodeDecodeError, OSError):
            continue

suppress_findings = []
test_findings = []
secret_findings = []
policy_findings = []
warnings = []

# 1. Required compliance assets (always checked)
for asset in ("public/google0f28e4ba386520d1.html", "public/app-ads.txt"):
    if not os.path.isfile(asset):
        policy_findings.append(f"missing required compliance asset: {asset}")

# 2. Check added lines
for path, entries in sorted(added_by_file.items()):
    self_file = is_anti_gaming_self(path)
    for lineno, text in entries:
        # Secrets (always checked, including self file)
        # Only apply placeholder filtering to generic key=value assignments, never to provider-prefixed tokens/keys.
        for label, pat in SECRET_PATTERNS:
            if label == "Hardcoded secret assignment" and PLACEHOLDER_RE.search(text):
                continue
            if pat.search(text):
                # Avoid false positive on regex source definitions inside anti_gaming.sh
                if self_file and ('re.compile(' in text):
                    continue
                secret_findings.append(f"{path}:{lineno} — {label}")
                break

        # Skip self-matching for regex/doc rule definitions in anti_gaming.sh and docs/
        if self_file or path == "AGENTS.md" or path.startswith("docs/"):
            continue

        # Suppressions (code files only)
        if is_code_path(path) and SUPPRESS_RE.search(text):
            suppress_findings.append(f"{path}:{lineno} — {text.strip()[:90]}")

        # Test skips (code files only)
        if is_code_path(path) and TEST_SKIP_RE.search(text):
            test_findings.append(f"{path}:{lineno} — {text.strip()[:90]}")

        # Excluded repos policy (newly added lines in src/, next.config.ts, vercel.json)
        if is_policy_target(path) and EXCLUDED_REPO_RE.search(text):
            policy_findings.append(f"{path}:{lineno} — excluded repository reference: {text.strip()[:90]}")

        # Phone privacy policy (newly added lines in src/ or public HTML/TXT)
        if (path.startswith("src/") or path.endswith((".html", ".txt"))) and PHONE_RE.search(text):
            policy_findings.append(f"{path}:{lineno} — phone number must not appear in public source/assets")

# 3. Net assertion deletions in test files
for path, removed_lines in sorted(removed_by_file.items()):
    if not is_test_path(path):
        continue
    removed_asserts = sum(1 for t in removed_lines if ASSERT_RE.search(t))
    added_asserts = sum(1 for _, t in added_by_file.get(path, []) if ASSERT_RE.search(t))
    if removed_asserts > added_asserts:
        test_findings.append(
            f"{path} — net assertion deletion ({removed_asserts} removed vs {added_asserts} added)"
        )

# 4. Full-mode check for existing phone number leaks in src/ & debt warning for next.config.ts
if mode == "full" and os.path.isdir("src"):
    for root, _, files in os.walk("src"):
        for fname in files:
            fpath = os.path.join(root, fname)
            if is_binary_path(fpath):
                continue
            try:
                with open(fpath, "r", encoding="utf-8", errors="strict") as fh:
                    for idx, content in enumerate(fh, start=1):
                        if PHONE_RE.search(content):
                            finding = f"{fpath}:{idx} — phone number must not appear in public src/"
                            if finding not in policy_findings:
                                policy_findings.append(finding)
            except (UnicodeDecodeError, OSError):
                continue

if warn_debt and os.path.isfile("next.config.ts"):
    hits = []
    with open("next.config.ts", "r", encoding="utf-8", errors="replace") as fh:
        for idx, content in enumerate(fh, start=1):
            if EXCLUDED_REPO_RE.search(content):
                hits.append(idx)
    if hits:
        warnings.append(
            f"pre-existing excluded repo routes in next.config.ts lines {hits[0]}-{hits[-1]} "
            f"(warn only; remove in a separate PR)"
        )

for w in warnings:
    print(f"[loop] WARN: {w}", file=sys.stderr)

failed = False

if suppress_findings:
    if allow_suppress:
        print(f"[loop] SKIP: {len(suppress_findings)} suppression(s) allowed via LOOP_ALLOW_SUPPRESS=1", file=sys.stderr)
    else:
        failed = True
        print("[loop] BLOCK (suppressions): remove lint/type suppressions or set LOOP_ALLOW_SUPPRESS=1", file=sys.stderr)
        for item in suppress_findings[:20]:
            print(f"  - {item}", file=sys.stderr)

if test_findings:
    if allow_test_removal:
        print(f"[loop] SKIP: {len(test_findings)} test-skip/deletion finding(s) allowed via LOOP_ALLOW_TEST_REMOVAL=1", file=sys.stderr)
    else:
        failed = True
        print("[loop] BLOCK (test integrity): avoid skipping tests or deleting assertions (or set LOOP_ALLOW_TEST_REMOVAL=1)", file=sys.stderr)
        for item in test_findings[:20]:
            print(f"  - {item}", file=sys.stderr)

if secret_findings:
    if allow_secret_fp:
        print(f"[loop] WARN: {len(secret_findings)} secret finding(s) bypassed via LOOP_ALLOW_SECRET_FP=1", file=sys.stderr)
    else:
        failed = True
        print("[loop] BLOCK (secrets): potential secret detected (cannot be bypassed by SUPPRESS/TEST flags)", file=sys.stderr)
        for item in secret_findings[:20]:
            print(f"  - {item}", file=sys.stderr)

if policy_findings:
    failed = True
    print("[loop] BLOCK (portfolio policy):", file=sys.stderr)
    for item in policy_findings[:20]:
        print(f"  - {item}", file=sys.stderr)

if failed:
    sys.exit(1)

print(f"[loop] PASS: anti-gaming & policy ({mode})")
PY
