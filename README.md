# Greg's Workbench Blueprint

## System Overview

Personal site for Greg Hayes at <https://gregoryhayes.us>, built with Astro as a fully static site and deployed to GitHub Pages by GitHub Actions. Source lives in `src/`; setup, commands and content conventions are in [AGENTS.md](./AGENTS.md).

## Local Interface & Invariants

- `astro.config.mjs`
  - `site: 'https://gregoryhayes.us'` (no `base`).
  - Integrations: `mdx()` and `sitemap()`.
  - Markdown: `remarkPlugins` = `[remarkToc, { tight: true }]` and `remarkSmartyPants`; `rehypePlugins` = `rehypeSlug`.
  - Fonts (Google provider): Inter as `--font-sans` (400–700) and Source Serif 4 as `--font-serif` (400, 600, normal and italic).
- `package.json`: scripts `dev`, `build`, `preview` (all `astro ...`); `engines.node >=22.23.4`; `@astrojs/markdown-remark` is a direct dependency because the custom remark/rehype plugins need it.
- `.nvmrc`: the exact Node version (`22.23.5`) used by CI and `nvm use`. Dependabot does not bump it.
- `.github/workflows/pelican.yml` ("Deploy to GitHub Pages"; the file name predates the Astro migration):
  - Runs on push to `main`, pull requests to `main`, and `workflow_dispatch`.
  - `build`: checkout, Node from `.nvmrc` with npm cache, `npm ci`, `npx astro build`. `configure-pages` and `upload-pages-artifact` (`./dist`) are skipped on pull requests.
  - `deploy`: `actions/deploy-pages` to the `github-pages` environment, skipped on pull requests.
  - Concurrency: pull requests use `pr-<ref>`, everything else shares `pages`; both cancel in progress, so a pull request run cannot cancel a deploy.
- `.github/dependabot.yml`: weekly npm updates (minor and patch grouped, at most 5 open PRs) and weekly GitHub Actions updates (all grouped).

## Subdirectories & System Boundaries

- Source: [src/README.md](./src/README.md) - content collections, routes, layout, components and structured data.
- `public/`: favicons copied verbatim to the site root; no contract.
- `openspec/`: OpenSpec change proposals and specs ([openspec/README.md](./openspec/README.md)); no code.
- `research/`: private submodule. Never copy its contents into this public repository.

## Global Invariants

- `npm ci` in CI requires `package-lock.json` to match `package.json`.
- Local and CI Node must satisfy `engines.node`; `.nvmrc` is the single source.
- Pull requests never deploy: every Pages step and the `deploy` job are guarded by `github.event_name != 'pull_request'`.
- The workflow sets `ASTRO_PAGES_HOST=github.io` for the build, but `astro.config.mjs` does not read it.

## Global Side Effects

- Pushing to `main` (or a manual dispatch) publishes `dist/` to GitHub Pages.
- `npm ci` fetches packages from the npm registry; Google Fonts are fetched by the fonts provider when Astro builds or runs the dev server.
- The sitemap integration writes `sitemap-index.xml` into the build output.

## System Verification

- Run: `npm run build`
