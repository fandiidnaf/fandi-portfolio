# `fandiidnaf.dev` — Moh. Dwi Afandi

Multi-page engineering portfolio, architectural case-study showcase, open-source tooling index, interactive web CV, and unified domain gateway built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Bun**.

## Quick Start

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification & Loop Engineering

```bash
bash scripts/loop/verify.sh fast     # diff-scoped checks + strict policy guards
bash scripts/loop/verify.sh commit   # staged ESLint + typecheck + anti-gaming + secrets
bash scripts/loop/verify.sh full     # CI-equivalent full verification (typecheck, lint, build)
bash scripts/loop/verify.sh status   # inspect detected tools and active overrides
```

### Local Hook Setup

Git hooks do not activate automatically on clone. Enable them once per clone (requires `bash` and `python3` — native on macOS/Linux, or WSL / Git Bash on Windows):

```bash
git config core.hooksPath .githooks
```

Put personal AI-harness overrides in gitignored local files (e.g., `.claude/settings.local.json`) rather than shared team configs.

### Emergency Overrides (Strictly Separated)

- `LOOP_SKIP=1` — temporarily bypass a local hook for WIP work (CI still enforces full verification).
- `LOOP_ALLOW_SUPPRESS=1` — allow newly added lint/type suppressions only.
- `LOOP_ALLOW_TEST_REMOVAL=1` — allow test skips or net assertion deletions only.
- `LOOP_ALLOW_SECRET_FP=1` — last-resort override for a verified secret-scan false positive only. **Never bypassed by `LOOP_ALLOW_SUPPRESS` or `LOOP_ALLOW_TEST_REMOVAL`.**
- `LOOP_MAX_ATTEMPTS=N` — override retry cap for Stop hooks (default: `3`).
- `LOOP_VERBOSE=1` — show full uncompressed verification output.

## Documentation Index

- [AGENTS.md](AGENTS.md) — Operating contract, privacy boundaries, and verification rules
- [PRODUCT.md](PRODUCT.md) — Product truth, audience, positioning, and evidence boundaries
- [DESIGN.md](DESIGN.md) — Visual design system and component guidelines
- [docs/architecture.md](docs/architecture.md) — App Router structure, typed data layer, and Vercel rewrites
- [docs/content-guide.md](docs/content-guide.md) — How to add/update projects, partner brands, OSS tools, and experience
- [docs/domains-and-deployment.md](docs/domains-and-deployment.md) — Git branches, Vercel deployment, env vars, and domain consolidation
- [docs/career-ops-sync.md](docs/career-ops-sync.md) — Syncing canonical CV data and ATS PDFs from `career-ops`
- [.agents/skills/portfolio-ops/SKILL.md](.agents/skills/portfolio-ops/SKILL.md) — AI maintenance skill for routine portfolio updates
