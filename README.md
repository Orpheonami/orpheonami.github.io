# Orpheonami Web

The official website for the Orpheonami client and daemon. This repository contains the website only; its milestones are tracked separately from the software releases.

WEB-01 and WEB-02 provide the visual system and bilingual home page. The home page introduces the client and daemon, with illustrated client windows and a connection diagram. The questions page (`/faq/`) keeps its texts in `src/i18n/faq.ts`. Other pages remain separate milestones.

## Requirements

- Node.js 26.13.0 (Astro 7.4.14 requires Node.js 22.23.4 or newer)
- pnpm 12.27.0

Install dependencies and the browser used by the end-to-end tests:

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
```

## Local development

```sh
pnpm dev
```

The home pages are available at `/en/` and `/es/`. The repository root redirects to English. Internal routes use Astro's i18n helpers so they follow the address set in `astro.config.mjs`.

Useful checks:

```sh
pnpm format
pnpm format:check
pnpm lint
pnpm check
pnpm build
pnpm test:e2e
pnpm verify
```

`pnpm test:e2e` builds the static site, serves the production output locally, and tests both language routes, theme behavior, base-path links, JavaScript-free navigation, and axe checks for WCAG 2.2 AA rules.

## Architecture

- Astro 7.4.14 with static output and native i18n routing.
- TypeScript 6.0.3 in Astro's strictest configuration.
- pnpm 12.27.0 with exact direct dependency versions and a committed lockfile.
- Native CSS custom properties for light, dark, and system themes. The visual system uses the Orpheonami logo palette plus lilac, Comfortaa headings, Familjen Grotesk text and Silkscreen labels.
- One motif runs through the page: five parallel strings. `src/graphics/strings.ts` draws the hero lettering with them, and they return as track lines, window title bars, the connection cable and the footer waves. `src/graphics/pixels.ts` holds the pixel icons, `src/graphics/waves.ts` the wave pattern and `src/graphics/cover.ts` the cover of each blog post, drawn from its name. All artwork is generated as SVG at build time.
- Each page has its own composition and style sheet in `src/styles`, laid out on a drawing 1600 units wide: `--u` is one unit.
- Astro Content Collections for Markdown documentation and blog entries. MDX is not installed until a content need justifies it.
- ESLint covers the TypeScript files; `astro check` covers Astro templates and project types; Prettier formats the project.
- Playwright and axe-core provide initial browser and accessibility checks.
- A content security policy in a `<meta>` allows only the site's own files and the scripts it knows by hash. Inline styles and inline event handlers are blocked: use the style sheet and `src/scripts`. It is absent from `pnpm dev`, so check with `pnpm preview`.
- CI runs on GitHub-hosted runners. `secrets` scans the Git history with Gitleaks and `dependency-audit` scans the lockfile with OSV-Scanner; accepted advisories expire and are listed in `osv-scanner.toml`. Update `@playwright/test` together with the Playwright image in the workflows.

The footer links to the owner’s Ko-fi page. The site loads no Ko-fi scripts and handles no payments.

No UI framework, analytics service, or backend is included.

## License

Copyright (C) 2026 SpicyMip.

- **Code**, including the code that draws the artwork: GNU Affero General Public License, version 3 or (at your option) any later version ([AGPL-3.0-or-later](LICENSE)).
- **Texts** of the site in English and Spanish (`src/i18n/`) and its **original artwork** as rendered: [Creative Commons Attribution-ShareAlike 4.0](LICENSE-CC-BY-SA-4.0) (CC BY-SA 4.0).
- **The Orpheonami name and logo** (`public/brand/`, and the logo wherever it appears, including inside the artwork) are not covered by either license. All rights reserved. You may use them to refer to the Orpheonami project, without suggesting that it endorses you. A fork must use its own name and logo.

Third-party material keeps its own terms:

- Comfortaa, Familjen Grotesk and Silkscreen: SIL Open Font License 1.1; the license texts are in `public/fonts/`. Comfortaa is the unmodified upstream file, because its name is reserved and a subset could not keep it.
- The Ko-fi cup (`public/brand/ko-fi-symbol.svg`) is a mark of Ko-fi, used unmodified to link to the owner’s page.

## GitHub Pages

`astro.config.mjs` sets the site URL to `https://orpheonami.github.io`. GitHub serves it without a path because the repository is named `orpheonami.github.io`. The deploy workflow is manual-only and restricted to `main`; it has not been run. GitHub Pages must remain disabled until the publication milestone is approved.

## Website milestones

- WEB-00: Audit and foundations
- WEB-01: Design system
- WEB-02: Home page
- WEB-03: Download center
- WEB-04: Documentation
- WEB-05: Blog and devlogs
- WEB-06: Community and contributions
- WEB-07: Privacy, security, SEO, and quality
- WEB-08: Initial publication
- WEB-09: Release and changelog automation
