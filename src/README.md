# Site Source Blueprint

## System Overview

Source of Greg's Workbench, a static Astro site. Markdown in `content/` is validated by the collections in `content.config.ts`, turned into routes by `pages/`, and rendered with `layouts/` and `components/`. Structured data for the landing and patents pages lives in `data/`. Build configuration is in `astro.config.mjs` at the repository root.

## Local Interface & Invariants

### `consts.ts`

| Export | Type | Imported by |
| --- | --- | --- |
| `SITE_TITLE` | `string` | `BaseHead`, RSS feed |
| `SITE_DESCRIPTION` | `string` | `BlogPost`, landing page |
| `AUTHOR` | `string` | `Header`, `Footer`, `Avatar`, `BlogPost`, patents page, article list, pages route (`[...slug]`) |
| `TAGLINE` | `string` | Landing page (`<h1>`) |
| `TAGLINE_SUB` | `string` | Landing page (subtitle under the tagline) |
| `HOME_TITLE` | `string` | Landing page (`<title>` and `og:title`) |
| `SHORT_BIO` | `string` | `BlogPost` |
| `SOCIAL` | `{ label, href }[]` | `Footer`, landing page |
| `DEFAULT_PAGINATION` | `number` | Nothing |

`consts.ts` has no I/O. `SITE_TITLE` stays the brand name for the RSS feed and its alternate link; the homepage title comes from `HOME_TITLE`.

### `utils.ts`

- `readingTime(body: string | undefined): number`: words split on whitespace, divided by 230 and rounded, with a minimum of 1. Used by the landing page, the article list and the article route. Pure.

### `content.config.ts`

Exports `collections = { articles, pages }`. Each uses the `glob` loader with `**/*.{md,mdx}` from its base directory.

| Field | `articles` (`./src/content/articles`) | `pages` (`./src/content/pages`) |
| --- | --- | --- |
| `title` | string, required | string, required |
| `subtitle` | string, optional | Not defined |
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

- Components: [components/README.md](./components/README.md) - document head, header and navigation, footer, avatar, date display and timeline icons.
- Data: [data/README.md](./data/README.md) - the career timeline and the patent list with count helpers.
- Layouts: [layouts/README.md](./layouts/README.md) - the article page layout.
- Pages: [pages/_README.md](./pages/_README.md) - routes and the RSS feed; article routes in [pages/articles/_README.md](./pages/articles/_README.md).
- `content/`: Markdown entries for the two collections; no contract.
- `assets/`: images (`me.jpeg`, `me-avatar.jpg`) imported by components; no contract.
- `styles/`: `global.css`, imported by `components/BaseHead.astro`; no contract.

## Global Invariants

- Drafts are filtered with `import.meta.env.DEV || !data.draft` in every route that reads a collection: the landing page, the article list, the article pages, the `pages` route and the RSS feed.
- Entry ids become URLs: `/articles/<id>/` for articles and `/<id>/` for pages.
- `site` in `astro.config.mjs` supplies `Astro.site`, which the canonical and RSS URLs need.
- The font variables `--font-sans` and `--font-serif` are defined in `astro.config.mjs` and requested by `BaseHead.astro`.

## Global Side Effects

- `npm run build` reads both collections, processes images and writes the static site to `dist/`.
- `consts.ts`, `utils.ts` and `content.config.ts` perform no I/O of their own; the glob loaders read files when Astro runs.

## System Verification

- Run: `npm run build`
