# Article routes

## Overview

The article list and the individual article pages, both generated from the `articles` collection.

This file is named `_README.md` because Astro publishes `.md` files under `src/pages/` as pages unless the name starts with an underscore.

## Interface

- `index.astro` (`/articles/`): lists articles newest first, grouped by year (`byYear`), with the hero image (if any), title, date and reading time. Each links to `/articles/${post.id}/`. Title is `` `Writing — ${AUTHOR}` ``.
- `[...slug].astro` (`/articles/<id>/`): `getStaticPaths` returns one path per article, with `params.slug = post.id` and props `{ post, prev, next }`.
  - `interface Props { post: CollectionEntry<'articles'>; prev?: CollectionEntry<'articles'>; next?: CollectionEntry<'articles'> }`.
  - Renders the entry inside `BlogPost` from [layouts](../../layouts/README.md), spreading `post.data` and passing `headings`, `minutes={readingTime(post.body)}`, and `prev`/`next` as `{ href, title }`.
- Both import `readingTime` from `../../utils.ts` and `AUTHOR` (list only) from `../../consts.ts`.

## Invariants

- Both files filter with `import.meta.env.DEV || !data.draft`. Keep the two identical, or the list will link to pages that were not built. In dev, the list labels drafts with "· draft".
- `[...slug].astro` passes `post` to `render(post)`, so `getStaticPaths` must supply the full entry, not just `data`.
- Links in `index.astro` must keep using `post.id`, which is also the route parameter.
- The list sorts by `pubDate` descending. The article pages sort ascending, so `prev` is the next older article and `next` the next newer one; both are undefined at the ends. Neither sort has a tie-breaker.
- The list reads `post.data.tags.length`, relying on the schema default `[]`.

## Side Effects

- Reads the `articles` collection and renders Markdown/MDX at build time.
- `index.astro` processes hero images at 400x264 through `astro:assets`.

## Verification

- Run: `npm run build`
