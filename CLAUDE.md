# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Rules

- **Don't write or run tests unless the prompt asks for it.** This includes adding, updating or running them to check a change.

## Commands

```bash
npm run dev
npm run build       # also type-checks, but does not lint
npm run lint
npm run typecheck   # runs `next typegen` first, which generates the LayoutProps/PageProps globals
npm test            # single run; `npm run test:watch` to watch

npx vitest run src/components/layout/IstClock.test.tsx                  # one file
npx vitest run src/components/layout/IstClock.test.tsx -t "prerenders"  # one test by name
```

## Architecture

A single-page portfolio: Next.js App Router, React, strict TypeScript and CSS Modules. There is no backend or data fetching. `src/app/page.tsx` assembles the whole page, which is prerendered as static HTML and revalidated daily so the copyright year stays current.

**Content lives in `src/data/`, not in components.** Many entries have separate desktop and mobile copy (`about`/`aboutMobile`, `sub`/`subMobile`, `description`/`short`), so a copy change usually needs both.

**Server and client.** Everything is a Server Component except small pieces marked `'use client'`. Because the HTML is prerendered, it can't know the time or the theme:
- `IstClock` uses `useSyncExternalStore` with a `--:--` server snapshot.
- `src/lib/theme.ts` holds all theme logic. `THEME_SCRIPT` runs inline in `<head>` to set `data-theme` before first paint, and must follow the same rules as `getPreferredTheme` (saved choice first, then the OS). No React state holds the theme: CSS picks the sun or moon icon from `data-theme`.

**Desktop and mobile are two designs, not one that stacks.**
- Breakpoints are 900px (tablet) and 640px (mobile).
- The global classes `only-desktop` and `only-mobile` in `globals.css` hide content with `!important`, because CSS Modules load after it. `ResponsiveText` uses them to swap copy.
- Both variants are therefore always in the HTML. Some sections have separate markup for each (`Experience` rows and `ExperienceAccordion`). Others restyle the same markup (`Projects`).
- An `aria-live` region must sit inside the variant it belongs to, or it is hidden and never announced.

**Section highlighting.** `useActiveSection` drives both `PrimaryNav` (desktop) and `SectionTabs` (mobile). Its `SECTION_IDS` must match the `id`s on the sections. The last sections are too short to reach the observed band, so it has separate handling for the bottom of the page.

**Styling.** Use the design tokens at the top of `src/app/globals.css`; there are light and dark values. `THEME_COLORS` in `src/lib/theme.ts` repeats `--bg` and must be kept in sync. Don't lighten `--faint` or `--muted`: light-theme `--faint` is only just above the 4.5:1 contrast minimum.

## Constraints

- **TypeScript stays on 6.0.x:** `eslint-config-next` requires `<6.1.0`.
- **ESLint 10 peer dependency warnings on install are expected.** Linting works.
- **Don't add an `.nvmrc`:** it makes the local Node version manager refuse to run unless that exact major version is installed. Netlify's Node version is set in `netlify.toml`.
- **`JetBrains_Mono` sets `adjustFontFallback: false` on purpose:** the font has no "→", and the default Arial-based fallback draws it differently.
- **`next/image` can't render in Vitest** (Vite imports images as plain URLs), so tests cover the client components and not `Hero` or `Projects`.

## Deployment

Netlify, using its Next.js adapter (`netlify.toml`). `SITE_URL` is the only environment variable. It is optional and sets the canonical URL, social previews and sitemap; the default is in `src/lib/site.ts`.
