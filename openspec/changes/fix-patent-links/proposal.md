# Proposal

## Why

11 of the 13 links on the `/patents/` page are broken. They point at USPTO's retired `ppubs.uspto.gov/dirsearch-public/print/downloadPdf/<number>` endpoint, which now returns `404` with the body "Fixed response content". Visitors can't reach the patents that the page exists to show. The 2 links that already point to Google Patents work, and all 13 patents have a Google Patents page that lists Gregory B. Hayes as an inventor (checked 2026-11-07).

## What Changes

- Point every link on `src/content/pages/patents.md` to the patent's Google Patents page, using the canonical form `https://patents.google.com/patent/<ID>/en`. `<ID>` is the publication number with its kind code, for example `US11430321B2`.
- Drop the leftover `?oq=` search query strings from the two links that already use Google Patents.
- Use one label format for every link: `US <number> <kind> -- <Title>`, for example `US 11430321 B2 -- Reducing illnesses ...`. This also adds the missing kind code to `US 8758888`.
- Remove the unused `PROJECTS` and `PROJECTS_TITLE` constants from `src/consts.ts`. They hold a second, stale copy of the broken links, and nothing in the site imports them.
  - Assumption: dead code gets deleted rather than kept in sync. If the `adlfs` project entry in that list should appear somewhere on the site, that is a separate change.
- Keep the page's sections (Machine Learning / AI, Coatings, Polymers), its patent order and its frontmatter as they are.

## Capabilities

### New Capabilities
- `patents-page`: The public patents listing. Every entry links to a page that resolves, is the named patent, and lists the site author as an inventor.

### Modified Capabilities
_None. There are no existing specs._

## Impact

- `src/content/pages/patents.md`: rewrites all 13 links and labels.
- `src/consts.ts`: removes `PROJECTS` and `PROJECTS_TITLE`.
- Build: `npm run build` must still pass. Nothing else references the removed constants.
- No dependency, routing or schema changes.
