#!/usr/bin/env bash
# Antigravity Stop hook adapter (camelCase protojson contract).
# Always exits 0 and emits valid JSON on stdout.
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEFAULT_REPO_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"

if ! command -v python3 >/dev/null 2>&1; then
  echo "[loop] WARN: python3 missing; allowing stop" >&2
  printf '{"decision":"allow"}\n'
  exit 0
fi

PAYLOAD="$(cat || true)"

python3 - "$DEFAULT_REPO_ROOT" "$PAYLOAD" <<'PY'
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile

default_repo_root, raw_payload = sys.argv[1], sys.argv[2]

def emit_allow(escalation_msg=None):
    if escalation_msg:
        print(escalation_msg, file=sys.stderr)
    print(json.dumps({"decision": "allow"}))
    sys.exit(0)

def emit_continue(reason):
    print(json.dumps({"decision": "continue", "reason": reason}))
    sys.exit(0)

if os.environ.get("LOOP_SKIP") == "1":
    emit_allow("[loop] WARN: Stop verification skipped via LOOP_SKIP=1")

try:
    data = json.loads(raw_payload) if raw_payload.strip() else {}
except json.JSONDecodeError:
    emit_allow("[loop] WARN: invalid Stop hook JSON payload; allowing stop")

term_reason = data.get("terminationReason", "NO_TOOL_CALL")
fully_idle = data.get("fullyIdle", True)
continuation_active = bool(data.get("continuationActive", False))
session_id = str(data.get("conversationId") or "default")
cwd = data.get("cwd") or default_repo_root

# Only trigger on clean idle turn completion
blocked_reasons = {
    "USER_CANCELED",
    "ERROR",
    "MAX_INVOCATIONS",
    "MAX_FORCED_INVOCATIONS",
    "MAX_TOKEN_BUDGET_EXCEEDED",
}
if term_reason in blocked_reasons or term_reason != "NO_TOOL_CALL" or fully_idle is False:
    emit_allow()

verify_script = os.path.join(cwd, "scripts", "loop", "verify.sh")
if not os.path.isfile(verify_script):
    verify_script = os.path.join(default_repo_root, "scripts", "loop", "verify.sh")
    cwd = default_repo_root
if not os.path.isfile(verify_script):
    emit_allow()

try:
    max_attempts = int(os.environ.get("LOOP_MAX_ATTEMPTS", "3"))
except ValueError:
    max_attempts = 3
if max_attempts < 1:
    max_attempts = 1

state_dir = os.path.join(os.environ.get("TMPDIR") or tempfile.gettempdir(), "loop-state")
os.makedirs(state_dir, exist_ok=True)
repo_hash = hashlib.sha256(os.path.realpath(cwd).encode("utf-8")).hexdigest()[:12]
safe_sid = re.sub(r"[^A-Za-z0-9._-]", "_", session_id)[:48]
state_file = os.path.join(state_dir, f"agy-{repo_hash}-{safe_sid}.json")

def load_attempts():
    if not continuation_active:
        return 0
    try:
        with open(state_file, "r", encoding="utf-8") as fh:
            return int(json.load(fh).get("attempts", 0))
    except (OSError, ValueError, json.JSONDecodeError):
        return 0

def save_attempts(count):
    try:
        with open(state_file, "w", encoding="utf-8") as fh:
            json.dump({"attempts": count}, fh)
    except OSError:
        pass

def clear_attempts():
    try:
        if os.path.exists(state_file):
            os.remove(state_file)
    except OSError:
        pass

attempts = load_attempts()

proc = subprocess.run(
    ["bash", verify_script, "fast"],
    cwd=cwd,
    capture_output=True,
    text=True,
)

if proc.returncode == 0:
    clear_attempts()
    # Surface deterministic review reminder on stderr when emitted
    if proc.stdout.strip():
        for line in proc.stdout.splitlines():
            if line.startswith("[loop] review recommended"):
                print(line, file=sys.stderr)
    emit_allow()

attempts += 1
save_attempts(attempts)

combined = "\n".join(part.strip() for part in (proc.stderr, proc.stdout) if part.strip())
if len(combined) > 3000:
    combined = combined[:2900] + "\n... (truncated)"

if attempts >= max_attempts:
    clear_attempts()
    emit_allow(
        f"[loop] ESCALATION: verification still failing after {attempts}/{max_attempts} attempts; "
        f"stopping auto-continuation for human review.\n{combined}"
    )

emit_continue(
    f"Loop verification failed (attempt {attempts}/{max_attempts}). "
    f"Fix the issues below (do not suppress rules or delete tests to bypass):\n\n{combined}"
)
PY
