import type { CSSProperties } from 'react'

/** A dashed outline, so the padding of a Box shows in the demo and the parts diagram. */
export const layoutFrame: CSSProperties = {
  border: '1px dashed var(--color-border)',
  borderRadius: 'var(--radius-control)',
}
