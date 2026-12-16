<p align="center">
  <img src="public/duck.svg" alt="Rubber duck with a code symbol" width="128">
</p>

# Tatieli Ramos Bento's Portfolio

Portfolio of a Full Stack developer with over ten years in front-end. It brings together my background, 45 projects you can filter by technology, skills (including AI-assisted development) and services.

The site is available in English, Portuguese and Spanish, with light and dark themes, animations that respect the reduced motion preference and, of course, a rubber duck.

**Visit:** https://www.tatielirb.com.br

## Tech stack

- [Next.js](https://nextjs.org/) with static pages, [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)-style components on top of [Radix](https://www.radix-ui.com/)
- [next-intl](https://next-intl.dev/) (languages) and [next-themes](https://github.com/pacocoursey/next-themes) (themes)
- [Lucide](https://lucide.dev/) (icons)
- [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/)
- Deployed on [Vercel](https://vercel.com/)

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` | creates the production build |
| `npm run start` | serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | type checking |
| `npm test` | runs the tests once |
| `npm run test:watch` | runs the tests in watch mode |

## Structure

```
messages/            copy in pt, en and es
public/projects/     project images
src/app/             routes, metadata, social image and sitemap
src/components/ui/   design system base components
src/components/      header, footer and sections
src/content/         projects, skills, services and links
src/i18n/            language setup
src/test/            tests
```

## Editing content

- **Copy:** edit the three files in `messages/`. Tests fail if any language is missing a key.
- **New project:** add the image to `public/projects/`, the item to `src/content/projects.ts`, and its subtitle, under the same `id`, to `projects.items` in all three languages. Update the project total in the tests.
- **Colors and fonts:** the tokens for both themes live in `src/app/globals.css`.
