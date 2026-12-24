# Contributing to Framerly

## Domain language

Use the terms in `docs/GLOSSARY.md` in code, tests, and UI strings: Frame, Picture,
Batch, Framed Picture, Aperture, Aperture Calibration, Auto-Centering, Subject
Detection, Crop Mode, Adjustment Modal, Visual Grid, Batch Export.

Do not use the synonyms each entry lists as Avoid (e.g. template, cutout,
mask, photo, gallery). Platform terms (`canvas` element, `Image` object) are
fine when they refer to the platform, not to the domain concept.

One exception: the README heading and introduction, the page metadata in
`index.html`, and `public/og.png` may say "photo", because that is the word
people search for. App UI strings may not.

## Public API docs

Every exported function and component gets a JSDoc comment stating its
contract: what it does, what each parameter means, and what it returns.
Match the style in `src/lib/framing/framing.ts`. Unexported helpers are exempt.

## Tests at seams

Test behavior through public interfaces, never internals. The agreed seams,
what each catches, and the Testing Library convention are defined once in
Testing Decisions in `docs/issues/framerly/spec.md`. Follow that section; this
file does not restate it.

## Review

`docs/CODING_STANDARDS.md` holds the reviewer-enforced rules (judgement calls CI
cannot check). It is read during code review, not implementation.

## Local guards

The em/en dash ban and the GLOSSARY avoid-word ban live in
`scripts/check-guards.sh`. CI runs it, and a pre-commit hook runs it too.
Enable the hook once per clone: `git config core.hooksPath githooks`. Add new
guards to the script, not to CI.

## Workflow

- `npx tsc --noEmit` after each change.
- Run the single affected test file during work: `npx vitest run <file>`.
- Browser seam checks (real canvas, Batch Export Worker, ZIP download) live in
  `e2e/` under Playwright: run the single file with `npx playwright test <file>`.
- Before finishing: full `npm test` plus `npm run build`, both green; also
  `npm run test:e2e` when `e2e/` or `src/` rendering code changed.

## Issues and specs

Issues and the spec live as markdown under `docs/issues/`
(see `docs/agents/issue-tracker.md`). When a ticket is done, check off its
acceptance boxes, set its `Status:` to `done`, and append a dated `## Comments`
entry with the outcome and commit SHA.
