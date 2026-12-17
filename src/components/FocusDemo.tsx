// The row of controls on the Accessibility guide. Hydrated, so each control
// reacts as it does in an app while the reader tabs through.
//
// Copy arrives as props from the Astro side so the island stays i18n-agnostic.
import { Button, Checkbox, Input, Switch } from '@yasmro/schatten'
import type { DemoCopy } from '../i18n/ui'

export default function FocusDemo({ copy }: { copy: DemoCopy }) {
  return (
    <div className="guide-page__focus">
      <Button>{copy.save}</Button>
      <Button variant="secondary">{copy.cancel}</Button>
      <Input aria-label={copy.name} placeholder={copy.name} />
      <Checkbox label={copy.terms} />
      <Switch label={copy.notifications} />
    </div>
  )
}
