# CLAUDE.md — schatten-site

Public site for [Schatten](https://github.com/yasmro/schatten). Astro, deployed to
GitHub Pages. The library is a normal npm dependency (`@yasmro/schatten`); there is no
link to its source — see [README](README.md) for how a release reaches the site.

## Authoring rule: build the site from Schatten's components

The site is a consumer of Schatten and is built the way a consumer would build.
In order of preference:

1. **Schatten React components, rendered statically.** `Text` / `Button` / `Badge` /
   `Card*` / `Callout` / `Separator` / `Icon` / … imported from `@yasmro/schatten` and
   used directly in `.astro` templates. Astro renders them to HTML at build time; add
   a `client:` directive **only** where the component must be interactive in the
   browser (today: `LiveDemo`, `ComponentDemo`, `ComponentVariants`, `DetailTabs`, `FocusDemo`, `FormDemo`, `SortDemo`, `MotionDemo`, `CopyToast`, `SeasonStage`). Typography goes through `<Text as=… variant=… size=…>`
   rather than a styled `<h2>` / `<p>`.
2. **Raw `.st-*` markup only where the markup itself is the subject** — the
   HTML half of the landing's "React or HTML" section, and the CSS-only classes that have
   no component (`st-backdrop`: the Backdrop foundation page, the brand page's gradation, and the
   landing's season stage and brand card). Nowhere else. Text over `--deep` / `--vivid` sits on a `Card` or outside it.
3. **Bespoke CSS only for what no component covers**: page layout (grid / flex / gaps /
   measure) and the brand page's palette visuals (ramps, swatches, gradation, type
   specimen). Spacing / borders / radii come from Schatten's public tokens
   (`--spacing-*`, `--color-border`, `--radius-control`, …); never write a literal
   colour — except the brand page's OKLCH values, which are the data being shown.
   Do not re-declare font-size / weight / colour on an element a `<Text>` renders.

Three mechanics that follow from "React components inside Astro":

- **`asChild` does not cross the Astro boundary.** Astro hands a React component its
  children as one static-HTML node, so Radix Slot cannot merge Button's props onto an
  `<a>` written in the template (the class chain is silently lost). Link-shaped
  buttons go through [`src/components/LinkButton.tsx`](src/components/LinkButton.tsx),
  where the anchor is a real React child. Plain text / HTML children, named slots
  (`<Fragment slot="description">`), and `class` → `className` all work from `.astro`.
- **React context does not cross it either.** Components nested in a template render one by one, so
  a `Field` written in `.astro` gives its control no label, error or disabled state. Write such a
  group in a `.tsx` file, as in [`FieldExamples.tsx`](src/components/guides/FieldExamples.tsx).
- **Page styles are `<style is:global>`.** Astro's scoped styles only tag elements
  written in the template; the elements a React component renders carry no scope
  attribute. Keep selectors page-prefixed (`.hero__…`, `.brand__…`).

A word of code in a sentence looks like `Code`; a label does not. A `<code>` with other text in the
same element is in a sentence, and one that is all its element holds (a table cell, a token name, a
heading) is a label and stays a plain `<code>`. Pass copy that carries `<code>` through `inlineCode()`
([`src/lib/inline-code.mjs`](src/lib/inline-code.mjs)) on its way to `set:html`, and write `<Code>` for a
sentence in a template. `pnpm build` fails on a `<code>` in a sentence without the look; a label that
shares its element with other text is marked `data-plain="<reason>"`.

## Page structure

| Route                  | Content                                                                                                                                                              | Source                                                                                                                                                                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                    | hero, season stage, React / HTML samples, featured components, links to foundations and brand.                                                                       | `index.astro`, `SeasonStage.tsx`, `ComponentCard.astro`, `src/i18n/ui.ts`                                                                                                                                                                                                                             |
| `/foundations/`        | index of the foundation pages                                                                                                                                        | `src/i18n/foundations.ts`                                                                                                                                                                                                                                                                             |
| `/foundations/[slug]/` | color, typography, iconography, spacing, radius, elevation, backdrop, motion, z-index                                                                                | `foundations.ts` + the package (`src/lib/library.mjs`); content in `src/components/foundations/`                                                                                                                                                                                                      |
| `/components/`         | index by category, each card with a static thumbnail                                                                                                                 | installed package + `src/i18n/guides.ts`, `ComponentPreview.tsx`                                                                                                                                                                                                                                      |
| `/components/[slug]/`  | side menu, breadcrumb, GitHub source and Storybook icon links; tabs: overview (demo, variants, usage, props), guidelines (parts diagram, then guides), accessibility | `guides.ts`, `anatomy.ts`, `a11y.ts`, `ComponentAnatomy.tsx`, `ComponentDemo.tsx`, `ComponentVariants.tsx`, `GuideExample.tsx`, props from the package's `.d.ts` (`src/lib/props.ts`)                                                                                                                 |
| `/guides/`             | index of the guides that span components                                                                                                                             | `src/i18n/guidePages.ts`                                                                                                                                                                                                                                                                              |
| `/guides/[slug]/`      | layout, form-composition, data-table, composition, accessibility, testing                                                                                            | `guidePages.ts`; content in `src/components/guides/`; long code samples in `src/samples/` (they use packages the site does not install, so type-check and run them in a scratch project when you change one); contrast ratios computed from the package (`src/lib/contrast.mjs`), keys from `a11y.ts` |
| `/brand/`              | brand concept                                                                                                                                                        | `src/i18n/ui.ts`                                                                                                                                                                                                                                                                                      |
| `/DESIGN.md`           | the package's `DESIGN.md`, served unchanged (linked from `/foundations/`)                                                                                            | `src/pages/DESIGN.md.ts` + the package                                                                                                                                                                                                                                                                |

Pages open in today's season: `Base.astro` inlines the script of `src/lib/season.ts`, which sets
`data-theme` on `<html>`. A season picked on the landing is kept for the tab. The foundation pages
pass `season={false}`, because their swatches are labelled with the default values.

Storybook is for verifying and testing behaviour, so the site links to it but does not
send readers there for usage. A component the package ships without an entry in `guides.ts`,
`anatomy.ts` (and its diagram in `ComponentAnatomy.tsx`), `a11y.ts`, `ComponentDemo.tsx` and `ComponentPreview.tsx` fails the build, and so does a semantic colour or colour scale missing
from `foundations.ts`; a library bump that adds one needs the entry. A package without
`DESIGN.md` also fails the build.

## Gates

```sh
pnpm lint          # Biome — .astro files are excluded (Biome sees only frontmatter,
                   # so every template-used binding reads as unused); astro check covers them
pnpm check         # astro check
pnpm check:links   # every component's Storybook and GitHub source links resolve (network)
pnpm build
```

## Review

`/review-pr [PR番号]` (`.claude/commands/review-pr.md`) reviews from two of the library's
perspectives: design strategist (does the site convey Schatten's value) and branding artist
(a fresh agent judges screenshots against `docs/brand-concept.md`). The staff-engineer
perspective is left out.
`pnpm review:shots` builds the site and captures the changed pages in en / ja × light / dark,
with the deployed site as `before`, into the gitignored `.review-shots/`.
A page whose parts diagram has a marker selector matching nothing is listed under `failed`.

## Related

- Library conventions (component API, CSS API, tokens): `.claude/rules/` in
  [yasmro/schatten](https://github.com/yasmro/schatten). This site follows them as a
  consumer; it does not restate them.
- Copy lives in `src/i18n/ui.ts` (en + ja, type-checked against each other); per-component
  guides live in `src/i18n/guides.ts`, guides that span components in `src/i18n/guidePages.ts`, and foundations in `src/i18n/foundations.ts`, each string
  holding both locales. Explain
  mechanisms plainly — what / against what / how — not metaphorically.
