# Article routes

## Overview

The article list and the individual article pages, both generated from the `articles` collection.

This file is named `_README.md` because Astro publishes `.md` files under `src/pages/` as pages unless the name starts with an underscore.

## Interface

- `index.astro` (`/articles/`): lists articles newest first, with the hero image (if any), title and date. Each links to `/articles/${post.id}/`.
- `[...slug].astro` (`/articles/<id>/`): `getStaticPaths` returns one path per article, with `params.slug = post.id` and the whole `CollectionEntry<'articles'>` as props. Renders the entry inside `BlogPost` from [layouts](../../layouts/README.md).

## Invariants

- Both files filter with `import.meta.env.DEV || !data.draft`. Keep the two identical, or the list will link to pages that were not built.
- Drafts appear in `npm run dev` only.
- `[...slug].astro` passes its props to `render(post)`, so `getStaticPaths` must supply the full entry, not just `data`.
- Links in `index.astro` must keep using `post.id`, which is also the route parameter.
- The list sorts by `pubDate` descending and has no tie-breaker.

## Side Effects

- Reads the `articles` collection and renders Markdown/MDX at build time.
- `index.astro` processes hero images at 720x360 through `astro:assets`.

## Verification

- Run: `npm run build`
