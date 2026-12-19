# Domains, Git Branches & Deployment

## Git Branch Strategy

| Branch | Purpose |
|---|---|
| `legacy/v1` | Preserved archive of the original Vite + React SPA portfolio (`main` snapshot before v2) |
| `feat/v2` | Active v2 Next.js 16 development branch; Vercel generates preview URLs on push |
| `main` | Production branch deployed automatically to `https://www.fandiidnaf.dev/` |

### Commit Convention
Use English Conventional Commits scoped per logical section:
- `feat(work): ...`
- `feat(oss): ...`
- `docs(content): ...`
- `ci(github): ...`
- `style(polish): ...`

## Environment Variables (Vercel)

Configure these public variables in Vercel Project Settings → Environment Variables (and locally in `.env.local` for testing):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

Note: `.env.local` is git-ignored. When migrating from v1 (`VITE_EMAILJS_*`), recreate the three keys under the `NEXT_PUBLIC_EMAILJS_*` prefix in Vercel.

## Adding a New GitHub Pages Rewrite

To expose another `https://fandiidnaf.github.io/<repo>/` site under `https://fandiidnaf.dev/<repo>/`:
1. Confirm the upstream GitHub Pages build resolves assets under `/<repo>/` (e.g., `<base href="/<repo>/">` or Astro `base: "/<repo>"`).
2. Add two rewrite rules (`/<repo>` and `/<repo>/:path*`) in `next.config.ts`.
3. Add the project entry in `src/data/oss.ts` pointing to `https://fandiidnaf.dev/<repo>/`.
4. Run `bun run build` and test the live preview route.

## Redirecting `fandiidnaf.github.io` Root

Because `fandiidnaf.github.io` hosts project subpaths (`/fastlane-handbook/`, `/appcast-generator/`, `/smart_sketch/`), keep its GitHub Pages root repo (`fandiidnaf/fandiidnaf.github.io`) without a custom `CNAME` so project subpath URLs remain intact for Vercel rewrites, and update its root `index.html` to redirect visitors straight to `https://fandiidnaf.dev/`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=https://fandiidnaf.dev/" />
    <link rel="canonical" href="https://fandiidnaf.dev/" />
    <title>Redirecting to fandiidnaf.dev</title>
  </head>
  <body>
    <p>Redirecting to <a href="https://fandiidnaf.dev/">https://fandiidnaf.dev/</a>...</p>
  </body>
</html>
```
