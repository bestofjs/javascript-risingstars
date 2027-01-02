# AGENTS.md

## Concept

[JavaScript Rising Stars](https://risingstars.js.org/) is the annual snapshot of [Best of JS](https://bestofjs.org/). Published once a year since 2016, it ranks open source projects by GitHub stars **gained during the year**, with written comments. Stars measure attention, not quality or usage.

It is a static Astro site with no database. Everything it shows comes from files committed here. Past editions stay online as an archive, so shared components must keep working for every year and language.

## Link with Best of JS

Best of JS is a separate monorepo ([bestofjs/bestofjs](https://github.com/bestofjs/bestofjs)), usually checked out next to this one as `../bestofjs-mono`. It tracks projects, tags and daily star counts in a database.

1. `src/content/categories/<year>.json` (here) maps each category to Best of JS **tags**.
2. The `build-rising-stars` script (Best of JS) reads that file and the database, and selects the projects.
3. Its output is committed here as `data/<year>.json`.
4. The site applies the same categories file to that data to build the rankings.

Consequences:

- `data/<year>.json` is generated. Fix a wrong tag, description, logo or missing project in Best of JS, then rebuild, because the next build overwrites manual edits.
- The data only contains projects selected at build time. After widening a category (`tags`, `count`, fewer exclusions), rebuild, otherwise projects are silently missing.
- The category schema and the filtering rules exist in both repositories: `src/schema.ts` and `src/utils/process-project-data.ts` here, `apps/backend/src/tasks/rising-stars/` there. Change them together.
- Project logos are loaded from `bestofjs.org/logos/`.

Before changing categories or rebuilding data, read `docs/features/rising-stars.md` in the Best of JS repository. It documents category fields, build commands, and slug and tag rules.

## Interactivity

Pages are prerendered HTML, kept light with [htmx](https://htmx.org/). `hx-get` loads HTML fragments on demand (categories further down the page, "show more", year navigation, project details). Fragments are Astro pages under `src/pages/[year]/[language]/` with `export const partial = true`. Prefer this pattern to client-side rendering for new features.

- Preact is only used to open and close a project (`project-interactive.tsx`). HTML inserted by other scripts needs `htmx.process(element)`, otherwise its `hx-*` attributes do nothing.
- The browser loads `public/htmx.min.js`, not the npm package. Update both together.

## Content

- Comments live in `src/content/comments/<year>/<language>/`. `{slug}` becomes a link to the project. An unknown slug does not fail the build; it renders as plain text. Check every slug against `data/<year>.json` of the same year (`overrideSlugInComments` wins over `slug`).
- `availableComments` in the categories file lists the languages whose comment is displayed. A listed language without its file breaks the build. Omitting the field means every language of the edition; use `[]` for none.
- Files in `guests/` are bios. The comment of a category with a `guest` is written by that person. Keep their words, and limit edits to what the user asks for.
- UI strings live in `src/content/messages/<year>/<language>.json`, plus `common/` shared by all years. Category titles use the key without hyphens, so `nodejs-framework` becomes `categories.nodejsframework`.

## Adding an edition or a language

- **Edition.** Add `data/<year>.json`, categories, messages, and comments (`introduction.md` and `conclusion.md` are required) for the year. Update `years-setup.json` (move `current`) and `contributors-by-year.ts` in `src/settings/`, and raise the maximum of `yearSchema` in `src/schema.ts`.
- **Language of an edition.** Add messages, `introduction.md`, and `conclusion.md`. Add the language to `years-setup.json` and `availableComments`, and add the translator to `contributors-by-year.ts`. A category with a `guest` also needs the translated bio. For a language not yet supported by the site, also extend `languageCodeSchema` in `src/schema.ts`, add it to `src/settings/languages.json`, and create `src/content/messages/common/<language>.json`.
- **Images.** Follow `docs/generate-images.md` for new editions, and whenever the data or logos change.

## Checks

There are no tests. Run `pnpm astro check` (`pnpm typecheck` skips `.astro` files), and run `pnpm build` after changing content or settings. Missing files only fail during the build.

`pnpm dev` detects agents and starts in the background. Use `pnpm astro dev status`, `logs`, and `stop` to manage it, and stop it when you are done if you started it.

Pull requests target `develop`. A new edition is prepared on a `<year>-edition` branch.
