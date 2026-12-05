# Ankitha Nelaturi — Portfolio

Static React 19 + TypeScript + Vite portfolio. Deployed to GitHub Pages via
`.github/workflows/deploy.yml` (source: `main` → Pages).

## Live site

https://nelaturiankitha.github.io/spatial-tactile-bento/

## Develop

```bash
npm ci
npm run dev      # local dev server
npm run build    # typecheck (tsc -b) + production build into dist/
npm run lint
```

## Deploying

Pushes to `main` rebuild and publish automatically (Pages source is
**GitHub Actions**). `dist/` is generated and gitignored.

## Notes

- Build uses the project-local TypeScript 7.0.2 (`npm run build` → `tsc -b && vite build`).
  Do not substitute a global `tsc` — a 6.x install on PATH shadows it.
- `vite.config.ts` sets `base` to `/spatial-tactile-bento/` because Pages serves
  project sites under the repo subpath. Override with `BASE_PATH=/` for a
  custom domain or a user site.
- Project content is limited to repos that actually exist on the account
  (`charandevsecops`, `flaskaaptry1`, `Java-Spring-boot`).
