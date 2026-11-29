# Data

## Overview

Typed structured data for the landing page and the patents page: the career timeline and the patent list. Plain TypeScript constants and pure helpers; no I/O.

## Interface

- `career.ts`
  - `interface CareerRole { dates: string; title: string; summary?: string }`
  - `interface CareerEntry { dates: string; title: string; summary?: string; icon: TimelineIconName; pivot?: boolean; roles?: CareerRole[] }`
  - `interface CareerEra { label: string; span: string; current?: boolean; entries: CareerEntry[] }`
  - `CAREER: CareerEra[]`, consumed by `src/pages/index.astro`.
  - Imports `type TimelineIconName` from [components/TimelineIcon.astro](../components/README.md).
- `patents.ts`
  - `interface Patent { title: string; numbers: { id: string; href: string }[]; note?: string }`. `note` is a short public note, such as the product a patent shipped in; `/patents/` renders it when set.
  - `interface PatentGroup { field: string; patents: Patent[] }`
  - `PATENT_GROUPS: PatentGroup[]`, grouped by field.
  - `isApplication(id: string): boolean`: true when `id` matches `/A\d$/`.
  - `countPatents(groups)`, `countGranted(groups)`, `countApplications(groups)`: counts of all, granted and application numbers.
  - Consumers: `src/pages/index.astro` (`PATENT_GROUPS`, `countGranted`, `countApplications`) and `src/pages/patents.astro` (those plus `isApplication`). `countPatents` has no consumer.

## Invariants

- `CAREER` is ordered newest first: the current era (`current: true`) first, and entries within each era in reverse chronological order. `roles` are also newest first.
- `icon` is required and must be a `TimelineIconName`; `TimelineIcon` renders nothing for any other name.
- `pivot` marks the move from coatings into data science and is set only on the Valspar entry.
- An entry with `roles` carries its detail in the roles rather than its own `summary` (convention, not enforced by the types).
- Patent numbers are built with the local helper `g(id)`: `id` keeps its spaces (for example `US 11430321 B2`) and `href` is `https://patents.google.com/patent/<id without whitespace>/en`.
- Every `id` must end with its kind code. Published applications end in `A1`/`A2`; everything else is counted as granted.
- Related grants in one family share a single `Patent` entry with several `numbers`.
- Counts shown on pages come from the count helpers, not hardcoded numbers.

## Side Effects

- None.

## Verification

- Run: `npm run build`
