# OpenSpec

## Overview

OpenSpec planning artifacts for this site: configuration, accepted specs, and proposed changes. This directory contains no source code, so it has no code-level interface, invariants or side effects.

- `config.yaml`: sets `schema: spec-driven`. The context, per-artifact rules and per-operation guidance sections are commented-out examples.

## Subdirectories & Boundaries

- `specs/`: accepted specs. Currently empty (`.gitkeep` only).
- `changes/`: one directory per change.
  - [`fix-patent-links`](./changes/fix-patent-links/proposal.md): replaces broken patent links in `src/content/pages/patents.md` and removes unused constants from `src/consts.ts`. Adds the [`patents-page`](./changes/fix-patent-links/specs/patents-page/spec.md) capability. All checkboxes in [`tasks.md`](./changes/fix-patent-links/tasks.md) are ticked; the change has not been archived.
  - `archive/`: archived changes. Currently empty (`.gitkeep` only).
