/**
 * The brand thesis as a gradation, ink to paper: inline style for
 * `st-backdrop--vivid`. Used by the brand page and the landing's brand card.
 * sumi 900 / 700, then alabaster 400 / 100. The values are fixed, so the
 * gradation is the same in every season and mode.
 */
export const THESIS_GRADATION = [
  'oklch(0.18 0.01 250)',
  'oklch(0.37 0.01 250)',
  'oklch(0.71 0.01 70)',
  'oklch(0.96 0.008 70)',
]
  .map((color, i) => `--st-backdrop-stop-${i + 1}:${color}`)
  .join(';')
