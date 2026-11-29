# Site Source Blueprint

## System Overview

Source of Greg's Workbench, a static Astro site. Markdown in `content/` is validated by the collections in `content.config.ts`, turned into routes by `pages/`, and rendered with `layouts/` and `components/`. Build configuration is in `astro.config.mjs` at the repository root.

## Local Interface & Invariants

### `consts.ts`

| Export | Type | Imported by |
| --- | --- | --- |
| `SITE_TITLE` | `string` | `BaseHead`, RSS feed |
| `SITE_DESCRIPTION` | `string` | `BlogPost`, landing page |
| `AUTHOR` | `string` | `Header`, `Footer`, `Avatar`, `BlogPost`, patents page, article list, pages route (`[...slug]`) |
| `TAGLINE` | `string` | Landing page |
| `TAGLINE_SUB` | `string` | Landing page |
| `HOME_TITLE` | `string` | Landing page |
| `SHORT_BIO` | `string` | `BlogPost` |
| `SOCIAL` | `{ label, href }[]` | `Footer`, landing page |
| `DEFAULT_PAGINATION` | `number` | Nothing |

### `content.config.ts`

Exports `collections = { articles, pages }`. Each loads `**/*.{md,mdx}` from its base directory.

| Field | `articles` (`./src/content/articles`) | `pages` (`./src/content/pages`) |
| --- | --- | --- |
| `title` | string, required | string, required |
| `description` | string, optional | string, optional |
| `pubDate` | date, required | date, optional |
| `updatedDate` | date, optional | date, optional |
| `heroImage` | image, optional | Not defined |
| `series` | string, optional | Not defined |
| `tags` | string array, default `[]` | Not defined |
| `draft` | boolean, default `false` | boolean, default `false` |

- Dates use `z.coerce.date()`.
- Any `.md` or `.mdx` file in a collection directory is loaded as an entry. Do not put a `README.md` there: without the required frontmatter it fails validation.

## Subdirectories & System Boundaries

- Components: [components/README.md](./components/README.md) - document head, header, navigation, footer and date display.
- Layouts: [layouts/README.md](./layouts/README.md) - the article page layout.
- Pages: [pages/_README.md](./pages/_README.md) - routes and the RSS feed.
- `content/`: Markdown entries for the two collections; no contract.
- `assets/`: images and fonts; no contract.
- `styles/`: `global.css`, imported by `components/BaseHead.astro`; no contract.

## Global Invariants

- Article drafts are filtered with `import.meta.env.DEV || !data.draft` in the article list, the article pages and the RSS feed. The `pages` route has no draft filter.
- Entry ids become URLs: `/articles/<id>/` for articles and `/<id>/` for pages.
- `site` in `astro.config.mjs` supplies `Astro.site`, which the canonical and RSS URLs need.
- The font variable `--font-atkinson` is defined in `astro.config.mjs` and requested by `BaseHead.astro`.

## Global Side Effects

- `npm run build` reads both collections, processes images and writes the static site to `dist/`.
- `consts.ts` and `content.config.ts` perform no I/O of their own; the glob loaders read files when Astro runs.

## System Verification

- Run: `npm run build`
