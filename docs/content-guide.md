# Content Maintenance Guide

Use this guide whenever adding a new app, case study, partner distribution, open-source repository, or work experience entry.

## 1. Adding or Updating Shipped Apps & Case Studies

Edit `src/data/projects.ts`:
- Each entry requires a unique URL-safe `slug`, `title`, `category` (`"published"` | `"in-development"` | `"enterprise"`), `role`, `period`, `summary`, `architectureNotes`, `stack`, and verified links (`playStore`, `appStore`, `website`).
- Place screenshots inside `public/projects/<slug>.png` and reference them via `/projects/<slug>.png`.
- `/work/[slug]` and `/sitemap.xml` automatically pick up new slugs at build time via `generateStaticParams()`.

### Confidentiality Checklist
- For active or WIP employer work (`pesantrenqu-mpos-mobile-v2`), keep status as `"in-development"` and describe architecture patterns only (never internal endpoints, credentials, or unreleased commercial specifics).
- Never fabricate download numbers, user metrics, or client testimonials.

## 2. Updating the PQu v2 Partner Brand Matrix

Edit `src/data/brands.ts`:
- Only list verified public partner names and public Google Play Store / Apple App Store links.
- Do not copy private configuration files or internal brand keys from company repositories.

## 3. Adding or Updating Open-Source & Tooling Projects

Edit `src/data/oss.ts`:
- Keep `flutter-blueprint` and `agyx` (`agy-profiles`) excluded per repository policy.
- Prefer `https://fandiidnaf.dev/<repo>/` for projects rewritten through `next.config.ts`, or canonical JetBrains Marketplace / GitHub URLs.
- Store tool screenshots under `public/oss/`.

## 4. Updating Experience, Certifications & Web CV

- Experience timeline and education live in `src/data/experience.ts`.
- Continuous learning / certificates (such as Udemy Jetpack Compose) live in `src/data/cv.ts` and render on `/about` and `/cv`.
- Keep `/cv` copy synchronized with `/Users/fandi/career-ops-data/cv.md` (see `docs/career-ops-sync.md`).
- Never add the phone number (`+62 857-0872-6068`) to `src/data/profile.ts` or any public JSX/TSX page.
