# Components

## Overview

Shared Astro components for the document head, site header and navigation, footer, author avatar, date display and career-timeline icons. They render at build time and define no client-side scripts.

## Interface

- `BaseHead.astro`: contents of `<head>`.
  - Props: `title: string`, `description: string`, `image?: ImageMetadata` (default `../assets/me.jpeg`, the social-card image for pages without a hero image). No slots.
  - Reads `Astro.url`, `Astro.site` and `Astro.generator`. Imports `SITE_TITLE` from `../consts.ts` and `Font` from `astro:assets`.
- `Header.astro`: author name linking to `/`, plus the main navigation (`aria-label="Main"`). No props or slots.
  - Navigation targets are hardcoded: `/articles/` (Writing), `/patents/` (Patents), `/#career` (Career), `/about/` (About).
  - Imports `AUTHOR` from `../consts.ts` and `HeaderLink`.
- `HeaderLink.astro`: navigation anchor. `Props = HTMLAttributes<'a'>`, plus one default slot for the label.
  - `isActive` is true when the first path segment of `href` (fragment removed) equals the first segment of the current path (with `import.meta.env.BASE_URL` replaced by `/`). Active links get the `active` class and `aria-current="page"`.
- `Footer.astro`: copyright line (`AUTHOR`), an RSS link to `/rss.xml` and the `SOCIAL` links. No props or slots.
- `Avatar.astro`: the author photo, round-cropped.
  - Props: `size?: number` (default `96`), `loading?: 'lazy' | 'eager'` (default `'lazy'`). No slots.
  - Renders `../assets/me-avatar.jpg` through `Image` with `alt={AUTHOR}`.
- `FormattedDate.astro`: `<time>` element. Props: `date: Date`. No slots.
- `TimelineIcon.astro`: line icon for a career entry.
  - Props: `name: TimelineIconName`, `size?: number` (default `20`). No slots.
  - Exports `type TimelineIconName = 'flask' | 'flask-chart' | 'network' | 'cluster' | 'bolt' | 'degree'`, consumed by [data](../data/README.md).

## Invariants

- `BaseHead.astro` needs `site` set in `astro.config.mjs`: it resolves the canonical and RSS URLs with `new URL(..., Astro.site)`, which throws without a base.
- `BaseHead.astro` is the only component that imports `../styles/global.css`. A page that does not render it gets no global styles.
- `BaseHead.astro` requests the font variables `--font-sans` (preloaded) and `--font-serif`. They must match `cssVariable` entries in `astro.config.mjs`.
- `BaseHead.astro` links `/favicon.svg`, `/favicon.ico` and `/sitemap-index.xml`; the first two live in `public/`, the sitemap comes from the sitemap integration.
- `Avatar.astro` statically imports `../assets/me-avatar.jpg`, and `BaseHead.astro` imports `../assets/me.jpeg`. The build fails if either file is missing; there is no fallback.
- `Avatar.astro` requests an image at twice `size` (for high-density screens) and displays it at `size` pixels.
- `FormattedDate.astro` needs a valid `Date`: `date.toISOString()` throws on an invalid one.
- `HeaderLink.astro` never marks a link to `/` or `/#career` active, because neither has a first path segment.
- `Header.astro` does not check that its targets exist. Renaming a route means updating it here.
- `TimelineIcon.astro` draws paths only for the six listed names; any other value renders an empty `<svg>`. The stroke uses `currentColor`.

## Side Effects

- `BaseHead.astro` emits the charset, viewport, favicon, sitemap, RSS alternate, generator, canonical, title, description, Open Graph and `twitter:card` tags, and the font CSS for `--font-sans` and `--font-serif`.
- `Avatar.astro` and `BaseHead.astro` cause `astro:assets` to process their images during the build.
- `Footer.astro` takes the copyright year from `new Date()` when it renders, so it only changes on a rebuild.
- `FormattedDate.astro` formats with `toLocaleDateString('en-us', ...)` and no time zone, so the displayed day depends on the build machine's time zone, while the `datetime` attribute is UTC.
- `Footer.astro` renders `SOCIAL` links with `rel="me noopener"`.

## Verification

- Run: `npm run build`
