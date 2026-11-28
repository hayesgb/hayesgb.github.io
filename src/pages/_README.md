# Pages

## Overview

Astro file-based routes: the landing page, about page, pages generated from the `pages` collection, and the RSS feed. Article routes are in a subdirectory.

This file is named `_README.md` because Astro publishes `.md` files under `src/pages/` as pages unless the name starts with an underscore.

## Interface

- `index.astro` (`/`): static landing page; links to `/articles`, `/patents` and `/about`.
- `about.astro` (`/about/`): static page.
- `[...slug].astro` (`/<id>/`): `getStaticPaths` returns one path per `pages` entry, with `params.slug = page.id` and the whole `CollectionEntry<'pages'>` as props.
- `rss.xml.js` (`/rss.xml`): `GET(context)` returns an RSS feed of the `articles` collection, built with `@astrojs/rss`.
- [articles](./articles/_README.md): the article list and article pages.

The `.astro` routes here render `BaseHead`, `Header` and `Footer` from [components](../components/README.md) directly. None of them uses a layout.

## Invariants

- `rss.xml.js` excludes drafts outside dev with `import.meta.env.DEV || !data.draft`, the same expression the article routes use. Keep all three in step.
- `[...slug].astro` has no draft filter: a `pages` entry with `draft: true` is still published, although the schema accepts the field.
- `[...slug].astro` passes its props to `render(page)`, so `getStaticPaths` must supply the full entry.
- `[...slug].astro` uses `title` as the description when an entry has none.
- Feed links must match the article route, `/articles/${post.id}/`.
- `rss.xml.js` passes `context.site` to the feed; its value comes from `site` in `astro.config.mjs`.
- `rss.xml.js` does not sort; items follow the order `getCollection` returns.
- The biography paragraphs are duplicated in `index.astro` and `about.astro`; edit both.

## Side Effects

- Reads the `pages` and `articles` collections and renders Markdown/MDX at build time.
- Adding a `.md` file here publishes a page unless its name starts with an underscore.

## Verification

- Run: `npm run build`
