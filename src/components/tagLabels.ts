// Wording of Tag, TagsInput and MultiSelect in the page's language. The copy is
// passed to islands as data, so it holds templates and these build the functions.
import type { DemoCopy } from '../i18n/ui'

const fill = (template: string) => (text: string) => template.replace('{t}', text)

export const removeName = (copy: DemoCopy) => fill(copy.removeValue)

export const tagsInputLabels = (copy: DemoCopy) => ({
  remove: fill(copy.removeValue),
  added: fill(copy.valueAdded),
  addedMany: (count: number) => copy.valuesAdded.replace('{n}', String(count)),
  removed: fill(copy.valueRemoved),
  rejected: (tag: string, reason: string) =>
    fill(reason === 'duplicate' ? copy.valueDuplicate : copy.valueRefused)(tag),
})

export const multiSelectLabels = (copy: DemoCopy) => ({
  remove: fill(copy.removeValue),
  clear: copy.clearAll,
  selected: fill(copy.valueSelected),
  removed: fill(copy.valueRemoved),
  maxReached: (max: number) => copy.maxSelected.replace('{n}', String(max)),
})
