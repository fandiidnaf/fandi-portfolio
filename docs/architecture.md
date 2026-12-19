# Architecture Guide

## Overview

`fandiidnaf.dev` uses **Next.js 16 App Router** with static generation (`SSG`) for all portfolio routes and edge reverse-proxy rewrites for GitHub Pages open-source sites.

```
src/
├── app/
│   ├── layout.tsx          # Root shell, fonts, metadata, Vercel Analytics & Speed Insights
│   ├── globals.css         # Tailwind CSS v4 @import + @theme tokens
│   ├── robots.ts           # Dynamic robots.txt generation
│   ├── sitemap.ts          # Dynamic sitemap.xml generation across all routes & case studies
│   ├── page.tsx            # / — Home
│   ├── work/
│   │   ├── page.tsx        # /work — Filterable Shipped Apps & Enterprise Case Studies
│   │   └── [slug]/page.tsx # /work/[slug] — Statically generated case-study detail pages
│   ├── oss/page.tsx        # /oss — Open Source & Developer Tooling catalog
│   ├── about/page.tsx      # /about — Engineering story, career timeline & credentials
│   ├── cv/page.tsx         # /cv — Printable Web CV + ATS PDF downloads
│   └── contact/page.tsx    # /contact — EmailJS form + direct links
├── components/             # Shared layout, navigation, and domain-specific UI components
└── data/                   # Strictly typed content modules (no hardcoded UI strings)
    ├── profile.ts
    ├── experience.ts
    ├── projects.ts
    ├── brands.ts
    ├── oss.ts
    └── cv.ts
```

## Typed Content Layer (`src/data/`)

All portfolio content lives in `src/data/` as strongly typed TypeScript modules rather than scattered JSX text. Pages import from these modules to render cards, case studies, `generateStaticParams`, and `sitemap.ts` entries from a single source of truth.

## Domain Consolidation via Next.js Rewrites

`next.config.ts` maps selected `fandiidnaf.github.io` open-source project subpaths under `https://fandiidnaf.dev/oss/<repo>/` (and permanently redirects legacy top-level `/<repo>` and `/opensource/...` paths to `/oss/...`):
- `/oss/fastlane-handbook` and `/oss/fastlane-handbook/:path*` → `https://fandiidnaf.github.io/fastlane-handbook/:path*`
- `/oss/appcast-generator` and `/oss/appcast-generator/:path*` → `https://fandiidnaf.github.io/appcast-generator/:path*`

Meanwhile, `/oss/smart_sketch/` (the Google Play Privacy Policy for Smart Sketch) is hosted directly as an App Router page (`src/app/oss/smart_sketch/page.tsx`) so it remains independent of repository visibility.

Because Astro Starlight (`fastlane-handbook`) and Flutter Web (`appcast-generator`) build with `/oss/<repo>/` base paths—paired with a host check redirecting direct `fandiidnaf.github.io/<repo>/` visits to `fandiidnaf.dev/oss/<repo>/`—CSS, JS, fonts, and sub-routes resolve seamlessly under `fandiidnaf.dev`.

## Root Public Files

`public/` holds:
- Static images (`photo-profile.png`, `icon-web.png`, `projects/*`, `oss/*`)
- Search Console & AdMob compliance files (`google0f28e4ba386520d1.html`, `app-ads.txt`)
- Downloadable ATS CV PDFs (`Moh_Dwi_Afandi_CV_ATS.pdf`, `Moh_Dwi_Afandi_CV_Extended.pdf`)
