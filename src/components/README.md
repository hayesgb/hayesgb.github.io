# Components

## Overview

Shared Astro components for the document head, site header and navigation, footer, and date display. They render at build time and define no client-side scripts.

## Interface

- `BaseHead.astro`: contents of `<head>`.
  - Props: `title: string`, `description: string`, `image?: ImageMetadata` (default `../assets/me.jpeg`). No slots.
  - Reads `Astro.url`, `Astro.site` and `Astro.generator`.
- `Header.astro`: site title, navigation and `SOCIAL` links. No props or slots.
  - Navigation targets are hardcoded: `/`, `/articles`, `/patents`, `/about`.
- `HeaderLink.astro`: navigation anchor. `Props = HTMLAttributes<'a'>`, plus one default slot for the label.
  - Adds the `active` class when `href` equals the current path with `import.meta.env.BASE_URL` removed, or `/` plus that path's first segment (`isActive`).
- `Footer.astro`: copyright line (`AUTHOR`) and `SOCIAL` links. No props or slots.
- `FormattedDate.astro`: `<time>` element. Props: `date: Date`. No slots.

`SITE_TITLE`, `AUTHOR` and `SOCIAL` come from `../consts.ts`.

## Invariants

- `BaseHead.astro` needs `site` set in `astro.config.mjs`: it resolves the canonical and RSS URLs with `new URL(..., Astro.site)`, which throws without a base.
- `BaseHead.astro` is the only component here that imports `../styles/global.css`. A page that does not render it gets no global styles from this directory.
- `BaseHead.astro` requests the font variable `--font-atkinson`, which must match `cssVariable` in `astro.config.mjs`.
- `FormattedDate.astro` needs a valid `Date`: `date.toISOString()` throws on an invalid one.
- `HeaderLink.astro` compares `href` with `/` plus the first path segment, so section links must be written as `/segment`, with no trailing slash, to be marked active on nested pages.
- `Header.astro` does not check that its targets exist. Renaming a route means updating it here.

## Side Effects

- `BaseHead.astro` emits the favicon, sitemap, RSS, canonical, description, Open Graph and `twitter:card` tags, and preloads the Atkinson font.
- `Footer.astro` takes the copyright year from `new Date()` when it renders, so it only changes on a rebuild.
- `FormattedDate.astro` formats with `toLocaleDateString('en-us', ...)` and no time zone, so the displayed day depends on the build machine's time zone, while the `datetime` attribute is UTC.
- `Header.astro` and `Footer.astro` render external `SOCIAL` links with `target="_blank" rel="noopener"`.

## Verification

- Run: `npm run build`
