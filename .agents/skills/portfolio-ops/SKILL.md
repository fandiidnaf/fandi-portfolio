---
name: portfolio-ops
description: Maintain and update fandiidnaf.dev (projects, SIESTA partner brands, OSS tooling, web CV, ATS PDF sync, and rewrite routes) safely and consistently.
---

# `portfolio-ops` — Maintenance Workflow

Follow this skill when asked to update content, sync open-source projects, refresh the ATS CV, or add a new GitHub Pages rewrite on `fandiidnaf.dev`.

## 1. Pre-Edit Contract Check

1. Read `AGENTS.md`, `PRODUCT.md`, and `DESIGN.md` at the repository root.
2. Enforce all non-negotiable guardrails:
   - Full English everywhere (code, comments, UI copy, docs, commit messages).
   - Keep `flutter-blueprint` and `agyx` (`agy-profiles`) excluded unless explicitly instructed otherwise by the repository owner.
   - Never expose phone numbers in public TSX/HTML, and never expose private employer configs, API endpoints, or secrets.
   - Preserve `public/google0f28e4ba386520d1.html` and `public/app-ads.txt`.

## 2. Updating Content

- **Apps & Case Studies:** Edit `src/data/projects.ts` and add visual assets under `public/projects/`.
- **SIESTA Partner Brands:** Edit `src/data/brands.ts` using public store metadata only.
- **Open-Source Tooling:** Edit `src/data/oss.ts` and add screenshots under `public/oss/`. If the project has a GitHub Pages site under `fandiidnaf.github.io/<repo>/`, add rewrite rules in `next.config.ts`.
- **Experience / CV / Certificates:** Update `/Users/fandi/career-ops-data/cv.md` and payloads first, regenerate & audit the ATS PDFs per `docs/career-ops-sync.md`, copy PDFs to `public/`, and mirror changes in `src/data/experience.ts` and `src/data/cv.ts`.

## 3. Verification Before Commit

Run all checks from the repository root:

```bash
bun run typecheck
bun run lint
bun run build
```

For UI/layout edits, verify rendered desktop and mobile views and follow `DESIGN.md` rules. Commit per logical section using English Conventional Commits.
