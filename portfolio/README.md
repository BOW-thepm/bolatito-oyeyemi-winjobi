# Portfolio (rebuild)

The new portfolio for Bolatito Oyeyemi Winjobi. It lives in `portfolio/` on the
`portfolio-redesign` branch, next to the legacy Lovable site at the repository root, which
stays untouched and keeps serving production until cutover.

## Stack

- React 19 with React Router 8 (framework mode, `ssr: false`). Every public page is
  prerendered to static HTML at build time.
- Vite 8 and Tailwind CSS 4. Design tokens live in `app/styles/tokens.css` as a `@theme`
  block.
- TypeScript 6 (strict). TS 7 isn't supported by typescript-eslint yet.
- ESLint 9 with jsx-a11y and react-hooks. jsx-a11y doesn't support ESLint 10 yet.
- Prettier with the Tailwind plugin.
- Vitest for unit tests; Playwright with axe-core for end-to-end and accessibility tests.
- Self-hosted Inter and Space Grotesk variable fonts.

Dependencies are pinned to exact versions. Node 22.12 or later is required (see `.nvmrc`).

## Commands

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Dev server                                                    |
| `npm run build`     | Production build to `build/client` (static HTML + assets)     |
| `npm run preview`   | Serve the build with Vite                                     |
| `npm run typecheck` | Generate route types, then `tsc`                              |
| `npm run lint`      | ESLint                                                        |
| `npm run format`    | Prettier (write); `format:check` to verify                    |
| `npm test`          | Unit tests (Vitest)                                           |
| `npm run test:e2e`  | Builds, serves like Vercel, runs Playwright at 375/768/1280px |

`scripts/serve-static.mjs` serves `build/client` the way Vercel will: clean URLs, no
trailing slash, the `vercel.json` redirects, and `404.html` for unknown paths.

## Structure

```
app/
  content/      Single source of truth: profile, projects (order, status, sequence), routes
  components/   ui/ (buttons, links, badge), layout/ (shell, header, footer), project/
  routes/       One module per page; routes.ts maps URLs to them
  styles/       tokens.css (design tokens), base.css, utilities.css
  lib/          cn() class merging, pageMeta() SEO helper
public/brand/   Logo and icons (copied from the legacy site; no Lovable-hosted assets)
scripts/        serve-static.mjs
tests/e2e/      Playwright specs
```

`/styleguide` shows the tokens and components. It is `noindex` and disallowed in
`robots.txt`.

## Content rules

- Projects are defined once in `app/content/projects.ts`. Coming-soon projects carry only
  a name, category and year; the type has no fields for anything else.
- Coming-soon slugs are never prerendered. `/projects/<slug>` redirects to the card on
  `/projects` (`vercel.json`, plus a client-side fallback in `routes/case-study.tsx`).
- No Lovable-hosted asset paths, AI-generated mockups, or invented outcomes.

## Deployment (Vercel)

At cutover, set the Vercel project's root directory to `portfolio/`. `vercel.json` sets
the install command, build command and output directory. Set `VITE_SITE_URL` (for example
`https://example.com`) so canonical and Open Graph URLs are absolute.
