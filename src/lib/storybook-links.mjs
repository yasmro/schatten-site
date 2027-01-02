// Single source of truth for every site → Storybook link. Base.astro's header
// and the /components index both go through here; when the Storybook URL
// moves, this is the one file to change.
//
// Plain .mjs on purpose: the drift gate (scripts/check-links.mjs)
// runs under bare Node and must use the SAME derivation the pages use.

export const STORYBOOK_ORIGIN = 'https://yasmro.github.io/schatten/storybook/'

/**
 * Storybook story id of a component's autodocs page. Storybook derives it
 * from the title `Components/{level}/{Name}` via sanitize() — lowercase,
 * non-alphanumerics to `-`. Every component name is plain alphanumeric, so the
 * slug is just the lowercased name.
 *
 * @param {string} name - component name, e.g. "Button", "DatePicker"
 * Backdrop is outside `Components/`: its stories are under `Tokens/Backdrop`,
 * with no autodocs page, so it links to the story of the moving background.
 *
 * @param {string} name - component name, e.g. "Button", "DatePicker"
 * @param {'lv1' | 'lv2' | 'backdrop'} level
 * @returns {string}
 */
export function storybookDocsId(name, level) {
  return level === 'backdrop'
    ? 'tokens-backdrop--motion-soft'
    : `components-${level}-${name.toLowerCase()}--docs`
}

/**
 * Autodocs URL for a component.
 * @param {string} name
 * @param {'lv1' | 'lv2' | 'backdrop'} level
 * @returns {string}
 */
export function storybookDocsUrl(name, level) {
  const view = level === 'backdrop' ? 'story' : 'docs'
  return `${STORYBOOK_ORIGIN}?path=/${view}/${storybookDocsId(name, level)}`
}
