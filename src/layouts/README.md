# Layouts

## Overview

Page layouts. `BlogPost.astro` is the only one; it renders a full HTML document around one article's body.

## Interface

- `BlogPost.astro`
  - `Props = CollectionEntry<'articles'>['data']`, defined by the `articles` schema in `../content.config.ts`.
  - Uses `title`, `description`, `pubDate`, `updatedDate` and `heroImage`. `series`, `tags` and `draft` are accepted but not rendered.
  - One default slot, rendered inside `.prose` below the title block.
- Uses `BaseHead`, `Header`, `Footer` and `FormattedDate` from [components](../components/README.md), and `SITE_DESCRIPTION` from `../consts.ts`.

## Invariants

- `title` and `pubDate` are rendered unconditionally; the schema makes both required.
- The description falls back to `SITE_DESCRIPTION`, so `BaseHead` always gets one.
- The hero image appears only when `heroImage` is set, always at 1020x510 with empty `alt` text. Its `.hero-image` wrapper renders either way.
- "Last updated on" appears only when `updatedDate` is set.
- `heroImage` is not passed to `BaseHead`, so `og:image` is always the fallback image.

## Side Effects

- `Image` from `astro:assets` processes the hero image during the build.
- Scoped styles use `--box-shadow`, `--gray` and `--gray-dark`, which are not defined in this file.

## Verification

- Run: `npm run build`
