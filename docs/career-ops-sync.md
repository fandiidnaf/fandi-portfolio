# `career-ops` v2.0.0 CV Sync Workflow

Your ATS CV PDFs, job scanner, and career profile are managed in `/Users/fandi/work/community/career-ops` (`v2.0.0`, `web/ 0.20.0`) with user data stored in `/Users/fandi/career-ops-data`.

## Authoritative Sources (`DATA_ROOT = /Users/fandi/career-ops-data`)

- `cv.md` — Canonical English markdown CV (source-of-truth boundary)
- `config/profile.yml` — Target roles, narrative, PDF style tokens (`#1e3a8a` / `#111827`), `language.output: en`, and `language.modes_dir: modes/id` (Indonesian market vocabulary)
- `config/cv-facts.json` — Deterministic fact-gate config (`forbidden_phrases` blocking `flutter-blueprint`, `agyx`, `agy-profiles`, `dynamic qris`, `qris workflow`; advisory `warn_phrases` for `drift` / `sqlite`)
- `portals.yml` — Job scanner configuration synced with `templates/portals.example.yml` v2.0.0 (`max_posting_age_days: 45`, Mobile/Flutter/Kotlin/Tooling filters)
- `output/master-1page-payload.json` — Primary 1-page single-column ATS CV payload (`91/100 Grade A`, `14/14` target keywords)
- `output/extended-2page-payload.json` — Extended 2-page ATS CV payload including Professional Development (`91/100 Grade A`, `14/14` target keywords)

## Regenerating & Auditing ATS PDFs

Run from `/Users/fandi/career-ops-data`:

```bash
CAREER_OPS="/Users/fandi/work/community/career-ops"

# 1. Validate & transform payloads
node "$CAREER_OPS/ats-payload.mjs" output/master-1page-payload.json > output/master-1page-payload-ats.json
node "$CAREER_OPS/ats-payload.mjs" output/extended-2page-payload.json > output/extended-2page-payload-ats.json

# 2. Render HTML
node "$CAREER_OPS/build-cv-html.mjs" output/master-1page-payload-ats.json output/Moh_Dwi_Afandi_CV_ATS.html data/templates/cv-template.ats-tight.html
node "$CAREER_OPS/build-cv-html.mjs" output/extended-2page-payload-ats.json output/Moh_Dwi_Afandi_CV_Extended.html data/templates/cv-template.ats-tight.html

# 3. Generate strict page-budget PDFs (runs verify-cv-facts.mjs + config/cv-facts.json)
node "$CAREER_OPS/generate-pdf.mjs" output/Moh_Dwi_Afandi_CV_ATS.html output/Moh_Dwi_Afandi_CV_ATS.pdf --format=a4 --max-pages=1 --strict-pages
node "$CAREER_OPS/generate-pdf.mjs" output/Moh_Dwi_Afandi_CV_Extended.html output/Moh_Dwi_Afandi_CV_Extended.pdf --format=a4 --max-pages=2 --strict-pages

# 4. Audit ATS structure, keywords & sync health
node "$CAREER_OPS/verify-ats.mjs" output/Moh_Dwi_Afandi_CV_ATS.html --keywords "flutter,dart,kotlin,jetpack compose,kotlin multiplatform,clean architecture,fastlane,firebase,rest api,websockets,bloc,material design 3,gradle,ci/cd"
node "$CAREER_OPS/verify-ats.mjs" output/Moh_Dwi_Afandi_CV_Extended.html --keywords "flutter,dart,kotlin,jetpack compose,kotlin multiplatform,clean architecture,fastlane,firebase,rest api,websockets,bloc,material design 3,gradle,ci/cd"
node "$CAREER_OPS/cv-sync-check.mjs"
```

## Useful `career-ops v2.0.0` Commands

Run from `/Users/fandi/work/community/career-ops`:

- `npm run update:check` — verify core and `web/` dashboard versions (`2.0.0` / `0.20.0`)
- `npm run validate:portals` / `node validate-profile.mjs` — validate YAML configs
- `npm run scan` — zero-token scan into `/Users/fandi/career-ops-data/data/pipeline.md`
- `node all-in-comp.mjs --base ... --bonus ... --summary` — compare total compensation against `compensation.current`
- `npm run ui` — launch local web dashboard (`web/ 0.20.0`)

## Syncing PDFs into `fandi-portfolio`

Copy the generated PDFs into `public/` and keep `src/data/oss.ts`, `src/data/projects.ts`, and `src/data/cv.ts` aligned:

```bash
cp /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_ATS.pdf /Users/fandi/work/fandi-portfolio/public/
cp /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_Extended.pdf /Users/fandi/work/fandi-portfolio/public/
```
