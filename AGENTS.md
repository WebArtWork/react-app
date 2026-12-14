# react-app: agent guide

One React 19 site that demonstrates and tests every `@wawjs/react-*` package and `@wawjs/react-prime`: a page per
package. Live at `https://react-app.webart.work`. The React counterpart of `ngx/ngx-app`.

Read first: `../../AGENTS.md` (workspace), `../AGENTS.md` (App ITKP rules), `../plans/react-vue.md`. The packages:
`../react-packages/AGENTS.md`, `../react-prime/AGENTS.md` and each package's `AI.md`.

## Kind

A **site** (App ITKP rules, section 1): every route is pre-rendered to static HTML at build time and hydrated in
the browser, so the packages are tested the way apps use them. Never published to npm (`private: true`).

Stack: React 19, Vite, React Router (data mode), TypeScript `strict`, Tailwind 4, Vitest.

## Packages come from npm

`package.json` depends on **published** versions, exact, never on a local path or `file:` link.

- After a release, bump the version here (`npm install @wawjs/react-<name>@<version>`) and check its page.
- To try an unreleased change, install the pkg.pr.new build the package pull request links
  (`npm install https://pkg.pr.new/...`), check it, then restore the published version. Never commit a preview
  URL. Say in that pull request that the change was checked here.
- `tools/package-versions.mjs` writes the installed versions to `src/data/packages/versions.json` before `start`
  and `build`; the home page shows them. Commit the file when versions change.

## How pre-rendering works

React Router's framework mode would rename the files of `../AGENTS.md` section 3 (`root.tsx`, `routes.ts`), so
the site uses data mode and a small build step:

1. `vite build` builds the browser bundle into `dist/client` with a manifest.
2. `vite build --ssr src/main.server.tsx` builds `render(url)` into `dist/server`. It runs
   `createStaticHandler().query()` and renders `<StaticRouterProvider hydrate={false}>`.
3. `tools/prerender.mjs` renders every path in `prerenderPaths` (`app.routes.tsx`) into
   `dist/client/<path>/index.html`, and `*` into `404.html`. React 19 emits the page's `<title>`, `<meta>` and
   `<link>` tags first; the step moves them into `<head>`, links the CSS and chunks of the lazy pages (from the
   manifest, through each route's `handle.module`) and writes `window.__staticRouterHydrationData`. Then it
   writes `sitemap.xml` (indexed pages only) and `robots.txt`.
4. `src/main.tsx` loads the lazy routes of the current URL, then hydrates `#root`.

Rules that keep hydration clean:

- Render the same thing on the server and in the first browser render. Browser-only values (storage, the user
  agent, the theme) are read in effects or with `useHydrated()`.
- Every route has `lazy` and `handle: { module }` naming the file it imports. A new indexed page goes into
  `prerenderPaths`.
- `index.html` declares the CSS layer order `theme, base, primereact, components, utilities`: Tailwind's
  preflight must not override the react-prime theme.
- Tailwind 4 does not run on Sass: `src/styles/tailwind.css` is its entry, `src/styles.scss` holds the globals and
  `src/styles/_theme.scss` the tokens.

## Layout

```text
src/app/
  app.tsx                  providers (meta, translate), top bar, page outlet
  app.routes.tsx           routes and prerenderPaths
  app.config.ts            languages, translate config, meta defaults
  feature/packages/        the registry: packages.data.ts, packages.interface.ts
  layouts/topbar/          brand, package navigation, language and theme switches
  pages/<package>/         <package>.page.tsx, the demo
  shared/                  code-block, demo-section, page-header, button
src/main.tsx               browser entry (hydrates)
src/main.server.tsx        render(url) for the pre-render step
src/i18n/<lang>.json       en (source, empty) and ua
src/assets/                public files (favicon, logo, fonts, CNAME)
tools/                     package-versions.mjs, prerender.mjs
```

## Adding a package

1. `npm install @wawjs/<name>@<version>` and add it to `packages` in `src/app/feature/packages/packages.data.ts`.
2. Add `src/app/pages/<slug>/<slug>.page.tsx`, its route in `app.routes.tsx` (with `handle.module`) and the path
   in `prerenderPaths`.
3. Translate every new string in `src/i18n/ua.json` (`i18n.spec.ts` fails otherwise).
4. `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build`; check the page at 375 px and desktop
   width (`npm run preview`, or the `react-app` entry of the workspace `.claude/launch.json`).

## Changes

Through pull requests (the first commit went straight to `master`). Request a Copilot review when one is ready,
watch the Deploy workflow to the end. Merges to `master` deploy to GitHub Pages.
