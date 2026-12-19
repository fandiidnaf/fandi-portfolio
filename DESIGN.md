# DESIGN.md — Editorial Engineering Blueprint

## 1. Visual World & Aesthetic Principles

`fandiidnaf.dev` adopts an **Editorial Engineering Blueprint** visual system:
- **Daylight-First Drafting Surface:** Warm architectural paper ground (`#F7F5F0`) with deep charcoal ink (`#121417`) for effortless daylight reading, paired with a first-class dark slate mode (`#0E1116` ground, `#EAECEF` ink) honoring system preference and manual toggle.
- **Hairline Structural Discipline:** `1px` crisp structural borders (`#DCD8CE` light / `#222833` dark) organize asymmetric grids and data tables without rounded neon boxes, blur blobs, or drop-shadow clutter.
- **Honest Typography:**
  - **UI & Body:** `Geist` (`--font-sans`) — sharp technical clarity, `65–75ch` reading measure for case studies.
  - **Editorial Contrast:** `Source Serif 4` (`--font-serif`) — restrained italic emphasis for hero/lead statements.
  - **Technical Data Only:** `JetBrains Mono` (`--font-mono`) — reserved exclusively for tabular dates, version strings, Android/iOS bundle identifiers, and technical metadata. Never used as decorative "tech" chrome.
- **Precision Blueprint Accent:** Cobalt (`#1D4ED8` light / `#60A5FA` dark) and deep blueprint navy (`#1E3A8A`) used strictly for active links, interactive focus, status indicators, and primary CTAs.

---

## 2. Semantic Color Tokens (`src/app/globals.css`)

| Token | Light Mode | Dark Mode | Purpose |
|---|---|---|---|
| `--bg-canvas` | `#F7F5F0` | `#0E1116` | Primary page background |
| `--bg-surface` | `#FFFFFF` | `#151A22` | Elevated panels, case study frames, inputs |
| `--bg-subtle` | `#EFECE4` | `#1B212B` | Subtle hover rows, code/tag pills |
| `--ink-primary` | `#121417` | `#EAECEF` | Headings and primary copy (`>= 12:1` contrast) |
| `--ink-secondary` | `#4A5260` | `#9CA5B4` | Supporting descriptions (`>= 4.5:1` contrast) |
| `--border-hairline` | `#DCD8CE` | `#242B37` | Structural grid lines and dividers |
| `--accent-primary` | `#1D4ED8` | `#60A5FA` | Primary actions, active route, links |
| `--accent-ink` | `#1E3A8A` | `#93C5FD` | Subtle badge text & technical highlights |
| `--status-live` | `#15803D` | `#4ADE80` | Shipped / Production / Available status |
| `--status-wip` | `#B45309` | `#FBBF24` | In Development (`MPOS v2`) indicator |

---

## 3. Anti-Slop & Component Rules

1. **No Eyebrow Kickers Above Headings:** Headings stand on their own weight and hierarchy without tiny uppercase labels stacked above them.
2. **No Decorative Section Numbers:** Omit `01 / 02 / 03` prefixes unless sequential order conveys literal meaning.
3. **No Uniform Icon-Card Grids or Nested Cards:** Vary layout rhythm across bands—asymmetric two-column hero, featured visual case studies, scannable ledger tables for partner brands and OSS tools, and clean prose columns.
4. **No Single-Side Colored Bars:** Use full `1px` borders or subtle surface shifts, never thick vertical bars along the left edge of rounded cards.
5. **Authentic Imagery Only:** Every project thumbnail and tool preview comes from real app captures or repository screenshots under `public/projects/` and `public/oss/`. Zero stock avatar photos or AI-generated placeholder quotes.
6. **Single Consistent Iconography:** Use `lucide-react` (`1.5px` stroke) alongside clean minimal brand marks and the `MDA` monogram (`public/icon-web.png`).
7. **Purposeful Motion (`motion`):** Use `<MotionConfig reducedMotion="user">`, smooth architectural deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`), shared `layoutId` indicators for active navigation and filter tabs, and child-surface hover elevation (`.card-frame:hover .card-surface`) so pointer edges never flicker.
8. **Accessible & Reduced-Motion Safe:** Explicit `:focus-visible` outlines in `--accent-primary`, `tabular-nums` for dates/counts, and respect `prefers-reduced-motion`.
