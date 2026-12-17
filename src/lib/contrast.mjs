// WCAG contrast ratios between semantic colors, computed at build time from the
// installed package, so the Accessibility guide cannot go out of date. Plain
// .mjs, like the other readers of the package.
import { colorHex, listColorReferences, listColorValues, listSeasons } from './library.mjs'

const references = listColorReferences()
const values = listColorValues()

/** Relative luminance (WCAG 2.x) of `#RRGGBB`. @param {string} hex */
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/**
 * @param {string} name - semantic color without its prefix, e.g. `foreground`
 * @param {'light' | 'dark'} mode
 * @param {Map<string, string>} ramp - `--color-theme-*` values that replace the default ramp
 */
function hexOf(name, mode, ramp) {
  const target = references[`--color-${name}`]?.[mode]
  const value = target && (ramp.get(target) ?? values.get(target))
  const color = value && colorHex(value)
  if (!color) throw new Error(`cannot read --color-${name} (${mode}) from the package`)
  return color.hex
}

/**
 * The lowest ratio of a pair in each mode: over the default ramp and every
 * season, since a season replaces the ramp some colors point at. Rounded down
 * to two decimals, so a value just under a threshold does not read as passing.
 *
 * @param {string} foreground
 * @param {string} background
 * @returns {{ light: number, dark: number }}
 */
export function contrast(foreground, background) {
  const ramps = [
    new Map(),
    ...listSeasons().map(
      ({ steps }) => new Map(steps.map(({ step, value }) => [`--color-theme-${step}`, value])),
    ),
  ]
  const lowest = (/** @type {'light' | 'dark'} */ mode) =>
    Math.min(
      ...ramps.map((ramp) => {
        const a = luminance(hexOf(foreground, mode, ramp))
        const b = luminance(hexOf(background, mode, ramp))
        return Math.floor(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 100) / 100
      }),
    )
  return { light: lowest('light'), dark: lowest('dark') }
}
