# Tyler Manion — Portfolio

Personal portfolio site: a Gatsby 5 + React 19 static site, fully typed in
TypeScript, styled with Tailwind CSS 4, and hosted on Firebase Hosting.

The intent of the codebase is to be an example of front-end practice
done plainly and well: strict types end to end, data in one place,
accessible interactive components, and tests that guard the design system
(tokens, legacy classes) as well as behavior.

## Quick start

Requires Node `>=24.12` (see `.nvmrc`).

```sh
npm install
npm run develop   # dev server with hot reload
```

## Scripts

| Script                    | What it does                                                |
| ------------------------- | ----------------------------------------------------------- |
| `npm run develop`         | Gatsby dev server                                           |
| `npm run build`           | Production build into `public/`                             |
| `npm run serve`           | Serve the production build locally                          |
| `npm run typecheck`       | `tsc --noEmit` (strict, see below)                          |
| `npm run lint`            | ESLint 9 flat config (`eslint.config.ts`)                   |
| `npm test`                | Jest + Testing Library (34 suites, 195 tests)               |
| `npm run format`          | Prettier over `ts,tsx,css,json,md`                          |
| `npm run update:packages` | Reset dependency ranges to `*`, reinstall, update to latest |

## How the site is put together

There are no GraphQL queries. Content lives in typed modules under
`src/config/` (`projects`, `notes`, `careerTimeline`, `metrics`,
`siteLinks`, `siteSections`), and pages/components render from them
directly. `gatsby-node.ts` uses the same modules at build time to create
one page per project and per note, and writes `public/rss.xml` after the
build from the notes feed.

```
src/
  config/      typed content: projects, notes, career timeline, metrics,
               shared social links, section registry
  components/  section and interactive components (+ colocated tests)
  pages/       index, notes index, 404 (each exports a Head component)
  templates/   project case-study and note-article page templates
  styles/      Tailwind entry + token architecture (+ guard tests)
  utils/       rss.ts (feed generation)
  test-utils/  Testing Library re-exports + shared DOM stubs
```

Key interactive pieces: command palette (`⌘K`), theme toggle with
light/dark token remap, scroll-spy navigation with a desktop rail,
animated skills explorer, a scrubbable career timeline, a keyboard-playable
maze game, and a tsParticles hero background.

## TypeScript conventions

- `strict` with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
  `noUnusedLocals`/`noUnusedParameters`, and `verbatimModuleSyntax`
  (type-only imports use `import type`).
- Components take named exported props interfaces shaped by what they
  consume. Templates take a `pageContext`-only props interface — if a
  GraphQL query is ever added, switch them to Gatsby's
  `PageProps<Data, Context>`.
- Discriminated unions for content blocks (`NoteBodyBlock`) and palette
  commands; `as const` catalogs (`skills` categories/tags) derive their
  key unions instead of hand-maintaining parallel string lists.
- Automatic JSX runtime everywhere (`jsxRuntime: "automatic"` in
  `gatsby-config.ts`, matching Babel/Jest settings) — components never
  import React just to write JSX.
- `skipLibCheck` is on: Gatsby's own declarations no longer compile
  against React 19 types, and the failures are all inside `node_modules`.

Version pins worth knowing about (all peer-range ceilings, documented in
`package.json` history): TypeScript 6 (typescript-eslint caps `<6.1`),
ESLint 9 (jsx-a11y caps at 9), `@babel/preset-typescript` 7 (peers Babel
core 7, which Gatsby still uses).

## Styling and theming

Tailwind 4 with a CSS-variable token architecture in
`src/styles/tailwind.css`:

- Role values (`--canvas`, `--surface`, `--accent`, …) live outside
  `@theme`; `@theme` only maps them to utilities. `:root[data-theme="light"]`
  remaps the same roles, so the theme toggle changes no component code.
- Text roles are contrast-tuned per theme; `src/styles/contrast.test.ts`
  parses the stylesheet and fails the build if a guarded pair drops
  below its WCAG bar. `legacyClasses.test.ts` fails if a retired
  utility class reappears in source.
- Base layer carries `:focus-visible` rings, reduced-motion handling,
  and print rules (paper palette, navigation/particles dropped).
  Component-specific styling is utilities; the only component-layer
  classes are `.section-shell` and `.nav-link-active`.

## Testing

Jest with jsdom and Testing Library, React on the automatic runtime.
Tests are colocated with components and cover rendering, keyboard
interaction, reduced-motion variants (in separate files, because
framer-motion caches the motion preference per module registry), and
template navigation. Shared environment stubs (`matchMedia`,
`IntersectionObserver`, `ResizeObserver`) live in `src/test-utils/` and
`setupTests.ts`; Gatsby, `gatsby-plugin-image`, framer-motion, and
tsParticles are mocked in `jest.config.ts` / `__mocks__/`.

## Deployment

`npm run build` emits `public/`; Firebase Hosting serves it with
long-lived caching for `/static/**` and fingerprinted assets, and
no-cache rules for HTML and page-data (see `firebase.json`). Firestore
and Storage rules files are checked in for the Firebase project but the
site itself is static — there are no Cloud Functions.

## Troubleshooting

- After changing JSX runtime or Gatsby config file extensions, run
  `npm run clean` once: stale `.cache` entries can point at old
  compiled filenames and fail config loading.
- `Browserslist: browsers data is stale` is a harmless warning from a
  transitive dependency; `npx update-browserslist-db@latest` silences it.
