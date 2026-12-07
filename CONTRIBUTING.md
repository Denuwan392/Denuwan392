# Maintaining & Extending This Profile Repository

This repository generates static light and dark SVG components from typed portfolio data and React SVG templates so that GitHub's Markdown renderer displays a cohesive visual portfolio without client-side scripts or unverified markup.

## Architecture

- `src/design/` — Centralized color palettes (`tokens.ts`), theme helpers (`themes.ts`), and system-font typographic scales (`typography.ts`).
- `src/data/` — Structured personal identity (`profile.ts`), selected and additional projects (`projects.ts`), competition recognitions (`achievements.ts`), and research/interest domains (`interests.ts`).
- `src/components/` — Reusable React `.tsx` components that serialize to static, accessible SVGs (`ProfileHero`, `SectionHeading`, `ProjectCard`, `ProjectIllustration`, `MetricDisplay`, `AchievementCard`, `AchievementTimeline`, `InterestGroup`, `AcademicBackground`, `ContactLinks`, `ProjectCollection`, `Footer`).
- `src/utils/` — Text width estimation, greedy line wrapping, pill layout, WCAG contrast math, and minimal vector icons.
- `src/scripts/` — CLI entrypoints for SVG generation (`generate-assets.ts`), `README.md` assembly (`generate-readme.ts`), validation (`validate-assets.ts`), and local GitHub README approximation (`generate-preview.ts`).
- `assets/light/` & `assets/dark/` — Generated static SVG files consumed by `README.md` via `<picture>` and `prefers-color-scheme`.
- `portfolio/` — Optional interactive Vite + React portfolio site sharing `src/data/*` and `src/design/*`, deployable to GitHub Pages.

## Common Commands

```bash
npm install
npm run generate       # Regenerate all light/dark SVGs and README.md
npm run validate       # Check SVG XML, contrast ratios, wrapping bounds, and links
npm run preview        # Build .preview/index.html approximating GitHub README layout
npm run preview:serve  # Build and serve local preview at http://127.0.0.1:4173
npm test               # Run unit and integration tests
npm run build          # Run generate, validate, preview, and portfolio production build
```

## Adding a New Project

1. Add an entry to `selectedProjects` or `additionalProjects` in `src/data/projects.ts`.
   - Only set `repoUrl` after verifying the repository is public and reachable (`repoStatus: 'public'`).
   - If you add a new `IllustrationKind`, implement its vector schematic in `src/components/illustrations/ProjectIllustration.tsx`.
2. Run `npm run generate && npm run validate && npm test`.
3. Inspect `.preview/index.html` across `375px`, `480px`, `768px`, `1024px`, and desktop widths in both light and dark themes.

## Automation Safeguards

- `.github/workflows/generate.yml` only triggers when `src/**`, `README.template.md`, or `package.json` change on `main`, skips commits authored by `github-actions[bot]`, and tags automated commits with `[skip ci]` to prevent commit loops.
- `.github/workflows/deploy.yml` builds and publishes `portfolio/dist` to GitHub Pages independently of `README.md`.
