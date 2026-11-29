# AGENTS.md

Astro-powered static site (Greg's Workbench). Node 22.23.4+. No test suite.

## Setup

- Node version is set by `.nvmrc` (used by CI and by `nvm use`). With nvm:
  `nvm install && nvm alias default "$(cat .nvmrc)"`. Astro needs Node >= 22.23.4
  (`engines` in `package.json`).
- `npm install` to install dependencies.

## Commands

| Action | Command |
| --- | --- |
| Dev server (live reload) | `npm run dev` |
| Production build → `dist/` | `npm run build` |
| Preview the built site | `npm run preview` |
| Clean rebuild | `rm -rf dist .astro && npm run build` |

## Deploy

- **Automated**: pushing to `main` triggers `.github/workflows/pelican.yml`, which
  runs `npm ci && npx astro build` and publishes `dist/` to GitHub Pages via the
  official `actions/deploy-pages` action. This is the normal path — no manual deploy step.
- **Pull requests** to `main` run the same workflow as a build-only check (no Pages
  steps, no deploy), in their own concurrency group so they can't cancel a live deploy.
- **Dependabot** (`.github/dependabot.yml`) opens weekly PRs: npm minor and patch updates
  grouped into one PR, npm majors separately, and all GitHub Actions updates grouped.
  `.nvmrc` is not managed by Dependabot; bump it by hand.
- GitHub Pages must be set to deploy from **GitHub Actions** (Settings → Pages → Source).
- `astro.config.mjs` sets `site: 'https://gregoryhayes.us'` (used for sitemap, RSS, canonical URLs).

## Content layout

- Articles: `src/content/articles/**/*.{md,mdx}` (collection `articles`).
- Pages: `src/content/pages/**/*.{md,mdx}` (collection `pages`, rendered at `/<slug>/`).
- Schemas defined in `src/content.config.ts` (Zod). Frontmatter is type-checked at build.
- Site-wide data (title, tagline, bio, social links) lives in `src/consts.ts`.
- Structured data in `src/data/`: `patents.ts` (patents list, rendered on the landing page and
  `/patents/`) and `career.ts` (landing-page career timeline; `[BRACKETS]` are placeholders).
- Author photo: drop `src/assets/me.{jpg,png,webp}` and `Avatar.astro` picks it up (initials until then).
- Fonts: Inter (`--font-sans`, UI) and Source Serif 4 (`--font-serif`, article reading), via the
  Astro fonts API Google provider in `astro.config.mjs`.
- Static files (favicon, robots.txt) go in `public/` → served at root.
- Images in `src/assets/` are optimized by Astro; images in `public/` are copied verbatim.
- Build output (`dist/`) and `.astro/` are gitignored.

## Drafts and research

- `draft: true` in an article's frontmatter shows it in `npm run dev` only;
  production builds leave it out of the list, its page and the RSS feed.
- `research/` is a git submodule pointing to a PRIVATE repo
  (hayesgb/personal-research). Never copy its contents into `src/`,
  `public/`, or any file in this public repo.

## Markdown / rendering

- Configured in `astro.config.mjs` via remark/rehype plugins — preserve these when editing:
  - `remark-toc` — generates a table of contents where a `## Table of Contents` heading appears.
  - `remark-smartypants` — typographic quotes (replaces Pelican's `smarty`).
  - `rehype-slug` — `id` anchors on headings (replaces Pelican's `toc` permalinks).
  - Shiki (built into Astro) — syntax highlighting (replaces Pelican's `codehilite`).
  - `remark-gfm` (tables/fences/footnotes) is on by default in Astro.
- MDX is supported (via `@astrojs/mdx`) — use `.mdx` extension for component-in-Markdown.

## Page routing

- `src/pages/index.astro` — landing page.
- `src/pages/patents.astro` — patents page (from `src/data/patents.ts`).
- `src/pages/articles/index.astro` — article list (sorted by `pubDate` desc).
- `src/pages/articles/[...slug].astro` — single article render.
- `src/pages/[...slug].astro` — renders entries from the `pages` collection (e.g. `/about/` from `src/content/pages/about.md`).
- `src/pages/rss.xml.js` — Atom feed at `/rss.xml`.

## Legacy note

Migrated from Pelican. The `pelican-plugins/` submodule, `pelicanconf.py`, `publishconf.py`,
`Makefile`, `tasks.py`, and `requirements.txt` were removed. Old `content/` moved into
`src/content/`.
