# Layouts

## Overview

Page layouts. `BlogPost.astro` is the only one; it renders a full HTML document around one article's body, with an optional table of contents, an author block and a previous/next pager.

## Interface

- `BlogPost.astro`
  - `Props = CollectionEntry<'articles'>['data'] & { headings?: MarkdownHeading[]; minutes?: number; prev?: PostLink; next?: PostLink }`, where `PostLink = { href: string; title: string }` (local type).
  - Uses `title`, `subtitle`, `description`, `pubDate`, `updatedDate`, `heroImage` and `tags` from the `articles` schema in `../content.config.ts`. `series` and `draft` are accepted but not rendered.
  - One default slot, rendered inside `.prose`.
  - Uses `Avatar`, `BaseHead`, `Header`, `Footer` and `FormattedDate` from [components](../components/README.md), and `AUTHOR`, `SHORT_BIO` and `SITE_DESCRIPTION` from `../consts.ts`.
  - Sole consumer: `src/pages/articles/[...slug].astro`, which supplies `headings`, `minutes`, `prev` and `next`.

## Invariants

- The document title is `` `${title} — ${AUTHOR}` ``. The description falls back from `description` to `subtitle` to `SITE_DESCRIPTION`, so `BaseHead` always gets one. `heroImage` is passed to `BaseHead` as the social-card image.
- The table of contents lists `headings` at depth 2, excluding the slug `table-of-contents`, and renders only when there are at least two. It is hidden below 960px wide.
- `tags.length` is read without a guard; the schema's `default([])` keeps it defined. The tag kicker renders only when there is at least one tag.
- `pubDate` always renders. Subtitle, reading time (`minutes`) and "updated" (`updatedDate`) render only when set. The layout does not compute reading time.
- The hero image renders only when `heroImage` is set, at 1040x440 with empty `alt` text.
- The author block always renders `Avatar`, `SHORT_BIO` and a link to `/about/`.
- The pager renders only when `prev` or `next` is set; a missing `prev` leaves an empty placeholder cell.
- The drop cap targets `.prose > p:first-of-type`, so slotted paragraphs must be direct children of `.prose`.

## Side Effects

- `Image` from `astro:assets` processes the hero image during the build.

## Verification

- Run: `npm run build`
