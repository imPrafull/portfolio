# Prafull Sakpal: portfolio

Personal portfolio site, live at [prafull-sakpal.netlify.app](https://prafull-sakpal.netlify.app).

Built with [Next.js](https://nextjs.org) (App Router), React, TypeScript and CSS Modules.

## Getting started

You need Node.js 24.15 or later in the 24.x line, or 26 or later.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production (also checks types) |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types without building |
| `npm test` | Run the tests once (`npm run test:watch` to watch) |

## Project structure

```
src/
  app/          Root layout, the page, global styles and design tokens, SEO files (sitemap, robots, manifest)
  components/
    layout/     Header, navigation, footer, mobile action bar
    sections/   Page sections, in page order: Hero, Experience, Projects, AboutToolbox, Contact
    ui/         Small shared components
  data/         All site content
  hooks/        Shared client-side hooks
  lib/          Site URL and theme logic
```

### Updating content

Text, links, jobs, projects and skills are in `src/data/`. Project images go in `src/assets/projects/` and are imported in `src/data/projects.ts`. The résumé is `public/resume-prafull-sakpal.pdf`.

### Conventions

- Components are Server Components unless they need the browser. Those start with `'use client'` and are kept small, such as the theme toggle and the clock.
- Colours, type and spacing come from the design tokens in `src/app/globals.css`.
- The layout changes at 900px (tablet) and 640px (mobile). The `only-desktop` and `only-mobile` classes show content in one layout only.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `SITE_URL` | No | Public address of the site, used for canonical URLs, social previews and the sitemap. Defaults to the Netlify address. |

To override it locally, copy `.env.example` to `.env.local`.

## Deployment

The site is hosted on Netlify. `netlify.toml` holds the build settings, and Netlify's Next.js adapter is applied automatically. If the domain changes, set `SITE_URL` in Netlify's environment variables and redeploy.
