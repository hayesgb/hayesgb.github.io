# Tasks

## 1. Rewrite patent links and labels

- [x] 1.1 In `src/content/pages/patents.md`, replace the 4 Machine Learning / AI links with `https://patents.google.com/patent/<ID>/en` for US11430321B2, US11804124B2, US12008504B2 and US11308788B2. Relabel each as `US <number> B2 -- <Title>`. Verify by grepping the file: no `ppubs.uspto.gov` remains in that section.
- [x] 1.2 Replace the 8 Coatings links the same way for US20180312446A1, US11884833B2, US11104762B2, US9187673B2, US8758888B2, US7393591B2, US7244506B2 and US6974631B2, dropping the `?oq=` query strings. Relabel each in the same format; `US 8758888` gains `B2`. Verify by grepping: no `?oq=` and no `ppubs.uspto.gov` remain.
- [x] 1.3 Replace the Polymers link with `https://patents.google.com/patent/US8895689B2/en` and relabel it `US 8895689 B2 -- Production of polymers from waste cooking oil`. Verify the section headings, patent order and frontmatter are unchanged with `git diff src/content/pages/patents.md`.
- [x] 1.4 Check every link in the file with a curl loop: each returns HTTP 200, the page `<title>` contains the labeled publication number, and its `DC.contributor` inventor metadata includes a "Gregory ... Hayes" variant. Verify by running the loop and seeing 13/13 pass.

## 2. Remove the stale constants

- [x] 2.1 Delete `PROJECTS_TITLE` and `PROJECTS` from `src/consts.ts`. Verify with `grep -rn "PROJECTS" src`, which should return nothing.

## 3. Build check

- [x] 3.1 Run `npm run build` and confirm it succeeds. Then confirm `dist/patents/index.html` contains 13 `patents.google.com/patent/` links and no `ppubs.uspto.gov` links, using grep.

## Workflow follow-up

- Commit, push to `main` to deploy, and spot-check a few links on https://gregoryhayes.us/patents/.
- Archive the change with `/opsx:archive`.
