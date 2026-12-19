# `career-ops` CV Sync Workflow

Your ATS CV PDFs and career profile are managed in `/Users/fandi/work/community/career-ops` with user data stored in `/Users/fandi/career-ops-data`.

## Authoritative Sources (`DATA_ROOT = /Users/fandi/career-ops-data`)

- `cv.md` — Canonical English markdown CV (source-of-truth boundary)
- `config/profile.yml` — Target roles, narrative, and PDF style tokens (`#1e3a8a` / `#111827`)
- `output/master-1page-payload.json` — Primary 1-page single-column ATS CV payload (`91/100 Grade A`)
- `output/extended-2page-payload.json` — Extended 2-page ATS CV payload including Professional Development

## Regenerating & Auditing ATS PDFs

Run from `/Users/fandi/work/community/career-ops`:

```bash
# 1. Validate & transform payloads
node ats-payload.mjs /Users/fandi/career-ops-data/output/master-1page-payload.json --summary > /Users/fandi/career-ops-data/output/master-1page-payload-ats.json
node ats-payload.mjs /Users/fandi/career-ops-data/output/extended-2page-payload.json --summary > /Users/fandi/career-ops-data/output/extended-2page-payload-ats.json

# 2. Render HTML
node build-cv-html.mjs /Users/fandi/career-ops-data/output/master-1page-payload-ats.json /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_ATS.html /Users/fandi/career-ops-data/data/templates/cv-template.ats-tight.html
node build-cv-html.mjs /Users/fandi/career-ops-data/output/extended-2page-payload-ats.json /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_Extended.html templates/cv-template.html

# 3. Audit ATS score & structure
node verify-ats.mjs /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_ATS.html
node verify-ats.mjs /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_Extended.html

# 4. Generate strict page-budget PDFs
node generate-pdf.mjs /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_ATS.html /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_ATS.pdf --format=a4 --max-pages=1 --strict-pages
node generate-pdf.mjs /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_Extended.html /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_Extended.pdf --format=a4 --max-pages=2 --strict-pages
```

## Syncing PDFs into `fandi-portfolio`

Copy the generated PDFs into `public/` and update `src/data/cv.ts` to match:

```bash
cp /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_ATS.pdf /Users/fandi/work/fandi-portfolio/public/
cp /Users/fandi/career-ops-data/output/Moh_Dwi_Afandi_CV_Extended.pdf /Users/fandi/work/fandi-portfolio/public/
```
