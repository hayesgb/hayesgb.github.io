# Pages

## Overview

Astro file-based routes: the landing page, the patents page, pages generated from the `pages` collection (such as `/about/`), and the RSS feed. Article routes are in a subdirectory.

This file is named `_README.md` because Astro publishes `.md` files under `src/pages/` as pages unless the name starts with an underscore.

## Interface

- `index.astro` (`/`): landing page with the tagline and subtitle (an `<hgroup>`), social links, the three newest articles, the career timeline (`#career`) and patents summary (`#patents`).
  - Imports `HOME_TITLE` (page title), `SITE_DESCRIPTION`, `SOCIAL`, `TAGLINE` and `TAGLINE_SUB` from `../consts.ts`; `CAREER` and the patent helpers from [data](../data/README.md); `readingTime` from `../utils.ts`; `Avatar`, `TimelineIcon` and the shared components from [components](../components/README.md).
- `patents.astro` (`/patents/`): full patent list from `PATENT_GROUPS`, labelling each number granted or application with `isApplication` and showing a patent's `note` when set. Title is `` `Patents — ${AUTHOR}` ``.
- `[...slug].astro` (`/<id>/`): `getStaticPaths` returns one path per `pages` entry, with `params.slug = page.id` and the whole `CollectionEntry<'pages'>` as props.
- `rss.xml.js` (`/rss.xml`): `GET(context)` returns an RSS feed of the `articles` collection, built with `@astrojs/rss`, titled `SITE_TITLE`, with its own hardcoded feed description.
- [articles](./articles/_README.md): the article list and article pages.

The `.astro` routes here render `BaseHead`, `Header` and `Footer` directly. None of them uses a layout.

## Invariants

- `index.astro`, `[...slug].astro` and `rss.xml.js` all exclude drafts outside dev with `import.meta.env.DEV || !data.draft`, the same expression the article routes use. Keep them in step.
- `index.astro` sorts articles by `pubDate` descending and takes the first three.
- `index.astro` shows `description ?? subtitle` under each article, only when one is set.
- `[...slug].astro` passes its props to `render(page)`, so `getStaticPaths` must supply the full entry.
- `[...slug].astro` uses `title` as the description when an entry has none, and titles the page `` `${title} — ${AUTHOR}` ``.
- Feed links must match the article route, `/articles/${post.id}/`.
- `rss.xml.js` passes `context.site` to the feed; its value comes from `site` in `astro.config.mjs`.
- `rss.xml.js` does not sort; items follow the order `getCollection` returns.
- `Header.astro` links to `/#career`, so `index.astro` must keep `id="career"` on the career section.

## Side Effects

- Reads the `pages` and `articles` collections and renders Markdown/MDX at build time.
- `index.astro` processes article hero images at 336x224 through `astro:assets`.
- Adding a `.md` file here publishes a page unless its name starts with an underscore.

## Verification

- Run: `npm run build`
