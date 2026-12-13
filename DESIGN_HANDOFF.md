# Portfolio redesign: implementation handoff

**Final design:** Variant A "Mono Studio", Hero 3 ("Statement + at a glance")
**Design canvas (owner-only link):** https://claude.ai/code/artifact/197bbe96-1608-4a97-8238-d0e17b62ae7d (boards *A · Hero 3 — Statement + at a glance* and *A · Hero 3 — Mobile*)

This file is the source of truth for rebuilding the site. Alongside it:

| File | What it is |
|---|---|
| `design/handoff/tokens.css` | All design tokens (light and dark). Drop-in replacement for `:root` in `src/index.css`. |
| `design/handoff/reference-desktop.html` | Exact markup and inline styles of the final desktop/tablet page. Reference only, not runnable. |
| `design/handoff/reference-mobile.html` | Exact markup and inline styles of the final mobile page (390px). Reference only. |

When this spec and the reference files disagree on a pixel value, the reference files win. Do not invent content: every string the site shows is listed in §8.

---

## 1. Goals

- Present Prafull as a **Senior Frontend Engineer with 6+ years** of experience, in a compact, editorial, monospace-led style.
- Lead with who he is and what he has done; experience and projects come before decoration.
- Compact: no full-screen hero, 40px section rhythm, multi-column where it helps.
- Light and dark themes, with a mobile layout designed for touch rather than a stacked desktop.

## 2. Technical approach (keep the current stack)

- Keep **Create React App + CSS Modules**. No new UI framework.
- **Fonts:** in `public/index.html`, replace the Inter link with
  `https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap`
  and add `<link rel="preconnect" href="https://fonts.googleapis.com">` and `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`.
- **Remove** the Swiper script tag from `public/index.html`, and remove `swiper` (projects are no longer a carousel) and `react-scroll` from `package.json`. Use native `<a href="#id">` with `html { scroll-behavior: smooth; scroll-padding-top: 72px; }`.
- Remove `react-awesome-reveal` and `@emotion/react` if nothing still imports them after the rebuild.
- `public/index.html`: set `<meta name="description">` to "Prafull Sakpal, Senior Frontend Engineer in Mumbai. Angular, Ionic and React." and `theme-color` to `#F6F6F4`.
- Base styles: `body { background: var(--bg); color: var(--text); font-family: var(--font-mono); -webkit-font-smoothing: antialiased; }`. Delete the old root font-size scaling (106.25% → 125.5%); all sizes are fixed px from the tokens.

### Suggested structure

```
src/
  index.css                 ← tokens.css contents + base + focus + reduced motion
  App.js                    ← <SiteHeader/> <main> sections </main> <SiteFooter/> <MobileActionBar/>
  hooks/useTheme.js         ← theme state, localStorage, data-theme on <html>
  hooks/useIstClock.js      ← "HH:MM", updates every 30s
  hooks/useCopy.js          ← clipboard + 1.6s "copied" flag
  components/
    SiteHeader.js / .module.css      (desktop nav + mobile header)
    SectionTabs.js / .module.css     (mobile-only sticky tabs)
    Hero.js / .module.css
    GlanceList.js / .module.css
    Experience.js / .module.css      (desktop rows + mobile accordion)
    Projects.js / .module.css        (featured cards, mobile rail, experiments)
    TechTag.js / .module.css
    AboutToolbox.js / .module.css
    Contact.js / .module.css
    SiteFooter.js / .module.css
    MobileActionBar.js / .module.css
    Button.js / .module.css          (variants: primary | ghost; renders <a> or <button>)
  data/  experiences.js  projects.js  skills.js  profile.js (new)
```

Old components (`About`, `Shortcuts`, `Shortcut`, `MainNavigation`, `Project`, `ProjectCard`, `SkillSection`, `Skill`, `SkillChip`, `Section`, `ExperienceSection`) can be deleted once they're replaced. Delete `src/assets/skills/*.svg` and `menu.svg`/`close.svg` if unused.

## 3. Design tokens

Use `design/handoff/tokens.css` as-is. Summary:

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | #F6F6F4 | #0E0E10 | page |
| `--surface` | #FFFFFF | #16161A | cards, chips, row hover |
| `--sunken` | #EFEFEC | #1C1C21 | image placeholders |
| `--line` / `--line-strong` | #E3E3DF / #CFCFCA | #26262C / #34343B | borders |
| `--text` / `--muted` / `--faint` | #18181B / #5A5A62 / #76767E | #ECECEE / #A3A3AC / #8A8A93 | text tiers |
| `--accent` | #1D5FD1 | #7AA5FF | name, "@ Company", focus ring, link hover |
| `--ink` / `--on-ink` | #18181B / #FFF | #ECECEE / #0E0E10 | primary button |
| `--ok` | #1E8E4E | #3CCB7F | status dots |

- **Type:** Inter for the h1, role titles and the contact h2. JetBrains Mono for everything else: body, nav, section titles, chips, buttons.
- **Radius:** 4 (chips, thumbnails), 6 (buttons, rows), 8 (cards), 10 (mobile bar).
- **Depth:** borders first. `--shadow-1` appears only on card hover.

**Tech-tag colours** (decorative 6px square only, never text): Angular #C3002F · Ionic #3880FF · React #0A7EA4 · Node.js #3C873A · MongoDB #13AA52 · Svelte #FF3E00 · HTML/CSS #E34F26.

## 4. Desktop and tablet layout (≥ 641px)

Container: `max-width: 1120px; margin: 0 auto; padding: 0 24px`. Sections after the hero have `padding: 40px 0; border-top: 1px solid var(--line)`.

### 4.1 Header (sticky)
- `position: sticky; top: 0; z-index: 5; background: var(--bg); border-bottom: 1px solid var(--line)`. Inner row height 56px, space-between.
- Left: `prafull.dev`, 14px/600, links to `#top`.
- Right, gap 16:
  1. **Clock chip:** 28px tall, padding 0 10px, 1px `--line` border, radius 6, `--surface`, 12px `--muted`. Contains a 7px `--ok` dot and "Mumbai · HH:MM IST" (live, see §6).
  2. A 1×18px `--line` divider.
  3. **Nav:** `home · experience · projects · about · contact`, 13px, gap 20. Rest state `--muted`; current section `--text` (IntersectionObserver); hover `--accent`.
  4. **Theme toggle:** 32×32 `<button aria-label="Toggle colour theme">`, 1px `--line` border, radius 6, `--surface`. Moon icon (15px, stroke 2) in light mode, sun icon in dark.
- At ≤ 900px the nav links stay. At ≤ 640px the header switches to the mobile header (§5.1).

### 4.2 Hero (final: Hero 3)
`<section id="top">`, padding `56px 0 48px`, flex column, gap 24.

1. **Identity row** (gap 14): 52px round portrait (`src/assets/profile-pic.jpg`, `object-fit: cover; object-position: 50% 30%`, 1px `--line` border), then two lines at 12px `--muted`, letter-spacing .02em: "Senior Frontend Engineer" / "6+ years · Mumbai, India".
2. **h1** in Inter 700, 48px/1.05, letter-spacing -0.03em: `Hello, I'm <span accent>Prafull Sakpal</span>.`
3. **Two-column row:** grid `1.15fr .85fr`, gap 48, `align-items: start`. It collapses to one column (gap 32) at ≤ 900px.
   - **Left** (gap 20): intro paragraph, max-width 540px, 15px/1.75 `--muted`, `text-wrap: pretty`. Then the actions (gap 10): **primary** "View résumé →" linking to `/resume-prafull-sakpal.pdf` in a new tab, and **ghost** "Get in touch" linking to `#contact`. There are **no GitHub or LinkedIn links in the hero.**
   - **Right:** the "at a glance" `<dl>`, a 2-column grid with a 1px `--line-strong` top border. Each item: padding `14px 16px 14px 0`, 1px dashed `--line` bottom border, column gap 5. `dt` 11px `--faint`; value `dd` Inter 16px/600, -0.01em; sub `dd` 12px `--muted`.

**Buttons** (shared): height 40px, padding 0 16px, radius 6, 13px/500, inline-flex, gap 8.
- Primary: `--ink` fill, `--on-ink` text, trailing arrow icon at 14px.
- Ghost: 1px `--line-strong` border, `--muted` text.
- Hover lifts both by `translateY(-1px)`; ghost hover also turns the border and text `--text`. Focus uses the global ring.

### 4.3 Experience — `#experience`
- Header row (baseline, space-between, margin-bottom 20): h2 "Experience" in mono 18px/600; link "Full résumé (PDF) ↓" at 13px `--muted`.
- `<ol>` of rows. Each row is a grid `170px 1fr`, gap 24, padding `18px 12px`, margin `0 -12px`, radius 6, 1px dashed `--line` bottom border. Hover background is `--surface`.
  - Left: date range, 12px `--faint`, line-height 1.6.
  - Right (gap 6): title line with h3 role (Inter 16px/600) and "@ Company" (13px `--accent`), wrapping. Then the description (13px/1.7 `--muted`, max-width 680px), then stack chips.
- **Chip:** 11px, padding 5px 8px, 1px `--line` border, radius 4, `--muted` text on `--surface`.
- ≤ 640px: replaced by the mobile accordion (§5.4).

### 4.4 Projects — `#projects`
- Header: h2 "Things I've built" and the link "All on GitHub →" (https://github.com/imPrafull).
- **Featured cards** (3, stacked, gap 12): `<article>` with `--surface`, 1px `--line` border, radius 8, padding 12, grid `240px 1fr`, gap 20.
  - Image: 16:10, radius 5, `--sunken` background, `object-fit: cover`, with alt text.
  - Body (gap 10): a top row with the tech tags and a **LIVE** badge pushed right. The badge is 11px, 6px `--ok` round dot, bordered, radius 4. Each tech tag is the chip above plus a 6px tech-coloured rounded square.
  - Then the title (mono 19px/600, -0.01em), the description (13px/1.7 `--muted`), and links "Live demo ↗" and "Source ↗" (13px/500, gap 18, pushed to the bottom with `margin-top: auto`).
  - Hover: border `--line-strong`, `--shadow-1`, image `scale(1.03)` over .4s.
- **Smaller experiments:** label `// smaller experiments` (13px/500 `--faint`, margin `32px 0 12px`). Then a grid `repeat(auto-fit, minmax(min(320px, 100%), 1fr))`, gap `0 32px`. Each item is an `<a>` with a 1px `--line` top border, padding `12px 8px`, gap 14. It shows a 56×38 thumbnail (radius 4, border), the name (13px/600), a one-line description (12px `--muted`, ellipsis) and a ↗ (12px `--faint`). Hover background is `--surface`.

### 4.5 About and toolbox — `#about`
Two columns, `1fr 1fr`, gap 48. One column at ≤ 900px.
- **About:** h2 "About" (mono 18px/600) and two paragraphs at 14px/1.75 `--muted`, gap 14.
- **Toolbox:** h2 "Toolbox", then a `<dl>` grid `130px 1fr` with a 1px `--line` top border. `dt` 12px `--faint`; `dd` 13px `--text`/1.6. Each has padding 12px 0 and a bottom border.

### 4.6 Contact — `#contact`
Section padding `8px 0 48px`, no top border. The card uses `--surface`, 1px `--line` border, radius 8, padding 28, flex-wrap, space-between, gap 24.
- **Left:** h2 "Let's build something." in Inter 24px/700, -0.02em, then the sub-line at 13px `--muted`.
- **Right** (gap 10):
  - Copy button: 40px tall, padding 0 14px, 1px `--line-strong` border, radius 6, `--bg` background, mono 13px. It shows the email address plus a trailing status word ("Copy" or "Copied") in 11px `--accent`.
  - Primary "Send email" button: `mailto:`.

### 4.7 Footer
1px `--line` top border. Container padding `20px 24px`, flex-wrap, space-between, 12px `--faint`.
- Left: "© {current year} Prafull Sakpal — designed & built by me."
- Right (gap 18, `--muted`): GitHub, LinkedIn, `+91 97698 65736` (`tel:`), "Top ↑".

## 5. Mobile layout (≤ 640px), designed separately

This is not the desktop page stacked. Implement it with the same components and responsive CSS: hide desktop-only parts and show mobile-only ones. Side padding is 16px throughout. See `reference-mobile.html`.

### 5.1 Header
56px tall, padding 0 16px, `--line` bottom border, **not sticky**.
- Left: `prafull.dev`.
- Right (gap 8): the clock as plain text (11px `--muted` with a 6px `--ok` dot, "HH:MM IST"), then a 44×44 transparent theme button.

### 5.2 Hero
Padding `28px 16px 24px`, gap 16.
- **Identity:** 48px avatar plus 11px/1.5 text, "Senior Frontend Engineer / 6+ years · Mumbai".
- **h1:** Inter 34px/1.08, -0.03em, with a line break before the name: `Hello, I'm<br><accent>Prafull Sakpal</accent>.`
- **Intro:** 13px/1.7 `--muted`, using the short mobile copy (§8).
- **Glance:** a 2-column `<dl>`, gap `0 14px`, with a `--line-strong` top border. Items have padding 11px 0 and a dashed bottom border. `dt` 10px; value Inter 14px/600; sub 11px/1.45.
- **Actions:** a 2-column grid, gap 8, buttons 44px tall. "Résumé →" is primary; "Get in touch" is ghost and links to `#contact`.

### 5.3 Sticky section tabs (mobile only)
A `<nav>` that is `position: sticky; top: 0`, `--bg` background, with top and bottom `--line` borders. It holds a horizontally scrollable list (hidden scrollbar), padding 0 16px, gap 20, 12px, with the links `work · projects · about · contact`.
- Each link has 13px vertical padding.
- Active link: `--text` with a 2px `--text` bottom border. Others are `--muted`.
- The active tab follows scroll via IntersectionObserver.

### 5.4 Experience as an accordion
Padding `24px 16px 8px`; h2 15px/600.
- Each `<li>` has a dashed bottom border. Its header is a full-width `<button aria-expanded>` (min-height 56px, padding 12px 0) containing the company (Inter 15px/600), then "Role · 2022–25" (11px `--muted`), then a +/− indicator (16px `--faint`).
- Expanded panel: padding-bottom 14, gap 10. It shows the description (12px/1.7 `--muted`) and the stack as a single line (11px `--accent`, e.g. "Angular · Ionic").
- **The first item is open by default. Only one item is open at a time;** tapping the open one closes it.

### 5.5 Projects
- Header: "Things I've built" (15px/600) plus a "swipe →" hint (11px `--faint`).
- **Featured rail:** horizontal scroll with `scroll-snap-type: x mandatory`, padding `14px 16px 6px`, gap 12. Cards are `flex: 0 0 300px`, snap-start, `--surface`, bordered, radius 8, overflow hidden.
  - Image: 170px tall.
  - Body: padding 14, gap 8. It holds the stack line (11px `--muted`), the title (16px/600), the description (12px/1.65), then a 2-column button row (44px): "Live demo ↗" primary and "Source ↗" ghost.
- **Experiments:** label 12px `--faint`, then a 2-column grid, gap 10. Each tile is a link with a full-width 92px thumbnail (radius 6, border) and the name (12px/600) plus ↗.

### 5.6 About
Padding `28px 16px 8px`. A single paragraph (13px/1.7, mobile copy in §8), then the toolbox as stacked rows: padding 10px 0, bottom border, `dt` 11px `--faint` above `dd` 13px.

### 5.7 Contact
Padding `28px 16px 96px` (clears the floating bar). h2 in Inter 22px/700, then the phone and LinkedIn links (13px `--muted`, padding 6px 0), then "© {year} Prafull Sakpal" (11px `--faint`).

### 5.8 Floating action bar (mobile only)
`position: fixed; left: 12px; right: 12px; bottom: calc(16px + env(safe-area-inset-bottom))`, z-index 4, flex, gap 8, padding 6, `--surface`, 1px `--line` border, radius 10, `--shadow-float`.
- Copy button: flex 1, 44px, `--sunken`, mono 12px. Label is "Copy email", then "Copied to clipboard" for 1.6s.
- "Email me": 120px wide, `--ink`, `mailto:`.

### 5.9 Tablet (641–900px)
Use the desktop components with these changes:
- The hero row, About/Toolbox and the clock chip collapse as noted above.
- Featured project cards stay horizontal down to 641px.
- Experiments use auto-fit, so they drop to one column on their own.

## 6. Behaviour

| Feature | Spec |
|---|---|
| **Theme** | `useTheme` reads `localStorage.theme` (`light`/`dark`) and falls back to `prefers-color-scheme`. It sets `document.documentElement.dataset.theme` and persists on toggle. To avoid a flash, add a tiny inline script in `public/index.html` `<head>` that sets `data-theme` before paint. Wrap storage access in try/catch. Also update `<meta name="theme-color">` (#F6F6F4 / #0E0E10). |
| **IST clock** | `new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })`. Update every 30s and clear on unmount. Render inside `<time>`. |
| **Copy email** | `navigator.clipboard.writeText('prafullsakpal158@gmail.com')`. Show the copied label for 1600ms. Announce it with a visually hidden `aria-live="polite"` region. If the clipboard is unavailable, fall back to opening `mailto:`. |
| **Section highlight** | One IntersectionObserver (`rootMargin: '-40% 0px -55% 0px'`) drives the desktop nav current state and the mobile tabs. |
| **Accordion** | `useState(0)`. The header is a `<button aria-expanded aria-controls>`; the panel has the matching `id` and `role="region"`. |
| **External links** | GitHub, LinkedIn, demos and the résumé open with `target="_blank" rel="noopener noreferrer"`. |
| **Motion** | Buttons .15s, cards .2s, image zoom .4s. Everything is disabled under `prefers-reduced-motion`. |

## 7. Accessibility checklist

- Real `<a>` and `<button>` elements only (the old `ProjectCard` was a `<button>` that navigated, so replace it with `<a>`). Icon-only buttons have an `aria-label`.
- Visible focus ring everywhere (`:focus-visible`, 2px `--accent`, offset 2).
- Text contrast is ≥ 4.5:1 in both themes with the token values above. Don't lighten `--faint` or `--muted`.
- Touch targets on mobile are ≥ 44px.
- Every content image has descriptive alt text (see §8); decorative thumbnails in the experiments list use `alt=""`.
- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main>`, `<footer>`. The heading order is h1 → h2 per section → h3 per item.

## 8. Content (use exactly; do not invent)

### `data/profile.js` (new)
```js
export const PROFILE = {
  name: 'Prafull Sakpal',
  title: 'Senior Frontend Engineer',
  experience: '6+ years',
  location: 'Mumbai, India',
  email: 'prafullsakpal158@gmail.com',
  phone: '+91 97698 65736',
  github: 'https://github.com/imPrafull',
  linkedin: 'https://linkedin.com/in/prafullsakpal',
  resume: '/resume-prafull-sakpal.pdf',
  intro: 'I build responsive web and mobile applications that are fast, reliable and focused on the people using them. Most of my work is in Angular, Ionic and React — with Node.js and MongoDB when a product needs to be delivered end to end.',
  introMobile: 'I build responsive web and mobile apps that are fast, reliable and user-focused — mostly in Angular, Ionic and React.',
  glance: [
    { k: 'Experience', v: '6+ years', sub: 'Across 4 teams since 2019', subMobile: '4 teams since 2019' },
    { k: 'Focus', v: 'Frontend & mobile', sub: 'Web apps and cross-platform apps', subMobile: 'Web and cross-platform apps' },
    { k: 'Core stack', v: 'Angular · Ionic · React', vMobile: 'Angular · Ionic', sub: 'Plus TypeScript, Node.js, MongoDB', subMobile: 'React, TypeScript, Node.js' },
    { k: 'Last role', v: 'Software Developer', sub: 'I2E Consulting, 2022–2025', subMobile: 'I2E Consulting, 2022–25' },
  ],
  about: [
    "I'm a software developer based in Mumbai. Angular and Ionic have been at the centre of my work at every team I've joined, building products for publishers, retailers and gyms.",
    'Outside of client work I explore other frontend tools — React and Svelte — and build Node.js APIs, which gives me a full-stack view when making frontend decisions.',
  ],
  aboutMobile: "Based in Mumbai. Angular and Ionic have been at the centre of my work at every team I've joined; on the side I explore React and Svelte and build Node.js APIs.",
  contactTitle: "Let's build something.",
  contactLine: 'Frontend roles, freelance work or a question about something I built — email is quickest.',
};
```

### `data/experiences.js` (replace)
```js
export const EXPERIENCES = [
  { company: 'I2E Consulting', role: 'Software Developer', time: 'Sep 2022 — Sep 2025', short: '2022–25',
    description: 'Developed a mobile and web app for an I2E client that gives readers access to eBooks and audiobooks, built with Angular and Ionic.',
    descriptionMobile: 'Developed a mobile and web app for an I2E client that gives readers access to eBooks and audiobooks.',
    stack: ['Angular', 'Ionic'] },
  { company: 'Bitkraft Technologies', role: 'Software Engineer', time: 'Apr 2021 — Aug 2022', short: '2021–22',
    description: 'Built NIC Smart Hub, a platform for suppliers, retailers and employees. Developed an admin portal for a code-learning platform and maintained an employee-management portal.',
    descriptionMobile: 'Built NIC Smart Hub for suppliers, retailers and employees; an admin portal for a code-learning platform; maintained an employee-management portal.',
    stack: ['Angular', 'Ionic', 'Capacitor', 'React', 'Node.js', 'MongoDB', 'Material UI'] },
  { company: 'Grip Technologies', role: 'Ionic Mobile App Developer', roleMobile: 'Ionic Developer', time: 'Jan 2020 — Mar 2021', short: '2020–21',
    description: 'Developed mobile apps for clients of FitnessForce, whose portfolio spans the gym and fitness industry.',
    descriptionMobile: 'Developed mobile apps for FitnessForce clients across the gym industry.',
    stack: ['Angular', 'Ionic'] },
  { company: 'SPJIMR', role: 'Intern', time: 'Jul 2019 — Oct 2019', short: '2019',
    description: 'Maintained and updated the official website of one of India’s leading business schools.',
    descriptionMobile: 'Maintained and updated the business school’s official website.',
    stack: ['Drupal'] },
];
```
On mobile the stack line shows at most 6 items (Bitkraft drops "Material UI").

### `data/projects.js` (update; keep the existing image imports)
**Featured** (`PROJECTS`): add `alt`, `short` (mobile description) and use these `description` values. Keep `demoLink`, `githubLink` and `skills` → rename to `stack`.

| name | stack | description (desktop) | short (mobile) | alt |
|---|---|---|---|---|
| Recipe Book | Angular, Node.js, MongoDB | Manage a personal recipe collection: add recipes, build ingredient lists and send them straight to a shopping list, behind secure authentication. | Manage recipes, build ingredient lists and send them to a shopping list. | Recipe Book app on three phone screens |
| MoviesNow | React, HTML/CSS | Browse films in theatres now and upcoming releases, with full details pulled live from The Movie Database API. | Films in theatres now and upcoming, via The Movie Database API. | MoviesNow app on two phone screens |
| Task Clip | Svelte, Node.js, MongoDB | Create, organise and track tasks behind secure authentication. Built to learn Svelte on the frontend, with Node.js and MongoDB behind it. | Create, organise and track tasks behind secure authentication. | Task Clip on a laptop and phone |

**Experiments** (`MORE_PROJECTS`): use these one-line descriptions. Order: Event Manager, Project Manager, Shopping Cart, Placepicker, React Quiz, Tic Tac Toe.
Event Manager: "Organise and manage events" · Project Manager: "Organise tasks and track project progress" · Shopping Cart: "Browse products and manage a cart" · Placepicker: "Pick places to visit from a curated list" · React Quiz: "Test your knowledge of React" · Tic Tac Toe: "The classic game, two players".

### `data/skills.js` (replace; drop the logo imports)
```js
export const SKILL_GROUPS = [
  { label: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'Svelte', 'HTML/CSS'] },
  { label: 'Mobile & desktop', items: ['Ionic', 'Capacitor', 'Electron'] },
  { label: 'Backend', items: ['Node.js', 'MongoDB'] },
];
```
Render as comma-separated text, not badges or logos.

### Fixed UI strings
Nav: home, experience, projects, about, contact · Mobile tabs: work, projects, about, contact · "Experience" · "Full résumé (PDF) ↓" · "Things I've built" · "All on GitHub →" · "LIVE" · "Live demo ↗" · "Source ↗" · "// smaller experiments" · "swipe →" · "About" · "Toolbox" · "View résumé" · "Résumé →" · "Get in touch" · "Send email" · "Email me" · "Copy" / "Copied" · "Copy email" / "Copied to clipboard" · "Top ↑".

## 9. Acceptance criteria

- [ ] At 1280px the page matches `reference-desktop.html` (layout, sizes, colours, copy) in light and dark.
- [ ] At 390px the page matches `reference-mobile.html`: sticky tabs, accordion (first open), snap rail, floating bar that never covers the last content.
- [ ] At 768px: single-column hero row and About/Toolbox; nothing overflows horizontally.
- [ ] The theme persists across reloads, follows the OS when unset, and doesn't flash on load.
- [ ] The clock shows the current IST time and updates.
- [ ] Copy email works and announces "Copied"; it falls back to `mailto:`.
- [ ] All links resolve: résumé PDF, GitHub, LinkedIn, `tel:`, `mailto:`, and every demo and source link.
- [ ] Keyboard: every control is reachable with a visible focus ring; the accordion works with Enter/Space.
- [ ] Swiper and react-scroll are removed; `npm run build` passes with no warnings about unused imports.
- [ ] Lighthouse accessibility score ≥ 95 on mobile and desktop.

## 10. Out of scope

Hero 2, the original Variant A hero (project mosaic), and Variants B and C are explorations only. Don't build them. Don't add new sections, metrics, testimonials, an availability status or animations beyond §6.
