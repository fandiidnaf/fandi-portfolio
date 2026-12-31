# AGENTS.md — Repository Operating Contract

This repository powers **`fandiidnaf.dev`**, the personal engineering portfolio, case-study archive, interactive web CV, and domain gateway for **Moh. Dwi Afandi (`fandiidnaf`)**.

Read `PRODUCT.md`, `DESIGN.md`, and `docs/architecture.md` before modifying routes, visual tokens, or content schemas.

---

## 1. Tech Stack & Runtime

- **Framework:** Next.js 16 (App Router) with React 19 and TypeScript 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss` + CSS-first `@theme` tokens in `src/app/globals.css`)
- **Package Manager:** Bun (`bun.lock`)
- **Deployment:** Vercel (`main` → production `https://www.fandiidnaf.dev/`, `feat/v2` → preview)
- **CI:** `.github/workflows/ci.yml` (`actions/checkout@v7`, `oven-sh/setup-bun@v2`)

### Verification (Enforced by Loop Engineering)

Deterministic checks (typecheck, ESLint, build, anti-gaming, secret scanning, and repo policy guards) are enforced by `scripts/loop/verify.sh` (`fast` | `commit` | `full` | `status`), wired into Git hooks, CI, and AI-harness Stop hooks. Run `bash scripts/loop/verify.sh fast` before reporting completion; use `scripts/loop/review-prompt.md` when a review reminder is emitted.

---

## 2. Non-Negotiable Content & Privacy Rules

1. **English Only:** All source code, comments, UI copy, commit messages, and documentation in this repository must be written in English.
2. **Source-of-Truth Honesty:** Never fabricate metrics, client quotes, downloads, ratings, or benchmarks. Omit testimonials unless backed by verified quotes.
3. **Excluded Repositories:** Never add `flutter-blueprint` or `agyx` (`agy-profiles`) to portfolio content, OSS catalogs, CV data, or Vercel rewrites.
4. **Confidentiality & WIP Boundaries (SIESTA):**
   - `PesantrenQu Mobile v2` may reference public Google Play Store / Apple App Store listings and public partner app distributions.
   - `PesantrenQu e-POS v2` must remain tagged `In Development` and framed strictly at the architectural level (Clean Architecture, Material 3, local caching/resilient sync, native POS hardware bindings). Never expose internal API endpoints, credentials, database schemas, or unreleased payment implementation details.
5. **Contact & Phone Privacy:**
   - Official public email: `fandigit7@gmail.com`.
   - Never render the phone number (`+62 857-0872-6068`) in public HTML/TSX pages to prevent scraper harvesting. It belongs exclusively in private `career-ops` files and the downloadable ATS PDFs in `public/`.
6. **Preserved Compliance Assets:** Never delete `public/google0f28e4ba386520d1.html` or `public/app-ads.txt`.

---

## 3. Design & Visual Discipline

Follow `DESIGN.md` and `impeccable` craft rules:
- Use semantic tokens defined in `src/app/globals.css`; avoid arbitrary one-off colors or glassmorphic neon effects.
- Do not introduce category defaults banned by `DESIGN.md` (eyebrow kickers above headings, fake stock avatars, floating particle blobs, or rounded cards with single-side accent bars).
- Inspect rendered desktop (`1440px`) and mobile (`390px`) views after UI edits.

---

## 4. Git & Maintenance Workflow

- `legacy/v1` preserves the original Vite SPA portfolio.
- `feat/v2` is the active development branch for v2 work before merging to `main`.
- Use Conventional Commits in English (`feat(...)`, `fix(...)`, `docs(...)`, `ci(...)`, `style(...)`, `chore(...)`) scoped per logical section.
- For routine content updates, follow `docs/content-guide.md` and `.agents/skills/portfolio-ops/SKILL.md`.
