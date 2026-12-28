# CLAUDE.md

Guidance for Claude Code when working in this repository.

@AGENTS.md

## What this is

Personal portfolio of Tatieli Ramos: https://www.tatielirb.com.br. It also hosts the Rubber Duck Dress-Up demo under `/rubber-duck-dress-up/` (Vercel rewrites in `vercel.json`), which is built from the separate `rubber-duck-dressup` repo.

## Stack

Next.js (App Router, with breaking changes: read `node_modules/next/dist/docs/` before writing Next code, see AGENTS.md), React 19, TypeScript, Tailwind CSS v4, Radix UI, next-intl, Vitest.

## Commands

```bash
npm run dev          # next dev (http://localhost:3000)
npm run typecheck    # next typegen && tsc --noEmit
npm run lint         # eslint
npm test             # vitest run
npm run build        # next build
```

Run typecheck, lint and tests before saying a task is done.

## Layout

- `src/app/[locale]/`: pages, per locale. `src/app/globals.css`: tokens, `.reveal`, `.duck-bob`, keyframes.
- `src/components/sections/`: page sections (About, projects, contact...). `layout/`: Header, Footer, Logo. `ui/`: base components.
- `src/content/`: typed content (projects, services, skills, social). Edit content here, not in components.
- `messages/`: next-intl translations. A new string needs every locale.
- `src/i18n/`, `src/proxy.ts`: routing and locale handling.
- `src/lib/site.ts`: site-wide constants (URL, name).
- `docs/plano-novo-layout.md`: plan for the new layout (Portuguese).
- `public/duck.svg`: the brand duck. The duck repo's favicon must stay in sync with it.

## Conventions

- Visible text goes through next-intl, never hardcoded.
- Use design tokens from `globals.css` instead of raw colors.
- Respect `prefers-reduced-motion` for any animation.
- Add or update tests in `src/test/` for behavior changes.

## Gotchas

- Do not put the `reveal` class (it animates with `transform`) on an ancestor of the Dress-Up duck. A transformed ancestor becomes the containing block for Radix `position: fixed` menus and pushes the "Save image" menu off-screen.
- The `@tatielirb/rubber-duck-dressup` dependency is published to npm manually from the duck repo. Bump it here only after the new version is on npm.

## Release flow

Production deploys from version tags (`vX.Y.Z`). The owner creates and pushes tags manually. Suggest the next tag (check with `git tag --sort=-v:refname`; do not read the end of an alphabetical list).

## Working rules (from the owner's global setup)

- Branch names and commit messages in English; commit format `type: message` (for example `feat: ...`, `fix: ...`).
- Do not create branches, commit, push, open PRs, tag, release or deploy unless explicitly asked. Suggest branch names and commit messages instead.
- PR descriptions follow `.github/pull_request_template.md`.
- No AI attribution anywhere: no `Co-Authored-By: Claude`, no "Generated with Claude Code" or similar in commit messages, PR descriptions, source files, docs or changelogs.
- Comments: avoid them. Write one only for something that really matters (a non-obvious why, a constraint, a workaround). The license header in source files is the exception and stays.
